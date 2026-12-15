---
tip: pojam
aliases: [spectral loss, spectral difference loss]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljci 5.1 i 5.2.4; https://arxiv.org/abs/2405.08363
---
# Spektralni gubitak (spectral loss)

## Definicija
Spektralni gubitak je funkcija gubitka koja meri odstupanje dva primerka u [[Frekvencijski domen|frekvencijskom domenu]] ili preko osobina izabranih da predstavljaju njihove frekvencijske razlike.

## Jednostavan primer
Zapisnici „6,1,6,1,…“ i „5,2,5,2,…“ imaju isti prosek 3,5 i istu brzinu ponavljanja. Drugi slabije osciluje, pa se njihovi frekvencijski prikazi razlikuju. Samo poređenje proseka ne bi registrovalo tu promenu.

## Primer
Vidikov postupak računa Furijeov prikaz početne i izmenjene fotografije. Direct Fourier Loss (DFL) sabira apsolutne vrednosti razlika njihovih kompleksnih koeficijenata. Napad traži veći DFL uz očuvan izgled kao zamenski cilj kada nema povratne informacije provere žiga.

## Kontraprimer
**Agencija Vidik.** Nalaz portala „žig otkriven“ nije spektralni gubitak. DFL se računa lokalno poređenjem dve slike, bez ključa portala.

## Napomene
- U UnMarker-u se takvo odstupanje povećava dok [[Perceptivno rastojanje|perceptivno rastojanje]] ograničava promenu izgleda.
- DFL(x, y) = Σ |F(x) − F(y)|, po frekvencijskim koeficijentima. To nije samo zbir razlika njihovih amplituda.
- Veće odstupanje nije potvrda uklanjanja žiga. Uspeh se proverava odvojeno.
- Za niže frekvencije UnMarker ne koristi samo DFL: kombinuje razlike lokalnih proseka, približavanje piksela lokalnim medijanama i [[Optimizabilni filter|optimizabilne filtere]].
