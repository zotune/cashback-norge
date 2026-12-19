"""Kveldstur • original electric piano, bell melody and footfalls. All audio is synthesized."""
import numpy as np

SR = 48000


def snow_step():
    rng = np.random.default_rng(96)
    t = np.arange(round(.19 * SR)) / SR
    crunch = np.convolve(rng.normal(size=len(t)), np.hanning(23) / 11, 'same')
    heel = np.sin(2*np.pi * (111*t - 138*t*t))
    env = np.minimum(t/.012, 1) * np.exp(-t/.038)
    return (.065 * heel + .18 * crunch) * env


def winter_music(duration):
    sound = np.zeros(round(duration*SR))
    beat = 60 / 87.5
    # Each beat matches two footfalls. The turnaround resolves into the last bar.
    chords = [
        (41, [53, 57, 60, 64, 67]), (40, [52, 55, 59, 62, 67]),
        (38, [53, 57, 60, 64, 69]), (43, [53, 57, 59, 64, 67]),
        (36, [52, 55, 60, 62, 67]), (43, [50, 53, 57, 60, 65]),
        (36, [52, 55, 57, 62, 67]),
    ]
    melody = [
        [(0, 76), (.62, 79), (1.5, 81), (3.25, 76)],
        [(0, 74), (2.25, 71), (2.75, 74), (3.5, 76)],
        [(0, 77), (1.5, 76), (2, 72), (3.5, 69)],
        [(0, 71), (1.5, 74), (2.5, 79), (3.5, 77)],
        [(0, 76), (.62, 79), (1.5, 84), (3.25, 79)],
        [(0, 77), (1.5, 74), (2.5, 71), (3, 74)],
        [(0, 72), (.6, 76), (1, 79), (1.6, 84)]
    ]

    def note(at, key, level, decay, bell=False):
        start = round(at*SR)
        samples = sound[start:start+round(decay*6*SR)]
        t = np.arange(len(samples)) / SR
        phase = 2*np.pi*t * 440 * 2**((key-69)/12)
        tine = np.sin(phase*2.004) * np.exp(-9*t)
        body = np.sin(phase + .47*tine) + .21*np.sin(phase*1.003)
        if bell:
            body += .23*np.sin(phase*3.01)*np.exp(-6*t)
        env = (1-np.exp(-t/(.005 if bell else .019))) * np.exp(-t/decay)
        samples += level*body*env

    for bar in range(int(duration/(4*beat))+1):
        section = bar % len(chords)
        bass, keys = chords[section]
        start = bar*4*beat
        note(start, bass, .079, .65)
        if section != 6:
            note(start+2*beat, bass+7, .046, .48)
        for i,key in enumerate(keys):
            note(start+.014*i, key, .033, .74)
            if section != 6:
                note(start+(2.48+.02*i)*beat,key,.018,.42)
        for offset,key in melody[section]:
            note(start+offset*beat, key, .046, .41, bell=True)
    for delay,gain in [(.102,.11),(.189,.07),(.345,.046)]:
        lag = int(SR*delay)
        sound[lag:] += gain * sound[:-lag]
    t = np.arange(len(sound))/SR
    return sound * np.clip((duration-t)/.9,0,1)
