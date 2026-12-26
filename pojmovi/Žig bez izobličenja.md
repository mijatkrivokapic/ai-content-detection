---
tip: pojam
aliases: [non-distortionary watermark, distortion-free watermark, unbiased watermark, nedistorzioni žig]
izvor: S. Dathathri i dr., „Scalable watermarking for identifying large language model outputs“, Nature 634, 818–823, 2024, odeljak „Preserving the quality of generative text“ i Supplementary Information, odeljak G
---
# Žig bez izobličenja (non-distortionary watermark)

## Definicija
Žig bez izobličenja je [[Vodeni žig|vodeni žig]] ugrađen pri [[Uzorkovanje|uzorkovanju]] tako da je verovatnoća da se sa žigom dobije bilo koji dati primerak, u proseku po nasumično izabranom [[Ključ žiga|ključu žiga]], jednaka verovatnoći tog primerka u [[Raspodela modela|raspodeli modela]].

## Jednostavan primer
Turnirski program baca virtuelnu nameštenu kocku, na kojoj šestica pada sa verovatnoćom 1/2. Ako po tablici ključa posle petice g-vrednost 1 imaju 1, 2 i 6, šestica posle petice pada sa verovatnoćom 0,65; ako je imaju 1, 2 i 3, sa 0,35. Tri broja sa g-vrednošću 1 biraju se na 20 načina, a prosek verovatnoće šestice po svih 20 ključeva je tačno 1/2, kao bez žiga.

## Primer
Posle „Drvo je palo na“ jezički model javnog četbota daje „automobil“ 0,5, „put“ 0,3 i „kuću“ 0,2. Sa jednim slojem turnira i ključem A, po kome „automobil“ i „kuću“ imaju g-vrednost 1, a „put“ 0, četbot piše „automobil“ sa verovatnoćom 0,65, „put“ sa 0,09 i „kuću“ sa 0,26. Sa ključem B, po kome samo „put“ ima g-vrednost 1, verovatnoće su 0,35, 0,51 i 0,14. Svih osam rasporeda g-vrednosti jednako je verovatno, a prosek po njima vraća 0,5, 0,3 i 0,2. Četbot primenjuje [[Preskakanje ponovljenog konteksta|preskakanje ponovljenog konteksta]], pa isto važi za ceo izveštaj, a ne samo za jednu reč.

## Kontraprimer
**Kocka.** Turnirski program koji ne preskače ponovljeni prethodni broj nije žig bez izobličenja za ceo zapisnik, iako je svako bacanje pojedinačno bez izobličenja. Dva bacanja virtuelne poštene kocke posle istog prethodnog broja imaju iste g-vrednosti, pa su jednaka u 0,208 slučajeva, a bez žiga u 1/6, odnosno 0,167.

**Agencija Vidik.** Jezički model naloga „očevidac“ povećava logite svih zelenih tokena za istu vrednost. Takav žig menja raspodelu i u proseku po ključevima, pa nije žig bez izobličenja.

## Napomene
- Osobina važi u proseku po ključevima. Proizvođač koristi jedan ključ, i za njega raspodela odstupa od raspodele modela („automobil“ 0,65 umesto 0,5); ko ne zna ključ, iz jednog primerka ne može da primeti razliku.
- Izvor razlikuje nivoe jednog tokena, jednog primerka i više primeraka; ova beleška koristi nivo jednog primerka. SynthID-Text na tom nivou proveren je na oko 20 miliona odgovora Geminija: udeo pozitivnih ocena korisnika sa žigom i bez njega razlikovao se za 0,01%.
- Razlika u odnosu na [[Neprimetnost žiga|neprimetnost žiga]]: neprimetnost se meri prema čoveku, a ovo svojstvo je statistička jednakost raspodela. Žig ugrađen u gotov izlaz, kao [[Naučeni žig|naučeni žig]], menja svaki primerak, pa ne može biti žig bez izobličenja.
