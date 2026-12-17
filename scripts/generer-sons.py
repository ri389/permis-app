"""Génère les effets sonores des réponses (assets/sons/*.wav), sans dépendance."""
import math
import struct
import wave

TAUX = 44100


def note(freq, debut, duree, volume, amorti, harmoniques=((1, 1.0), (2, 0.25), (3, 0.08))):
    return (freq, debut, duree, volume, amorti, harmoniques)


def rendre(notes, longueur, chemin):
    n = int(TAUX * longueur)
    echantillons = [0.0] * n
    for freq, debut, duree, volume, amorti, harmoniques in notes:
        d0 = int(debut * TAUX)
        for i in range(int(duree * TAUX)):
            if d0 + i >= n:
                break
            t = i / TAUX
            attaque = min(1.0, t / 0.006)  # évite le clic de départ
            enveloppe = attaque * math.exp(-t * amorti)
            s = sum(a * math.sin(2 * math.pi * freq * k * t) for k, a in harmoniques)
            echantillons[d0 + i] += volume * enveloppe * s
    # fondu de sortie pour finir proprement
    fondu = int(0.02 * TAUX)
    for i in range(fondu):
        echantillons[n - 1 - i] *= i / fondu
    crete = max(abs(x) for x in echantillons) or 1
    with wave.open(chemin, 'wb') as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(TAUX)
        f.writeframes(b''.join(struct.pack('<h', int(x / crete * 0.8 * 32767)) for x in echantillons))


# Bonne réponse : deux notes claires qui montent (mi puis si), façon carillon.
rendre([note(659.25, 0.0, 0.45, 0.8, 9), note(987.77, 0.09, 0.5, 0.9, 7)], 0.6, 'assets/sons/bonne-reponse.wav')

# Mauvaise réponse : deux notes graves et rondes qui descendent, sans agressivité.
douces = ((1, 1.0), (2, 0.12))
rendre([note(311.13, 0.0, 0.25, 0.9, 10, douces), note(233.08, 0.13, 0.4, 0.9, 8, douces)], 0.5, 'assets/sons/mauvaise-reponse.wav')
