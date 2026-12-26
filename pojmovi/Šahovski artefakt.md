---
tip: pojam
aliases: [checkerboard artifact, checkerboard pattern]
izvor: A. Odena, V. Dumoulin i C. Olah, „Deconvolution and Checkerboard Artifacts“, Distill, 2016, DOI 10.23915/distill.00003
---
# Šahovski artefakt (checkerboard artifact)

## Definicija
Šahovski artefakt je [[Spektralni artefakt|spektralni artefakt]] koji se u slici vidi kao periodični obrazac, nalik mreži naizmenično svetlijih i tamnijih piksela ili oblasti, a može nastati pri povećavanju rezolucije transponovanom konvolucijom. Čest uzrok je neujednačeno preklapanje doprinosa kada veličina filtra nije deljiva korakom.

## Jednostavan primer
Sudija dobije digitalnu ilustraciju crvene kocke na ravnoj pozadini. Na pozadini se pojavljuje pravilna mreža sitnih svetlijih i tamnijih polja koja ne pripada stvarnoj sceni, već postupku kojim je slika povećana.

## Primer
Generator slike koji u završnom delu koristi transponovanu konvoluciju sa kernelom 3 i korakom 2 daje susednim pikselima naizmenično jedan i dva preklopljena doprinosa. U ilustraciji poplave zato se pojavljuje šahovski obrazac, a u spektru slike vrh na periodu od dva piksela. Vidik ga beleži kao mogući trag konkretne arhitekture, ali ne kao univerzalni dokaz da je slika generisana.

## Kontraprimer
**Agencija Vidik.** Fotografija pravilne ograde može imati periodičan obrazac zbog same scene. Takav obrazac nije šahovski artefakt generatora samo zato što se ponavlja.

## Napomene
- Pravilna mreža u slici u [[Frekvencijski domen|frekvencijskom domenu]] daje vrh na frekvenciji koja odgovara njenom periodu.
- Odena i saradnici pokazuju da neujednačeno preklapanje u transponovanoj konvoluciji može proizvesti ovakve obrasce i predlažu promenu veličine slike pa običnu konvoluciju.
- Simulacija u `runde/runda-5/prezentacija-1/sim/` pokazuje da zamena transponovane konvolucije promenom veličine i konvolucijom uklanja vrh na periodu od dva piksela. To je intervencija zamenom, a ne [[Ablacija|ablacija]] u užem smislu. Simulacija koristi jednake težine filtra; trenirane mreže mogu artefakt delimično ublažiti.
- Artefakt zavisi od arhitekture i načina povećavanja rezolucije; nije prisutan u svim generisanim slikama.
