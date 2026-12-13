---
tip: pojam
aliases: [repeated context masking, context masking, maskiranje ponovljenog konteksta]
izvor: S. Dathathri i dr., „Scalable watermarking for identifying large language model outputs“, Nature 634, 818–823, 2024, odeljak Methods, „Repeated context masking“ (Algorithm 3); Supplementary Information, odeljci A.1 i G.2
---
# Preskakanje ponovljenog konteksta (repeated context masking)

## Definicija
Preskakanje ponovljenog konteksta je pravilo ugradnje [[Vodeni žig|vodenog žiga]] pri [[Uzorkovanje|uzorkovanju]] po kome se [[Token|token]] bira iz [[Raspodela modela|raspodele modela]], bez žiga, kada se poslednjih nekoliko tokena [[Kontekst|konteksta]], od kojih uz [[Ključ žiga|ključ žiga]] zavise [[G-vrednost|g-vrednosti]], već pojavilo u istom primerku. Pri proveri se takav token izostavlja iz [[Funkcija ocene žiga|ocene]].

## Jednostavan primer
Turnirski program sa preskakanjem bira turnirom samo kada se prethodni broj prvi put javlja kao prethodni. U zapisniku 3, 5, 2, 5, 6 drugo, treće i četvrto bacanje idu turnirom, a peto, posle druge petice, bez turnira; onaj ko proverava ocenjuje samo ta tri bacanja. Pošto prethodni broj ima šest vrednosti, žig u bilo kom zapisniku nosi najviše šest bacanja. Čak i kada svih šest ima g-vrednost 1, [[P-vrednost|p-vrednost]] je 1/64, oko 0,016, pa se žig ne može pouzdano otkriti.

## Primer
Izveštaj naloga „meštanin“ dvaput sadrži reči „Drvo je palo na“. Prvi put javni četbot sledeći token bira turnirom i piše „kuću“. Drugi put je kontekst ponovljen, pa četbot token bira iz raspodele modela, bez turnira, i piše „automobil“. Portal za proveru porekla izostavlja taj token, još pet tokena posle ponovljenog konteksta i prva četiri tokena izveštaja, pa od 200 tokena ocenjuje 190.

## Kontraprimer
**Kocka.** Turnirski program koji posle šestice uvek baca bez turnira ne primenjuje preskakanje ponovljenog konteksta: bez turnira baca zbog toga koji je prethodni broj, a ne zato što se taj broj već pojavio.

**Agencija Vidik.** Kada portal za proveru porekla izostavlja prva četiri tokena izveštaja, to nije preskakanje ponovljenog konteksta: ti tokeni nemaju pun kontekst, a ne ponovljen.

## Napomene
- Bez preskakanja isti kontekst daje iste g-vrednosti, pa žig iznova gura iste tokene: izvor navodi da tekst tada može da upadne u ponavljanje. Pri proveri bi se iste g-vrednosti brojale kao nezavisni dokazi, pa binomna p-vrednost ne bi važila.
- Uz [[Turnirsko uzorkovanje|turnirsko uzorkovanje]] sa dva kandidata po meču preskakanje daje [[Žig bez izobličenja|žig bez izobličenja]] na nivou celog primerka (Supplementary Information, odeljak G.2).
- Preskočeni tokeni ne nose žig, pa kratak kontekst, koji se često ponavlja, slabi žig, kao u jednostavnom primeru. Izvor dozvoljava i pamćenje konteksta iz poslednjih K primeraka: veće K čuva raznovrsnost više odgovora, ali češće preskače. SynthID-Text koristi K = 1.
