# Runda 5, prezentacija 1: tragovi generisanja u izlazu modela

**Prezenter:** Ivana Lazović. **Obim:** 9 novih pojmova, 23 slajda.

## Materijali

- [Prezentacija (PDF)](runda-5-prezentacija-1.pdf), sa izvorima na slajdovima.
- [Izvori i provera brojeva](izvori.md): za svaki broj sa slajdova rad, tabela ili odeljak iz kog potiče.
- [Simulacija za slajd 12](sim/spektar.py): kod koji pravi grafikon spektra (`python spektar.py`, potrebni `numpy` i `matplotlib`).

## Devet novih pojmova

| # | Pojam | Slajd | Uloga |
|---|---|---|---|
| P01 | [[Pripisivanje modelu]] | 4 | Određivanje modela, porodice ili komponente |
| P02 | [[Pripisivanje u otvorenom skupu]] | 4 | Mogućnost ishoda „nepoznat model“ |
| P03 | [[Profil tragova]] | 5 | Objedinjeni skup obeležja primerka |
| P04 | [[Jezička obeležja]] | 7 | Reči, fraze, format i semantika teksta |
| P05 | [[Leksička nadzastupljenost]] | 10 | Učestalost reči u odnosu na referencu |
| P06 | [[Ablacija]] | 17 | Uklanjanje komponente radi provere uzroka |
| P07 | [[Šahovski artefakt]] | 11 | Periodični trag povećavanja rezolucije |
| P08 | [[Neuronski vokoder]] | 16 | Završna komponenta sinteze govora |
| P09 | [[Dvostruka rekonstrukcija]] | 15 | Pripisivanje slike pomoću autoenkodera (AEDR) |

Oznake P01 do P09 su redni brojevi pojmova, a ne redosled slajdova.

## Veze sa postojećom bazom

Osnova: [[Trag generatora]], [[Spektralni artefakt]], [[Rekonstrukcija]], [[Neviđeni generator]], [[Prag odluke]], [[Detektor]], [[Spektrogram]], [[Detekcija zasnovana na rekonstrukciji]], [[Detektor bez treniranja]]. Iz runde 4: [[Kalibracija]], [[Neodređen nalaz]].

## Tri istraživačka pitanja

1. Može li se primerak pripisati modelu ili porodici modela?
2. Koje pravilnosti u izlazu razlikuju generatore?
3. Može li se trag povezati sa procesom nastanka: arhitekturom, podacima i preferencijama (3a), i koje komponente doprinose tragu (3b)?

Slajd 18 odgovara na ova pitanja i posebno navodi šta ostaje otvoreno.
