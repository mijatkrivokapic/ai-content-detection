---
tip: pojam
aliases: [decision head, classification head, klasifikaciona glava, glava]
izvor: I. Goodfellow, Y. Bengio, A. Courville, Deep Learning, MIT Press, 2016, odeljak 6.2.2; H. Roitman, „The Hitchhiker's Guide to System 1 Models“, arXiv:2610.33775, 2026, poglavlje 6
---
# Glava za odluku (decision head)

## Definicija
Glava za odluku je mali sloj na kraju modela koji [[Vektor obeležja|vektor obeležja]] pretvara u [[Logit|logite]] za K mogućih odluka, koje [[Softmax|softmax]] zatim pretvara u verovatnoće, ili u jednu ocenu. Za dve klase dovoljan je jedan logit i sigmoida.

## Jednostavan primer
Iz vektora (broj jedinica, …, broj šestica) glava računa dva logita, za „poštena“ i „nameštena“, a softmax ih pretvara u 0,9 i 0,1.

## Primer
Linearni klasifikator detektora fotografija B agencije Vidik, [[Linearna sonda|linearna sonda]] nad CLIP-om, jeste glava za odluku: 768 težina i jedan pomeraj daju jedan logit, a sigmoida ocenu od 0 do 1.

## Kontraprimer
**Opšti slučaj.** Izlazni sloj [[Veliki jezički model|velikog jezičkog modela]] radi istu operaciju, ali nad oko 100 000 tokena. Njegov izlaz je sledeći token, a ne odluka, pa da bi se dobila odluka mora da se piše tekst.

## Napomene
- Glava određuje oblik izlaza: izbor jedne od K mogućnosti, ocenu ili da/ne.
- Ista mreža postaje [[System 1 model|System 1 model]] kada joj se na vrh stavi glava sa malo, unapred zadatih ishoda.
- Verovatnoće koje glava daje ne moraju biti tačne u smislu [[Kalibracija|kalibracije]].
