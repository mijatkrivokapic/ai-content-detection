---
tip: pojam
aliases: [tournament sampling, turnirski žig]
izvor: S. Dathathri i dr., „Scalable watermarking for identifying large language model outputs“, Nature 634, 818–823, 2024, slika 2 i odeljak Methods (Algorithm 2)
---
# Turnirsko uzorkovanje (tournament sampling)

## Definicija
Turnirsko uzorkovanje je način izbora sledećeg [[Token|tokena]] kojim se pri [[Uzorkovanje|uzorkovanju]] ugrađuje [[Vodeni žig|vodeni žig]]: iz raspodele modela za tekući [[Kontekst|kontekst]] uzorkuje se 2^m kandidata, koji se kroz m slojeva takmiče u parovima. U svakom sloju iz para prolazi kandidat sa većom [[G-vrednost|g-vrednošću]] tog sloja, a pri jednakim se bira nasumično; pobednik poslednjeg sloja je izabrani token.

## Jednostavan primer
Turnirski program ima jedan sloj. Posle petice baci virtuelnu poštenu kocku dva puta i dobije 2 i 4. Po tablici ključa posle petice g-vrednost 1 imaju 1, 4 i 6, pa program zapisuje 4; da je dobio 3 i 5, koji oba imaju 0, zapisao bi jedan od njih nasumično. Zato posle petice 1, 4 i 6 padaju sa verovatnoćom 1/4, a 2, 3 i 5 sa 1/12, pa u zapisniku Turnirskog programa oko 3/4 bacanja ima g-vrednost 1, a kod poštene kocke polovina.

## Primer
Posle reči „Drvo je palo na“ jezički model javnog četbota daje „automobil“ 0,5, „put“ 0,3 i „kuću“ 0,2. U turniru sa dva sloja uzorkuju se četiri kandidata: automobil, put, kuću, automobil. U prvom sloju „put“ (g1 = 1) pobeđuje „automobil“ (g1 = 0), a „kuću“ (g1 = 1) drugi „automobil“. U drugom sloju „kuću“ (g2 = 1) pobeđuje „put“ (g2 = 0), pa četbot piše „Drvo je palo na kuću“, iako je „automobil“ najverovatniji.

## Kontraprimer
**Kocka.** Program sa žigom, koji posle trojke češće bira peticu, nije turnirsko uzorkovanje: direktno menja verovatnoću petice, bez kandidata i takmičenja.

**Agencija Vidik.** Jezički model naloga „očevidac“ dodaje istu vrednost [[Logit|logitima]] tokena sa zelene liste. I to je ugradnja žiga pri uzorkovanju, ali bez kandidata i takmičenja, pa nije turnirsko uzorkovanje.

## Napomene
- Za jedan sloj ishod turnira računa se direktno: verovatnoća tokena x postaje p(x) · (1 + g(x) − ḡ), gde je ḡ prosečna g-vrednost po raspodeli modela. SynthID-Text ima 30 slojeva i formulu primenjuje sloj po sloj umesto da uzorkuje 2^30 kandidata, pa je generisanje sporije za samo 0,57%.
- Kada model nema izbora, svi kandidati su isti token i žig se ne ugrađuje; jačina žiga zato zavisi od [[Entropija sadržaja|entropije sadržaja]].
- Sa dva kandidata po meču turnirsko uzorkovanje u proseku po ključevima ne menja raspodelu jednog tokena. Uz [[Preskakanje ponovljenog konteksta|preskakanje ponovljenog konteksta]] postaje [[Žig bez izobličenja|žig bez izobličenja]]. Sa više kandidata po meču žig je jači, ali menja raspodelu.
