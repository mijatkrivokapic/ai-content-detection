---
tip: pojam
aliases: [optimizable filter, optimisable filter, podesivi filter]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljci 5.2.2 i 5.2.3; https://arxiv.org/abs/2405.08363
---
# Optimizabilni filter (optimizable filter)

## Definicija
Optimizabilni filter je postupak obrade slike koji novu vrednost piksela računa kao ponderisani prosek njegovog susedstva, pri čemu se težine biraju optimizacijom zadate funkcije gubitka. U UnMarker-u svaka lokacija može imati sopstvene težine, koje se podešavaju za konkretnu ulaznu sliku.

## Jednostavan primer
Susedni pikseli fotografije kocke imaju vrednosti 50, 60 i 200. Za ilustrativne težine 0,6, 0,3 i 0,1 izlaz je 68, umesto običnog proseka oko 103,3. Optimizabilni filter bira težine prema cilju obrade, umesto da isti gotov prosek primeni svuda.

## Primer
U Vidikovom ispitivanju filter drugačije obrađuje jednoličan put, a drugačije granicu stabla i automobila. Bira težine tako da se susedni pikseli menjaju usklađeno, uz ograničeno [[Perceptivno rastojanje|perceptivno rastojanje]]. Promene mogu zahvatiti sporije prostorne promene slike.

## Kontraprimer
**Agencija Vidik.** Gotovo Gausovo zamućenje sa jednom unapred izabranom jačinom nije optimizabilni filter u ovom postupku: težine se ne traže posebno za dati primerak i cilj napada.

## Napomene
- Težine su nenegativne i zbir im je 1, što UnMarker postiže [[Softmax|softmax-om]].
- Podešavanje za jednu sliku nije treniranje ciljnog detektora. Proveravani detektor ostaje nepoznat napadaču.
- Postupak spaja više filtera, [[Filtriranje uz očuvanje ivica|očuvanje ivica]] i direktnu [[Adverzarijalna perturbacija|perturbaciju]] ulaza.
