---
tip: pojam
aliases: [average pooling, mean pooling, prostorno usrednjavanje]
izvor: I. Goodfellow, Y. Bengio, A. Courville, Deep Learning, MIT Press, 2016, odeljak 9.3; A. Kassis, U. Hengartner, UnMarker, odeljak 5.2.4; https://www.deeplearningbook.org/contents/convnets.html
---
# Usrednjavanje po blokovima (average pooling)

## Definicija
Usrednjavanje po blokovima je postupak koji za svako izabrano lokalno područje niza ili slike računa aritmetičku sredinu njegovih vrednosti i tom sredinom predstavlja područje. Veličina područja i korak pomeranja određuju da li se područja preklapaju i koliko je prikaz sažet.

## Jednostavan primer
Sudija prva četiri bacanja, 2, 4, 4 i 6, predstavlja prosekom 4. Sledeća četiri predstavljena su drugim prosekom. Tako vidi promene između grupa, ali iz sažetka ne može obnoviti pojedinačna bacanja.

## Primer
Vidik poredi lokalne proseke fotografije pre i posle obrade. Četiri piksela 40, 44, 48 i 52 imaju prosek 46, a vrednosti 44, 48, 52 i 56 prosek 50. Razlika je 4. UnMarker-ov Mean Pool Loss (MPL) koristi prozore od 5×5 piksela i zbir apsolutnih razlika proseka.

## Kontraprimer
**Kocka.** Zameniti grupu najvećim brojem 6 je maksimum, a ne usrednjavanje.

## Napomene
- Usrednjavanje je operacija. MPL je funkcija gubitka koja poredi rezultate te operacije nad dve slike.
- UnMarker kombinuje MPL sa približavanjem piksela lokalnim medijanama. Sam MPL nije dovoljan opis napada na niže frekvencije.
- [[Agregacija dokaza]] kombinuje rezultate provere delova sadržaja, a ovde se sažimaju vrednosti piksela ili niza.
