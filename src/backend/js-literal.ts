// Reads plain data literals from a JavaScript bundle without executing it.
// Supports objects, arrays, strings (also template strings without
// placeholders), numbers, booleans (`!0`/`!1` as minifiers emit them), null
// and `void 0`. A bare reference such as `logo:fi.url` (an imported asset)
// becomes a JavaScriptReference with its name; it is never resolved. Calls,
// operators and template placeholders are rejected.

export type JavaScriptLiteral = { value: unknown; end: number };

export class JavaScriptReference {
  constructor(readonly name: string) {}
}

export function readJavaScriptLiteral(source: string, start: number): JavaScriptLiteral | undefined {
  try {
    const reader = new LiteralReader(source, start);
    const value = reader.value();
    return { value, end: reader.position };
  } catch {
    return undefined;
  }
}

const MAX_DEPTH = 32;

class LiteralReader {
  position: number;

  constructor(private readonly source: string, start: number) {
    this.position = start;
  }

  value(depth = 0): unknown {
    if (depth > MAX_DEPTH) throw new Error("literal nested too deeply");
    this.skipSpace();
    const char = this.source[this.position];
    if (char === "{") return this.object(depth);
    if (char === "[") return this.array(depth);
    if (char === "\"" || char === "'" || char === "`") return this.string(char);
    if (char === "!" && (this.source[this.position + 1] === "0" || this.source[this.position + 1] === "1")) {
      this.position += 2;
      return this.source[this.position - 1] === "0";
    }
    for (const [word, value] of [["true", true], ["false", false], ["null", null], ["void 0", undefined]] as const) {
      if (this.source.startsWith(word, this.position) && !/[\w$]/.test(this.source[this.position + word.length] ?? "")) {
        this.position += word.length;
        return value;
      }
    }
    const number = /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(this.source.slice(this.position, this.position + 40));
    if (number !== null) {
      this.position += number[0].length;
      return Number(number[0]);
    }
    const reference = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/.exec(this.source.slice(this.position, this.position + 200));
    if (reference !== null) {
      this.position += reference[0].length;
      this.skipSpace();
      if (!/^[,}\]]/.test(this.source[this.position] ?? "")) throw new Error(`unsupported expression at ${this.position}`);
      return new JavaScriptReference(reference[0]);
    }
    throw new Error(`unsupported value at ${this.position}`);
  }

  private object(depth: number): Record<string, unknown> {
    const result: Record<string, unknown> = Object.create(null);
    this.position++;
    for (;;) {
      this.skipSpace();
      if (this.source[this.position] === "}") { this.position++; return { ...result }; }
      const key = this.key();
      this.skipSpace();
      this.expect(":");
      result[key] = this.value(depth + 1);
      this.skipSpace();
      if (this.source[this.position] === ",") { this.position++; continue; }
      this.expect("}");
      return { ...result };
    }
  }

  private array(depth: number): unknown[] {
    const result: unknown[] = [];
    this.position++;
    for (;;) {
      this.skipSpace();
      if (this.source[this.position] === "]") { this.position++; return result; }
      result.push(this.value(depth + 1));
      this.skipSpace();
      if (this.source[this.position] === ",") { this.position++; continue; }
      this.expect("]");
      return result;
    }
  }

  private key(): string {
    const char = this.source[this.position];
    if (char === "\"" || char === "'" || char === "`") return this.string(char);
    const name = /^[A-Za-z_$][\w$]*|^\d+/.exec(this.source.slice(this.position, this.position + 200));
    if (name === null) throw new Error(`unsupported key at ${this.position}`);
    this.position += name[0].length;
    return name[0];
  }

  private string(quote: string): string {
    let result = "";
    this.position++;
    for (;;) {
      const char = this.source[this.position++];
      if (char === undefined) throw new Error("unterminated string");
      if (char === quote) return result;
      if (quote === "`" && char === "$" && this.source[this.position] === "{") throw new Error("template placeholder");
      if (char !== "\\") {
        if (quote !== "`" && (char === "\n" || char === "\r")) throw new Error("line break in string");
        result += char;
        continue;
      }
      const escaped = this.source[this.position++];
      if (escaped === undefined) throw new Error("unterminated escape");
      if (escaped === "u") result += this.unicodeEscape();
      else if (escaped === "x") result += this.codeUnit(2);
      else if (escaped === "\r") { if (this.source[this.position] === "\n") this.position++; }
      else if (escaped !== "\n") result += SIMPLE_ESCAPES[escaped] ?? escaped;
    }
  }

  private unicodeEscape(): string {
    if (this.source[this.position] !== "{") return this.codeUnit(4);
    const end = this.source.indexOf("}", this.position);
    const code = Number.parseInt(this.source.slice(this.position + 1, end), 16);
    if (end === -1 || !Number.isInteger(code) || code > 0x10ffff) throw new Error("invalid escape");
    this.position = end + 1;
    return String.fromCodePoint(code);
  }

  private codeUnit(length: number): string {
    const hex = this.source.slice(this.position, this.position + length);
    if (!new RegExp(`^[0-9a-f]{${length}}$`, "i").test(hex)) throw new Error("invalid escape");
    this.position += length;
    return String.fromCharCode(Number.parseInt(hex, 16));
  }

  private skipSpace(): void {
    while (/\s/.test(this.source[this.position] ?? "")) this.position++;
  }

  private expect(char: string): void {
    if (this.source[this.position] !== char) throw new Error(`expected ${char} at ${this.position}`);
    this.position++;
  }
}

const SIMPLE_ESCAPES: Record<string, string> = { n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", v: "\v", "0": "\0" };
