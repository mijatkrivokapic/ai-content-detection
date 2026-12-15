---
tip: pojam
aliases: [paraphrasing, preformulisanje teksta]
izvor: K. Krishna i dr., Paraphrasing evades detectors of AI-generated text, but retrieval is an effective defense, NeurIPS 2023, odeljak 3; https://arxiv.org/abs/2303.13408
---
# Parafraziranje (paraphrasing)

## Definicija
Parafraziranje je izražavanje sadržaja teksta drugim rečima ili drugačijom konstrukcijom rečenica, uz očuvanje njegovog značenja.

## Jednostavan primer
Sudija u kontekstu Kocka opis „Plava kocka je pri prvom bacanju dala šesticu“ preformuliše u „Na prvom bacanju plave kocke pala je šestica“. Redosled reči se promenio, a opisuje se isti ishod istog bacanja.

## Primer
U kontrolisanom ogledu Vidik menja tekst „U Čačku je nevreme oborilo tri stabla“ u „Tri stabla pala su usled nevremena u Čačku“. Čuva početnu i preformulisanu verziju i proverava da li je oslabljen [[Vodeni žig|vodeni žig]]. To je primena jezičke operacije u [[Napad uklanjanjem|napadu uklanjanjem]], a ne definicija samog napada.

## Kontraprimer
**Agencija Vidik.** Zameniti „tri stabla“ sa „pet stabala“ menja informaciju iz izvornika. Takav izlaz zahteva ispravku, čak i ako provera više ne otkriva žig.

## Napomene
- Parafraziranje može da obavi čovek ili parafrazer, sistem koji za ulazni tekst proizvodi preformulisanu verziju. DIPPER-11B je konkretan model iz rada Krishna i saradnika iz 2023. Sam postupak nema nužno napadački cilj.
- U ETH-ovom SynthID-Text ispitivanju iz 2024. Llama2-7B pravi tekst sa žigom, DIPPER-11B ga preformuliše, a lokalni detektor proverava žig. Parafrazer ne dobija ključ detektora. Ovo ispitivanje ne predstavlja proveru trenutnog Geminija: https://www.sri.inf.ethz.ch/blog/probingsynthid
- U tekstualnom napadu menjaju se [[Token|tokeni]] i njihovi [[Kontekst|konteksti]], pa se menja i obrazac g-vrednosti. Generisanje parafraze ne garantuje zaobilaženje provere.
- [[Semantička sličnost]] pomaže proceni značenja. P-SP poredi tekstualne vektore [[Kosinusna sličnost|kosinusnom sličnošću]], a važne informacije dodatno se proveravaju prema izvorniku.
- Postojeća beleška [[Napad regeneracijom]] opisuje širu ideju ponovnog pravljenja sadržaja. Ova beleška opisuje jezičku operaciju koja se može primeniti i izvan detekcije.
