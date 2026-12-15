---
tip: pojam
aliases: [provenance metadata, Content Credentials, C2PA manifest, akreditivi sadržaja, metapodaci o poreklu]
izvor: NIST AI 100-4, Reducing Risks Posed by Synthetic Content, 2024, odeljak 3.1.2; C2PA Technical Specification 2.3, odeljci 2.3 i 2.4
---
# Metapodatak o poreklu (provenance metadata)

## Definicija
Metapodatak o poreklu je zapis o nastanku i izmenama primerka sadržaja, na primer kojim uređajem ili modelom je primerak napravljen, kada i ko ga je napravio i kojim alatom je menjan, koji se čuva uz primerak ili u spoljnom skladištu, a ne u samom sadržaju.

## Jednostavan primer
Zaglavlje zapisnika kaže: „bacano plavom kockom, 11. decembra, pred sudijom S“. Sudija ga digitalno potpisuje zajedno sa hešom zapisnika. Ako neko promeni ijedan broj u zapisniku ili u zaglavlju, potpis više ne odgovara. Ko otcepi zaglavlje, dobija zapisnik iz kog se više ne vidi da je bacano nameštenom kockom.

## Primer
Službeni telefoni dopisnika svaku fotografiju potpisuju metapodatkom po standardu C2PA, sa podacima o uređaju i vremenu snimanja, pa redakcija proverom potpisa vidi da fotografija nije menjana posle snimanja. Javni četbot svojim fotografijama dodaje metapodatak „napravljeno modelom za slike“. Nalog „meštanin“ je svoju fotografiju snimio ekranom, pa metapodatka nema. Odsustvo metapodatka zato ne govori ništa o poreklu fotografije.

## Kontraprimer
**Kocka.** Žig Turnirskog programa nije metapodatak o poreklu: nalazi se u samim brojevima zapisnika, pa se ne može otcepiti kao zaglavlje.

**Agencija Vidik.** [[Naučeni žig]] u fotografiji naloga „meštanin“ nije metapodatak o poreklu: nalazi se u pikselima, pa je ostao i posle snimanja ekrana.

## Napomene
- Potpis dokazuje samo ko tvrdi da je zapis tačan, ali ne i da je tačan. NIST navodi primer fotografije koju je potpisao fotoaparat, a koju je pre toga izmenila veštačka inteligencija u samom fotoaparatu.
- Potpis otkriva izmenu, ali ne sprečava brisanje: metapodatak se gubi već pri snimanju ekrana ili ponovnom čuvanju fajla, a uz običan tekst praktično i ne putuje.
- C2PA razlikuje čvrstu vezu, kriptografski heš koji puca pri svakoj izmeni piksela, i meku vezu: identifikator ugrađen u [[Vodeni žig|vodeni žig]] ili otisak sadržaja, po kome se zapis pronalazi u skladištu i posle brisanja iz fajla (Durable Content Credential). Otisak sadržaja u C2PA nije [[Trag generatora|trag generatora]].
- Evropski kodeks prakse za transparentnost generisanog sadržaja (2026, mera 1.1) traži digitalno potpisan metapodatak kad format fajla to dozvoljava i, uz njega, neprimetan žig; za običan tekst dovoljan je žig.
