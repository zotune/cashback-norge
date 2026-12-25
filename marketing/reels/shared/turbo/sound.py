"""Turbo: club beats and cartoon effects for the short reels. All audio is synthesized."""
import numpy as np

SR = 48000


def _t(seconds):
    return np.arange(round(seconds * SR)) / SR


def _noise(n, seed, low=0, high=SR / 2):
    """Band-limited noise by masking the spectrum."""
    spectrum = np.fft.rfft(np.random.default_rng(seed).standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spectrum[(f < low) | (f > high)] = 0
    x = np.fft.irfft(spectrum, n)
    return x / (np.abs(x).max() + 1e-9)


def _sweep(freq):
    return np.sin(2 * np.pi * np.cumsum(freq) / SR)


def punch():
    t = _t(.42)
    body = _sweep(48 + 190 * np.exp(-t * 34)) * np.exp(-t * 11)
    smack = _noise(len(t), 1, 700, 6500) * np.exp(-t * 60)
    return np.tanh(1.9 * (body + .75 * smack)) * .8


def boom():
    t = _t(1.1)
    body = _sweep(34 + 95 * np.exp(-t * 14)) * np.exp(-t * 4.3)
    return np.tanh(2.2 * body + .5 * _noise(len(t), 2, 60, 1500) * np.exp(-t * 16)) * .75


def swing():
    t = _t(.26)
    return _noise(len(t), 3, 500, 5200) * np.sin(np.pi * t / t[-1]) ** 3 * .42


def pump():
    t = _t(.34)
    air = _noise(len(t), 4, 1300, 8500) * np.sin(np.pi * np.clip(t / .3, 0, 1)) ** 1.4
    squeak = _sweep(620 + 780 * np.clip(t / .2, 0, 1)) * np.exp(-((t - .13) / .06) ** 2)
    return .34 * air + .13 * squeak


def boing():
    t = _t(.6)
    return _sweep(210 + 150 * np.sin(2 * np.pi * 9 * t) * np.exp(-3 * t) + 160 * t) * np.exp(-t * 5.5) * .36


def bell():
    t = _t(1.3)
    parts = [(830, 1), (1246, .6), (1660, .5), (2210, .4), (3122, .25)]
    ring = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * (2.3 + f / 900)) for f, a in parts)
    out = ring * .17
    again = round(.17 * SR)
    out[again:] += ring[:-again] * .17
    return out


def coins():
    t = _t(.8)
    out = np.zeros(len(t))
    rng = np.random.default_rng(5)
    for i in range(9):
        start = round((.055 * i + .02 * rng.random()) * SR)
        f = 2300 + 1500 * rng.random()
        u = t[:len(t) - start]
        out[start:] += (np.sin(2 * np.pi * f * u) + .5 * np.sin(2 * np.pi * f * 1.51 * u)) * np.exp(-u * 24) * .1
    return out


def riser():
    t = _t(.75)
    v = t / t[-1]
    return (_noise(len(t), 6, 900, 9000) * .22 + _sweep(180 + 900 * v ** 2) * .14) * v ** 2


def scratch():
    t = _t(.36)
    wobble = np.abs(np.sin(2 * np.pi * 5.2 * t))
    return (_noise(len(t), 7, 500, 4200) * .3 + _sweep(300 + 1500 * wobble) * .17) * wobble * np.exp(-t * 3)


def buzz():
    t = _t(.38)
    tone = np.sign(np.sin(2 * np.pi * 104 * t)) + np.sign(np.sin(2 * np.pi * 131 * t))
    return np.convolve(tone, np.ones(24) / 24, 'same') * np.clip(t / .008, 0, 1) * np.clip((.38 - t) / .06, 0, 1) * .19


def hose():
    t = _t(.75)
    env = np.clip(t / .05, 0, 1) * np.clip((.75 - t) / .12, 0, 1)
    return _noise(len(t), 8, 900, 7500) * (.8 + .2 * np.sin(2 * np.pi * 13 * t)) * env * .34


