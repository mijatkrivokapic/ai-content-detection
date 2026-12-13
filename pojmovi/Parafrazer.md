---
tip: pojam
aliases: [paraphraser, sistem za parafraziranje]
izvor: K. Krishna i dr., Paraphrasing evades detectors of AI-generated text, but retrieval is an effective defense, NeurIPS 2023, odeljak 3; https://arxiv.org/abs/2303.13408
---
# Parafrazer (paraphraser)

## Definicija
Parafrazer je sistem koji za zadati ulazni tekst proizvodi preformulisanu verziju sa ciljem [[Parafraziranje|očuvanja značenja uz promenu formulacije]]. Može koristiti poseban model ili jezički model sa zadatkom preformulisanja.

## Jednostavan primer
Sudija daje programu opis prvog bacanja plave kocke. Program vrati drugačiju rečenicu o istoj šestici. Program ima ulogu parafrazera, dok bacanje i beleženje ishoda pripadaju drugim delovima primera.

## Primer
U Vidikovom ogledu izvorni model pravi označeni tekst, parafrazer ga preformuliše, a posebna provera ispituje žig. U ETH-ovom objavljenom ispitivanju izvorni model je Llama2-7B sa SynthID-Text-om, a parafrazer DIPPER-11B. To je lokalni istraživački sistem, bez tvrdnje da su izvršene iste provere nad trenutnim Geminijem.

## Kontraprimer
**Agencija Vidik.** Program koji samo izračuna [[Perpleksnost|perpleksnost]] teksta nije parafrazer. On ocenjuje ulaz, ali ne proizvodi njegovu preformulisanu verziju.

## Napomene
- Parafraziranje je operacija, a parafrazer sistem koji je izvršava. Nije svaki [[Generativni model|generativni model]] namenski parafrazer.
- Izlaz može pogrešiti broj, ime ili negaciju, pa cilj sistema nije garancija kvaliteta svakog izlaza.
- DIPPER je konkretan model iz rada iz 2023. ETH ga 2024. koristi u posebnom SynthID-Text eksperimentu: https://www.sri.inf.ethz.ch/blog/probingsynthid
