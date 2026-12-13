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
- Parafraziranje može da obavi čovek ili [[Parafrazer|parafrazer]]. Samo po sebi nema napadački cilj.
- U tekstualnom napadu menjaju se [[Token|tokeni]] i njihovi [[Kontekst|konteksti]], pa se menja i obrazac g-vrednosti. Generisanje parafraze ne garantuje zaobilaženje provere.
- [[Semantička sličnost]] pomaže proceni značenja, a [[Vernost izvornom tekstu]] proveri informacija koje parafraza prenosi.
- Postojeća beleška [[Napad regeneracijom]] opisuje širu ideju ponovnog pravljenja sadržaja. Ova beleška opisuje jezičku operaciju koja se može primeniti i izvan detekcije.