def splash():
    t = _t(.7)
    body = _noise(len(t), 9, 250, 5200) * np.exp(-t * 7) * np.clip(t / .012, 0, 1)
    drips = sum(np.where(t > d, _sweep(f + 900 * np.clip(t - d, 0, .05)) * np.exp(-np.clip(t - d, 0, None) * 42), 0) for d, f in ((.16, 700), (.27, 980), (.41, 820)))
    return .5 * body + .2 * drips


def horn():
    """A party blower that unrolls and rolls back in."""
    t = _t(.62)
    f = 390 + 70 * np.clip(t / .12, 0, 1) - 130 * np.clip((t - .46) / .14, 0, 1) + 12 * np.sin(2 * np.pi * 31 * t)
    tone = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) / h for h in (1, 2, 3, 4, 5, 7))
    return np.tanh(1.5 * tone) * np.clip(t / .02, 0, 1) * np.clip((.62 - t) / .09, 0, 1) * .27


def bubbles():
    t = _t(.9)
    out = np.zeros(len(t))
    rng = np.random.default_rng(13)
    for i in range(8):
        start = round((.09 * i + .04 * rng.random()) * SR)
        u = t[:len(t) - start]
        out[start:] += _sweep(280 + 260 * rng.random() + 2600 * u) * np.exp(-u * 26) * .2
    return out


def mosquito():
    t = _t(1.1)
    f = 610 + 45 * np.sin(2 * np.pi * 2.3 * t) + 14 * np.sin(2 * np.pi * 27 * t)
    tone = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) / h for h in (1, 2, 3, 4))
    return tone * np.clip(t / .08, 0, 1) * np.clip((1.1 - t) / .15, 0, 1) * .15


def slurp():
    t = _t(.6)
    v = t / t[-1]
    gurgle = .55 + .45 * np.sin(2 * np.pi * (14 + 22 * v) * t)
    return (_noise(len(t), 14, 600, 3600) * .34 + _sweep(240 + 760 * v ** 2) * .16) * gurgle * np.sin(np.pi * v) ** .6


def thunder():
    t = _t(1.8)
    crack = _noise(len(t), 15, 200, 4800) * np.exp(-t * 14)
    roll = _noise(len(t), 16, 28, 260) * np.exp(-t * 2.2) * (.7 + .3 * np.sin(2 * np.pi * 3.1 * t))
    return np.tanh(1.5 * (.6 * crack + roll)) * .55


def saw():
    """A chainsaw that revs and settles."""
    t = _t(1)
    f = 62 + 58 * np.clip(t / .12, 0, 1) - 26 * np.clip((t - .55) / .4, 0, 1) + 5 * np.sin(2 * np.pi * 7 * t)
    phase = np.cumsum(f) / SR
    engine = 2 * (phase % 1) - 1 + .6 * np.sign(np.sin(4 * np.pi * phase))
    engine = np.convolve(engine, np.ones(10) / 10, 'same')
    env = np.clip(t / .02, 0, 1) * np.clip((1 - t) / .15, 0, 1)
    return np.tanh(1.3 * (engine + .5 * _noise(len(t), 17, 1200, 7000))) * env * .24


def ufo():
    """A wobbling theremin."""
    t = _t(1.2)
    f = 520 + 240 * np.sin(2 * np.pi * .8 * t) + 34 * np.sin(2 * np.pi * 6.5 * t)
    return (_sweep(f) + .3 * _sweep(2 * f)) * np.clip(t / .1, 0, 1) * np.clip((1.2 - t) / .25, 0, 1) * .2


def rotor():
    """Helicopter blades passing overhead."""
    t = _t(1.2)
    chop = np.maximum(0, np.sin(2 * np.pi * 12 * t)) ** 3
    air = _noise(len(t), 18, 60, 900) + .4 * _sweep(np.full(len(t), 84.))
    return air * (.18 + chop) * np.clip(t / .12, 0, 1) * np.clip((1.2 - t) / .3, 0, 1) * .5


