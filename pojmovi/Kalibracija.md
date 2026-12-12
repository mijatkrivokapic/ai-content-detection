---
tip: pojam
aliases: [calibration, kalibrisanost, kalibrisan model]
izvor: C. Guo, G. Pleiss, Y. Sun, K. Q. Weinberger, „On Calibration of Modern Neural Networks“, ICML 2017; S. Kadavath i dr., „Language Models (Mostly) Know What They Know“, arXiv:2207.05221, 2022
---
# Kalibracija (calibration)

## Definicija
Kalibracija je svojstvo modela da njegove verovatnoće odgovaraju učestalostima: među primercima kojima model daje verovatnoću p, događaj se ostvaruje u približno p slučajeva.

## Jednostavan primer
Model za 100 zapisnika kaže „nameštena: 0,8“. Ako je kalibrisan, oko 80 od tih zapisnika zaista potiče od nameštene kocke.

## Primer
Od 100 fotografija kojima detektor fotografija agencije Vidik daje ocenu 0,9, oko 90 treba da je generisano. Mutne noćne fotografije građana dobijale su previsoke ocene, što je znak loše kalibracije za takve fotografije, pa je redakcija [[Prag odluke|prag odluke]] pomerala napamet.

## Kontraprimer
**Opšti slučaj.** Tačnost nije kalibracija. Model koji uvek kaže 0,99, a tačan je u 95 % slučajeva, dobro pogađa, ali preteruje u sigurnosti. Ni rečenica „siguran sam 90 %“ koju napiše [[Veliki jezički model|veliki jezički model]] nije kalibrisana verovatnoća.

## Napomene
- Meri se očekivanom greškom kalibracije (expected calibration error, ECE) i dijagramom pouzdanosti (reliability diagram): primerci se grupišu po oceni, a za svaku grupu se poredi prosečna ocena sa stvarnim udelom. Razlika do dijagonale je greška kalibracije.
- Popravka: temperature scaling, odnosno deljenje [[Logit|logita]] brojem T pre [[Softmax|softmax-a]], isto kao kod [[Temperatura|temperature]], pri čemu se T bira na malom označenom skupu.
- Ocena vredi za odluku samo ako „0,9“ zaista znači 9 od 10. Zato je kalibracija uslov za [[Kaskada|kaskadu]].
- Na [[Neviđeni generator|neviđenom generatoru]] kalibracija može da se izgubi, pa se meri ponovo na novim podacima.
