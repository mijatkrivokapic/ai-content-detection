---
tip: pojam
aliases: [neural vocoder]
izvor: C. Sun, S. Jia, S. Hou i S. Lyu, „AI-Synthesized Voice Detection Using Neural Vocoder Artifacts“, CVPR Workshops 2023, 904–912
---
# Neuronski vokoder (neural vocoder)

## Definicija
Neuronski vokoder je neuronska mreža koja akustičku reprezentaciju govora, kao što je mel-[[Spektrogram|spektrogram]], pretvara u talasni oblik zvučnog signala. Koristi se kao završna komponenta u mnogim sistemima za sintezu govora i konverziju glasa.

## Jednostavan primer
Virtuelni čitač izgovara rečenicu „Pala je šestica“. Sistem prvo napravi akustičku reprezentaciju izgovora, a zatim je neuronski vokoder pretvara u niz vrednosti zvučnog signala koji se reprodukuje kao govor.

## Primer
Vidik dobija glasovnu poruku dopisnika za koju se sumnja da je generisana. Jedan od mogućih tragova nalazi se u artefaktima neuronskog vokodera koji je pretvorio akustičku reprezentaciju u talasni oblik. Detektor može da koristi prepoznavanje vokodera kao pomoćni zadatak, kako bi naučio obeležja važna za prepoznavanje sintetičkog glasa.

## Kontraprimer
**Opšti slučaj.** Mel-spektrogram je akustička reprezentacija, a ne neuronski vokoder. Talasni oblik je izlazni signal, a ne sam vokoder.

## Napomene
- Neuronski vokoder je komponenta sistema za sintezu zvuka; nije sinonim za ceo sistem za pretvaranje teksta u govor.
- Sun i saradnici koriste mrežu RawNet2 sa dva zadatka: razlikovanje pravog i sintetičkog glasa i prepoznavanje vokodera kao pomoćni zadatak.
- Pri treniranju i testu na istom skupu podataka prijavljene su EER vrednosti 0,13% na LibriSeVoc, 0,19% na WaveFake i 4,54% na ASVspoof 2019.
- Pri treniranju na LibriSeVoc i testu na WaveFake EER raste na 26,95%. Autori navode da su naučeni tragovi vezani za vokodere viđene tokom treniranja, pa se trag ne sme predstavljati kao univerzalan. U istom testu osnovni RawNet2, bez pomoćnog zadatka, ima EER 25,98%, pa prepoznavanje vokodera ne rešava prenos na nove vokodere.
- Pojam se povezuje sa [[Spektrogram|spektrogramom]], [[Profil tragova|profilom tragova]] i [[Trag generatora|tragom generatora]].