def growl():
    """A dusty monster clearing its throat."""
    t = _t(.95)
    f = 74 + 20 * np.sin(2 * np.pi * 1.4 * t) - 24 * t
    voice = np.tanh(3 * _sweep(f)) * (.55 + .45 * np.sin(2 * np.pi * 23 * t))
    return (.8 * voice + .5 * _noise(len(t), 19, 90, 1100)) * np.clip(t / .06, 0, 1) * np.clip((.95 - t) / .3, 0, 1) * .4


def press():
    """A hydraulic press: hiss, then metal on metal."""
    t = _t(.95)
    hiss = _noise(len(t), 20, 1500, 9000) * np.clip(t / .03, 0, 1) * np.clip((.36 - t) / .08, 0, 1) * .26
    u = np.maximum(0, t - .34)
    hit = (t > .34) * (np.tanh(2 * _sweep(40 + 80 * np.exp(-u * 18))) * np.exp(-u * 6) + .3 * np.sin(2 * np.pi * 611 * u) * np.exp(-u * 9))
    return hiss + .55 * hit


def slide():
    """Shoes with no grip on ice."""
    t = _t(.8)
    scrape = _noise(len(t), 21, 1800, 7500) * (.6 + .4 * np.sin(2 * np.pi * 5 * t))
    return (scrape * .26 + .1 * _sweep(1500 - 800 * t)) * np.sin(np.pi * t / .8) ** .6


def meow():
    """A cat with a complaint."""
    t = _t(.8)
    f = 520 + 330 * np.sin(np.pi * np.clip(t / .62, 0, 1)) - 150 * t + 9 * np.sin(2 * np.pi * 7 * t)
    phase = 2 * np.pi * np.cumsum(f) / SR
    nasal = sum(a * np.sin(k * phase) for k, a in ((1, 1), (2, .8), (3, .55), (4, .22), (5, .1)))
    return nasal * np.clip(t / .07, 0, 1) * np.clip((.8 - t) / .32, 0, 1) * .19


def baa():
    """A sheep."""
    t = _t(.9)
    phase = 2 * np.pi * np.cumsum(245 - 35 * t + 13 * np.sin(2 * np.pi * 8.5 * t)) / SR
    voice = sum(np.sin(k * phase) / k ** .7 for k in range(1, 9))
    return voice * (.68 + .32 * np.sin(2 * np.pi * 8.5 * t)) * np.clip(t / .06, 0, 1) * np.clip((.9 - t) / .28, 0, 1) * .15


def piano():
    """Both paws on the keys."""
    t = _t(1.1)
    keys = (131, 139, 185, 196, 277, 311)
    return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 * np.exp(-t * (2.2 + k)) for f in keys for k in (1, 2, 3)) * .11


def shatter():
    """Ice or glass in many small pieces."""
    t = _t(.9)
    out = _noise(len(t), 22, 2600, 12000) * np.exp(-t * 17) * .5
    rng = np.random.default_rng(23)
    for start, f in zip(rng.uniform(0, .42, 16), rng.uniform(2100, 6200, 16)):
        u = np.maximum(0, t - start)
        out += (t > start) * np.sin(2 * np.pi * f * u) * np.exp(-u * 26) * .1
    return out


def rocket():
    """A firework going up."""
    t = _t(1.1)
    return (_sweep(700 + 1900 * (t / 1.1) ** 1.5) * .2 + _noise(len(t), 24, 900, 6000) * .28) * np.clip(t / .06, 0, 1) * np.clip((1.1 - t) / .2, 0, 1)


def cluck():
    """A hen with an opinion: three short clucks and one long."""
    t = _t(.95)
    out = np.zeros(len(t))
    for start, length, f in ((0, .09, 430), (.17, .08, 460), (.33, .09, 440), (.5, .4, 520)):
        u = np.clip((t - start) / length, 0, 1)
        phase = 2 * np.pi * np.cumsum(f + 330 * np.sin(np.pi * u) ** 2) / SR
        out += sum(np.sin(k * phase) / k ** .8 for k in range(1, 7)) * np.sin(np.pi * u) ** .7 * (t >= start)
    return out * .15


