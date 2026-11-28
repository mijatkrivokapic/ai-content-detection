---
tip: pojam
aliases: [spread-spectrum watermark, spread spectrum watermarking, žig proširenog spektra]
izvor: I. J. Cox, J. Kilian, F. T. Leighton, T. Shamoon, „Secure Spread Spectrum Watermarking for Multimedia“, IEEE Transactions on Image Processing, 6(12), 1997
---
# Žig raširenog spektra (spread-spectrum watermark)

## Definicija
Žig raširenog spektra je vrsta [[Vodeni žig|vodenog žiga]] kod kojeg se informacija o žigu raspoređuje na veliki broj komponenti signala, najčešće pomoću pseudoslučajnog obrasca, tako da su pojedinačne promene male i teško primetne, dok je njihovo zajedničko slaganje sa očekivanim obrascem statistički merljivo. [[Ključ žiga|Ključ]] određuje obrazac, na primer niz znakova plus i minus, po jedan za svaku komponentu, a ugradnja svaku komponentu pomera za malu vrednost u smeru njenog znaka. Provera sabira komponente pomnožene znakovima obrasca: bez žiga se pozitivni i negativni doprinosi poništavaju i zbir je blizu nule, a sa žigom se pojedinačno male promene sabiraju u veliko odstupanje.

## Jednostavan primer
Fotografija ima milion piksela. Ključ za svaki piksel određuje znak, a ugradnja svakom pikselu sa znakom plus povećava svetlinu za 1, a svakom sa znakom minus smanjuje za 1, od 256 nivoa. Provera pomnoži svetlinu svakog piksela njegovim znakom i sve sabere. Ako se svetline piksela oko obrasca ponašaju kao šum sa standardnom devijacijom 20, zbir bez žiga ima standardnu devijaciju 20 · √1 000 000 = 20 000, a žig mu dodaje 1 000 000. [[Z-skor]] je 1 000 000 / 20 000 = 50, iako je svaki pojedinačni piksel promenjen za neprimetnih 1 nivo.

## Primer
Zvučni zapis od 10 sekundi, sa 16 000 odbiraka u sekundi, ima 160 000 odbiraka. Žig svaki odbirak pomera za 0,01 standardne devijacije zvuka u smeru znaka koji mu dodeljuje ključ. Promena je hiljadama puta slabija od samog zvuka i ne čuje se. Provera sabira odbirke pomnožene znakovima: z-skor je 0,01 · √160 000 = 0,01 · 400 = 4. Zapis od 40 sekundi ima četiri puta više odbiraka, pa je z-skor 0,01 · √640 000 = 8.

## Kontraprimer
**Opšti slučaj.** Logo utisnut u ugao fotografije menja malo piksela, ali mnogo i vidljivo. Žig raširenog spektra radi obrnuto: menja mnogo komponenti, svaku malo.

**Opšti slučaj.** Žig koji ceo obrazac ugrađuje u prvih sto odbiraka zvučnog zapisa nije raširen: informacija je na malom broju komponenti, pa svaka mora da bude jako promenjena i odsecanje početka zapisa briše žig.

## Napomene
- Naziv potiče iz telekomunikacija, gde se signal namerno širi na širok opseg frekvencija da bi bio otporan na smetnje; u srpskoj telekomunikacionoj literaturi koristi se i termin „prošireni spektar“.
- Cox i dr. žig ugrađuju kao niz slučajnih brojeva iz normalne raspodele, u frekvencijske komponente slike koje su perceptivno najznačajnije, a proveravaju ga merom sličnosti sa očekivanim nizom.
- Male pojedinačne promene daju [[Neprimetnost žiga|neprimetnost]], a veliki broj komponenti [[Redundantnost žiga|redundantnost]]: žig ostaje merljiv i kada se deo komponenti izgubi.
- Provera se oslanja na poznat položaj svake komponente, pa je ovaj žig osetljiv na [[Desinhronizacija žiga|desinhronizaciju]].
- Zelena lista jezičkog modela iz beleške [[Vodeni žig]] radi na sličnom principu: mala pomeranja u mnogo tokena i provera zbirom.
- Pojedinačne promene su male i nalaze se u sitnim detaljima signala, pa ih [[Napad regeneracijom|napad regeneracijom]] ne prenosi u novi primerak.
