"""Short original Christmas arrangements for the shopping reels."""
import numpy as np
from shared.kveldstur.score import SR

# Voicings are relative to the tonic. Different openings, keys and motifs for each story.
CHORDS = {
    "I": (0, (12, 16, 19, 26)), "V": (-5, (11, 14, 17, 21)),
    "IV": (-7, (9, 12, 16, 19)), "ii": (2, (14, 17, 21, 24)),
    "vi": (-3, (12, 16, 19, 21)), "iii": (4, (11, 14, 16, 19)),
}
SONGS = [
    (40, "I IV I V vi IV ii V", (0,4,7,9,7,4), 4),
    (38, "IV iii ii V I vi IV V", (7,4,0,2,4,9), 3),
    (41, "vi IV I V vi iii ii V", (4,7,12,9,7,2), 4),
    (36, "I vi ii V IV iii ii V", (12,7,4,7,2,0), 3),
    (39, "IV V iii vi ii V I V", (0,2,4,7,9,12), 4),
    (38, "I iii IV V ii V I V", (7,12,9,7,4,2), 4),
    (41, "IV I ii V vi iii IV V", (4,9,7,4,0,2), 3),
    (39, "vi ii V I IV iii ii V", (0,7,4,12,9,4), 4),
    (40, "I IV iii vi ii IV I V", (4,2,0,9,7,12), 3),
    (36, "I V vi IV iii ii IV V", (12,9,7,0,4,7), 4),
    (38, "IV V I iii vi ii IV V", (9,7,4,2,0,7), 3),
    (40, "I vi IV V iii IV ii V", (7,2,4,7,12,9), 4),
    (37, "I IV V iii vi IV ii V", (4,0,7,9,12,7), 4),
    (39, "I IV ii V iii vi IV V", (7,4,9,12,7,2), 3),
    (36, "IV I V vi ii IV V I", (4,12,9,7,2,4), 4),
    (42, "I vi IV iii ii V IV V", (0,7,9,4,7,12), 4),
    (38, "ii V I vi IV I ii V", (9,4,2,7,4,12), 3),
    (41, "I iii vi IV ii V I V", (12,9,4,7,0,4), 4),
]


def carol(duration, index):
    key, progression, tune, meter = SONGS[index]
    chords = progression.split()
    out = np.zeros(round(duration*SR))
    beat = .686
    rng = np.random.default_rng(100+index)

    def play(start, pitch, amp, decay, tone):
        i = round(start*SR)
        clip = out[i:i+round(5*decay*SR)]
        t = np.arange(len(clip))/SR
        phase = t * 2*np.pi*440 * 2**((pitch-69)/12)
        if tone == "bells":
            signal = np.sin(phase) + .22*np.sin(phase*3.014) + .14*np.sin(phase*4.103)
        elif tone == "sleigh":
            signal = sum(np.sin(phase*r) for r in [1,1.09,1.18,1.21,1.57,2.15])*.29
            signal += rng.normal(0,.09,len(clip))
        else:
            signal = np.sin(phase+.53*np.exp(-8*t)*np.sin(phase*2.007))+.22*np.sin(phase*1.004)
        clip += signal * amp * np.exp(-t/decay)*(1-np.exp(-t*(210 if tone!="keys" else 61)))

    bars = max(1, int((duration-1.12)/(beat*meter))+1)
    for b in range(bars):
        final = b==bars-1
        bass, notes = CHORDS["I" if final else chords[b%8]]
        base = b*beat*meter
        play(base, key+bass, .068, .68, "keys")
        for i, n in enumerate(notes):
            play(base+i*.025, key+n, .029, .79, "keys")
            if not final and i>0:
                play(base+beat*(i-.5),key+n,.028,.28,"keys")
        if final:
            for i,n in enumerate([0,7,12]):
                play(base+i*.225,key+24+n,.036,.55,"bells")
        else:
            for j,off in enumerate([0,.53,1.52,meter-.52]):
                n=tune[(2*b+j)%6] if b%2==0 else notes[(b+j)%4]-12
                play(base+off*beat,key+24+n,.035 if j%2==0 else .023,.4,"bells")
            for j in range(meter):
                for lag,amplitude in [(0,.013),(.05,.006)]:
                    play(base+j*beat+lag,94+rng.random()*2,amplitude,.085,"sleigh")
    for lag in [.121,.203,.359]:
        shift=round(SR*lag)
        out[shift:]+=.09*out[:-shift]
    return out * np.clip((duration-np.arange(len(out))/SR)/.85,0,1)
