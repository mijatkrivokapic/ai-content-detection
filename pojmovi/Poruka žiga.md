---
tip: pojam
aliases: [watermark payload, payload, watermark message, nosivost žiga, watermark capacity, multi-bit watermark]
izvor: S. Gowal i dr., „SynthID-Image: Image watermarking at internet scale“, arXiv:2510.09263, 2025, odeljci 2.1 i 5; NIST AI 100-4, Reducing Risks Posed by Synthetic Content, 2024, odeljak 3.1.1
---
# Poruka žiga (watermark payload)

## Definicija
Poruka žiga je informacija koju [[Vodeni žig|vodeni žig]] nosi pored same informacije da je prisutan, zapisana kao niz bitova, na primer identifikator modela ili verzije koji je sadržaj napravio. Najveći broj bitova koji žig može pouzdano da prenese je nosivost žiga; žig bez poruke je nulti žig (zero-bit watermark).

## Jednostavan primer
Turnirski program postoji u četiri verzije, označene brojevima od 0 do 3, i svaka ima svoju tablicu ključa. Zapisnik zato nosi poruku od 2 bita: broj verzije. Onaj ko proverava zapisnik od 100 bacanja pokuša sve četiri tablice, a tablica pri kojoj [[Z-skor|z-skor]] pređe 4 otkriva verziju. Svaka tablica je, međutim, nova prilika za lažnu uzbunu: zapisnik poštene kocke pređe prag za jednu tablicu sa verovatnoćom 1,6 · 10⁻⁵, a za bar jednu od četiri sa 6,4 · 10⁻⁵ (videti [[Agregacija dokaza|agregaciju dokaza]]).

## Primer
Žig koji javni četbot ugrađuje u fotografije nosi poruku od 32 bita: identifikator modela za slike i njegove verzije. Kada proizvođač proverava fotografiju drveća palog na automobile, koju je poslao nalog „meštanin“, prvo utvrđuje da je žig prisutan, a zatim čita poruku i saznaje koja verzija modela ju je napravila. Agencija Vidik od portala za proveru porekla dobija samo nalaz.

## Kontraprimer
**Kocka.** Žig jedne verzije Turnirskog programa, koji provera samo potvrđuje ili ne potvrđuje, nema poruku: to je nulti žig.

**Agencija Vidik.** Žig jezičkog modela naloga „očevidac“ otkriva samo da je opis događaja generisan tim modelom. Ne nosi ni verziju ni korisnika, pa je nulti žig.

## Napomene
- Gowal i dr. mere poruku tačnošću bita, udelom tačno pročitanih bitova, i tačnošću koda, udelom primeraka čija je cela poruka pročitana tačno. Ako se bitovi greše nezavisno, tačnost bita 0,99 za poruku od 32 bita daje tačnost koda od samo oko 0,72.
- U SynthID-Image provera prisustva i čitanje poruke rade se odvojeno, pa broj mogućih poruka ne podiže [[Stopa lažno pozitivnih nalaza|stopu lažno pozitivnih nalaza]] provere prisustva, kao u jednostavnom primeru.
- Duža poruka traži jači signal, pa se nosivost plaća [[Neprimetnost žiga|neprimetnošću]] ili [[Robusnost detekcije|robusnošću]].
- Poruka može biti identifikator kojim se [[Metapodatak o poreklu|metapodatak o poreklu]] pronalazi u spoljnom skladištu i kada je izbrisan iz fajla.
