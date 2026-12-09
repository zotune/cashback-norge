import assert from "node:assert/strict";
import { test } from "node:test";
import { JavaScriptReference, readJavaScriptLiteral } from "../src/backend/js-literal.js";

test("reads minified data literals without evaluating them", () => {
  const source = 'x=[{id:`1`,"name":"A\\u00e5\\n",n:-1.5e2,ok:!0,no:!1,nil:null,gone:void 0,logo:fi.url,list:[`a`,\'b\',],},]';
  const result = readJavaScriptLiteral(source, source.indexOf("["));
  assert.ok(result);
  assert.equal(result.end, source.length);
  const [row] = result.value as Record<string, unknown>[];
  assert.deepEqual({ ...row, logo: undefined }, {
    id: "1", name: "Aå\n", n: -150, ok: true, no: false, nil: null, gone: undefined, logo: undefined, list: ["a", "b"],
  });
  assert.ok(row!.logo instanceof JavaScriptReference);
  assert.equal((row!.logo as JavaScriptReference).name, "fi.url");
});

test("rejects code, placeholders and unterminated input", () => {
  for (const source of ["[load()]", "[a+b]", "[`${x}`]", "[{a:1}", "{a:`x}", "[new Date]", '["line\nbreak"]']) {
    assert.equal(readJavaScriptLiteral(source, 0), undefined, source);
  }
  // A __proto__ key is kept as data and never changes the prototype.
  const value = readJavaScriptLiteral('{"__proto__":{"polluted":1}}', 0)?.value as Record<string, unknown>;
  assert.equal(Object.getPrototypeOf(value), Object.prototype);
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
});
