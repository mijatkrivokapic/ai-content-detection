---
tip: pojam
aliases: [single-pass inference, single forward pass, non-autoregressive inference, neautoregresivno zaključivanje, jedan prolaz]
izvor: J. Gu, J. Bradbury, C. Xiong, V. O. K. Li, R. Socher, „Non-Autoregressive Neural Machine Translation“, ICLR 2018; H. Roitman, „The Hitchhiker's Guide to System 1 Models“, arXiv:2610.33775, 2026, odeljak 2.2
---
# Jednoprolazno zaključivanje (single-pass inference)

## Definicija
Jednoprolazno zaključivanje je izvršavanje modela u kome se ceo izlaz računa jednim prolazom kroz mrežu, pa vreme izvršavanja ne zavisi od dužine izlaza. Kod generisanja zasnovanog na [[Autoregresivna faktorizacija|autoregresivnoj faktorizaciji]] za svaki novi [[Token|token]] potreban je novi prolaz.

## Jednostavan primer
Oceniti gotov zapisnik od 60 bacanja može se odjednom: sva bacanja se prebroje u jednom koraku. Generisati zapisnik iz modela kocke traje 60 koraka, po jedan za svako bacanje.

## Primer
Detektor za tekst agencije Vidik računa [[Perpleksnost|perpleksnost]] opisa događaja jednim prolazom jezičkog modela, jer su svi tokeni opisa već poznati. Isti model, kada piše taj opis od 300 tokena, prolazi kroz mrežu 300 puta.

## Kontraprimer
**Opšti slučaj.** KV keš i spekulativno dekodiranje ubrzavaju [[Veliki jezički model|veliki jezički model]], ali ga ne čine jednoprolaznim: broj koraka i dalje raste sa dužinom izlaza.

## Napomene
- [[System 1 model]] je brz zato što odgovor ne piše, nego ga izračuna odjednom.
- Isti model može da radi i jednoprolazno i autoregresivno: jednoprolazno kada ocenjuje gotov niz, autoregresivno kada ga piše.
