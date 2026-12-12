---
tip: pojam
aliases: [knowledge distillation, distillation, destilacija, učitelj i učenik, teacher-student]
izvor: G. Hinton, O. Vinyals, J. Dean, „Distilling the Knowledge in a Neural Network“, arXiv:1503.02531, 2015; V. Sanh, L. Debut, J. Chaumond, T. Wolf, „DistilBERT, a distilled version of BERT“, arXiv:1910.01108, 2019
---
# Destilacija znanja (knowledge distillation)

## Definicija
Destilacija znanja je treniranje manjeg, bržeg modela (učenika) da oponaša izlaze većeg ili sporijeg modela (učitelja), najčešće njegove verovatnoće, odnosno meke oznake, umesto oznaka koje daje čovek ili uz njih.

## Jednostavan primer
Iskusan igrač za svaki zapisnik kaže „nameštena: 0,7“. Početnik uči da daje iste brojeve, a ne samo da/ne. Meka oznaka nosi više informacija od tvrde.

## Primer
Detektor DIRE je za jednu fotografiju spor. Agencija Vidik može da ga jednom pusti preko trening skupa, pa da na njegovim ocenama trenira brzi detektor koji posle radi na prijemnom portalu. Primer je ilustrativan.

## Kontraprimer
**Agencija Vidik.** [[Fino podešavanje]] detektora fotografija A nije destilacija, jer su mu oznake dali ljudi (arhiva je označena kao negenerisana), a ne drugi model.

## Napomene
- Skupo zaključivanje se plati jednom, pri treniranju, a ne pri svakoj odluci.
- Destilacija i fino podešavanje se ne isključuju: učenik može biti [[Prednaučeni model|prednaučeni model]] koji se fino podešava na oznakama učitelja. Razlika je u tome ko daje oznake.
- Destilacija je jedan od glavnih načina da se dobije [[System 1 model]], npr. [[Enkoderski model|enkoderski model]] kao učenik velikog jezičkog modela.