def chirp():
    """A small cheerful bird."""
    t = _t(.6)
    out = np.zeros(len(t))
    for start in (0, .13, .26, .42):
        u = np.clip((t - start) / .1, 0, 1)
        out += _sweep(2700 + 1500 * np.sin(np.pi * u)) * np.sin(np.pi * u) * (t >= start)
    return out * .2

# Impacts land on the word they illustrate, so keep them below the narrator.
EFFECT_LEVEL = .62
SOUNDS = {f.__name__: (lambda f=f: EFFECT_LEVEL * f())
          for f in (punch, boom, swing, pump, boing, bell, coins, riser, scratch, buzz, hose, splash, horn,
                    bubbles, mosquito, slurp, thunder, saw, ufo, rotor, growl, press, slide, meow, baa, piano, shatter, rocket, cluck, chirp)}

# (beats per minute, root note, bass steps, chord offsets per bar, lead pattern, level)
# Track 2 is for credit advertising: quiet, so the price example is easy to hear. Track 3 is a slow detective walk.
TRACKS = [
    (128, 41, (0, 0, 7, 0, 10, 0, 7, 5), (0, 0, 5, 3), (0, 7, 12, 7, 10, 7, 15, 12), .62),
    (112, 43, (0, 0, 0, 7, 0, 0, 10, 7), (0, 8, 3, 10), (12, 0, 7, 0, 15, 14, 7, 0), .62),
    (122, 45, (0, 12, 0, 12, 0, 12, 7, 12), (0, 5, 8, 7), (0, 3, 7, 12, 15, 12, 7, 3), .4),
    (100, 40, (0, 3, 5, 6, 7, 6, 5, 3), (0, 0, 5, 7), (12, 15, 18, 19, 22, 19, 18, 15), .46),
]


def beat(duration, index):
    bpm, root, bass, chords, lead, level = TRACKS[index]
    n = round(duration * SR)
    step = 60 / bpm / 2
    drums, tonal = np.zeros(n + SR), np.zeros(n + SR)
    duck = np.ones(n + SR)
    kt = _t(.3)
    kick = np.tanh(2.4 * _sweep(46 + 150 * np.exp(-kt * 32)) * np.exp(-kt * 10)) * .5
    clap = _noise(round(.2 * SR), 11, 900, 7000) * np.exp(-_t(.2) * 23) * .2
    hat = _noise(round(.06 * SR), 12, 7000, 15000) * np.exp(-_t(.06) * 75) * .1
    pump_curve = 1 - .72 * np.exp(-_t(.32) * 11)

    def add(track, start, clip):
        track[start:start + len(clip)] += clip[:max(0, len(track) - start)]

    for k in range(int(duration / step) + 1):
        at = round(k * step * SR)
        if at >= n:
            break
        bar, pos = divmod(k, 8)
        base = root + chords[bar % 4]
        if k % 2 == 0:
            add(drums, at, kick)
            end = min(len(duck), at + len(pump_curve))
            duck[at:end] = np.minimum(duck[at:end], pump_curve[:end - at])
        else:
            add(drums, at, hat)
        if k % 4 == 2:
            add(drums, at, clap)
        t = _t(step * .92)
        f = 440 * 2 ** ((base - 12 + bass[pos] - 69) / 12)
        saw = sum(np.sin(2 * np.pi * f * h * t) / h * np.exp(-t * h * 1.6) for h in range(1, 9))
        add(tonal, at, np.tanh(1.6 * saw) * np.exp(-t * 3.5) * .17)
        t = _t(.42)
        f = 440 * 2 ** ((base + 24 + lead[(k * 3 if bar % 4 == 3 else k) % 8] - 69) / 12)
        pluck = np.sin(2 * np.pi * f * t + 1.8 * np.exp(-t * 16) * np.sin(4 * np.pi * f * t))
        add(tonal, at, pluck * np.exp(-t * 11) * .075)
    echo = round(1.5 * step * SR)
    tonal[echo:] += .28 * tonal[:-echo]
    out = np.tanh(1.15 * (drums + tonal * duck))[:n]
    return level * out * np.clip((duration - np.arange(n) / SR) / .5, 0, 1)
