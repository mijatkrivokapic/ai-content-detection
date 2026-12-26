---
tip: pojam
aliases: [g-value, g vrednost, watermarking function value]
izvor: S. Dathathri i dr., „Scalable watermarking for identifying large language model outputs“, Nature 634, 818–823, 2024, slika 2 i odeljak Methods
---
# G-vrednost (g-value)

## Definicija
G-vrednost je pseudoslučajna vrednost 0 ili 1 koju [[Ključ žiga|ključ žiga]] i nekoliko poslednjih [[Token|tokena]] [[Kontekst|konteksta]] dodeljuju svakom tokenu rečnika, posebno za svaku od m funkcija g1, ..., gm. Ko ne zna ključ, ne može da je predvidi: za njega su 0 i 1 jednako verovatni.

## Jednostavan primer
Turnirski program ima tablicu ključa koja za svaki prethodni broj navodi tri broja sa g-vrednošću 1. Posle petice g-vrednost 1 imaju 1, 4 i 6, a 0 imaju 2, 3 i 5. Četvorka bačena posle petice zato ima g-vrednost 1, a ista četvorka bačena posle trojke može imati 0, jer posle trojke važi drugi red tablice.

## Primer
Javni četbot piše izveštaj o nevremenu za nalog „meštanin“ i stigao je do reči „Drvo je palo na“. Ključ proizvođača i ta četiri tokena daju svakom tokenu rečnika 30 g-vrednosti, po jednu za svaku funkciju: „kuću“ dobija g1 = 1 i g2 = 1, „automobil“ g1 = 0 i g2 = 1, a „put“ g1 = 1 i g2 = 0. Posle reči „Drvo je palo preko“ isti tokeni dobijaju nove, nezavisne g-vrednosti. Agencija Vidik ne zna ključ, pa g-vrednosti računa portal za proveru porekla.

## Kontraprimer
**Kocka.** Verovatnoća 1/6 sa kojom poštena kocka daje četvorku nije g-vrednost: ne zavisi od ključa, i svako je zna.

**Agencija Vidik.** Verovatnoća koju jezički model četbota dodeljuje tokenu „automobil“ posle „Drvo je palo na“ nije g-vrednost: zavisi od modela, a ne od ključa, i može je izračunati svako ko ima model.

## Napomene
- G-vrednost ne zavisi od toga koliko je token verovatan po modelu: verovatan token može imati g-vrednost 0, a malo verovatan 1.
- G-vrednosti se koriste dva puta: pri generisanju ih koristi [[Turnirsko uzorkovanje|turnirsko uzorkovanje]], a pri proveri [[Funkcija ocene žiga|funkcija ocene žiga]]. SynthID-Text koristi m = 30.
- Pripadnost zelenoj listi iz beleške [[Vodeni žig]] takođe je pseudoslučajna vrednost 0 ili 1 određena ključem i prethodnim tokenom. Razlika je u upotrebi: zelena lista obuhvata četvrtinu rečnika i služi za pomeranje [[Logit|logita]], a g-vrednosti ima m po tokenu i služe za izbor pobednika u turniru.
