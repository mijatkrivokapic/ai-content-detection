# Runda 5, prezentacija 2: kome verovati kad potpis nije dovoljan

**Prezenter:** Andrija Slović. **Obim:** 10 novih pojmova, 19 slajdova. **Plan izlaganja:** oko 14 min 55 s, bez prelaza i pitanja.

Prezentacija gleda u budućnost. Polazi od [[Detektor|detektora]]: što model bolje oponaša ljude, to je detekcija teža, pa se traži i potpis. Zatim nastavlja rundu 4: beleška [[Metapodatak o poreklu]] navodi da potpis dokazuje samo ko tvrdi da je zapis tačan. Ovde se pokazuje gde poverenje u potpis puca, šta će to značiti za građanina i kako ćemo proveravati kada ni detektor ni potpis sami ne budu dovoljni.

## Materijali

- [Prezentacija (PDF)](runda-5-prezentacija-2.pdf)
- [Vodič za izlaganje](vodic_za_izlaganje.md)
- [Izvori i granice rezultata](izvori.md)

## Pojmovi

| # | Pojam | Slajd | Uloga |
|---|---|---|---|
| 1 | [[Sidro poverenja]] | 5 | Kome verujemo unapred |
| 2 | [[Lanac poverenja]] | 6 | Ko za koga jemči |
| 3 | [[Opoziv sertifikata]] | 7 | Kada jemstvo prestaje |
| 4 | [[Analogna rupa]] | 8 | Gde ni ispravan potpis ne pomaže |
| 5 | [[Kloniranje glasa]] | 10 | Lažno zvuči kao pravo |
| 6 | [[Dividenda lažova]] | 11 | Pravo se proglašava lažnim |
| 7 | [[Provera drugim kanalom]] | 12 | Potvrda identiteta |
| 8 | [[Lateralno čitanje]] | 13 | Potvrda tvrdnje |
| 9 | [[Nulto poverenje]] | 15 | Princip za sistem agencije |
| 10 | [[Potvrda da je korisnik čovek]] | 16 | Predlog za budućnost |

Kontraprimeri su u beleškama pojmova.

## Šta važi danas, a šta je pretpostavka

Isto stoji i na dnu slajdova. „Danas“ je stanje krajem 2026. Izvori su u datoteci [izvori.md](izvori.md), osim za slajdove 14 i 15 i za tragove ekrana na slajdu 8, gde je to opšte zapažanje. „U budućnosti“ su pretpostavke prezentera.

| Slajd | Tema | Danas | U budućnosti (pretpostavka) |
|---|---|---|---|
| 2 | Fotoaparat potpisao sliku koju nije snimio | Potpis stavlja tek nekoliko telefona i aparata, pa je većina slika bez njega. | Potpisivaće skoro svaki telefon. Isti propust tada neće pogoditi jedan aparat, nego milione ljudi. |
| 4 | Zašto detektor neće biti dovoljan | Tragovi još postoje, pa detektor često pomaže, naročito uz više slika iz istog modela ili vodeni žig. | Tragova će biti sve manje, a redakcija često ima samo jednu sliku bez žiga. Zato će gledati i potpis. |
| 5 | Sidro poverenja | Listu uglavnom koriste posebni programi za proveru slika, pa se građanina jedva tiče. | Listu će imati svaki telefon i umesto nas odlučivati kome se veruje. Zato će biti važno ko je sastavlja. |
| 6 | Lanac poverenja | Pregledač ovako već proverava sajtove. Za sliku to uglavnom moraš sam, u posebnom programu. | Telefon će to raditi sam i uz sliku staviti oznaku „provereno“. Mnogi će pogrešno misliti da je i istinita. |
| 7 | Opoziv sertifikata | Standard C2PA ne zahteva proveru opoziva, pa neki alati prihvataju i opozvan sertifikat. | Svaki telefon imaće ključ, pa će i ukradenih biti više. Opoziv će morati da stigne za nekoliko minuta. |
| 8 | Analogna rupa | Ponovno snimanje već slabi detektore (16 od 17 u testu iz 2025), ali često ostanu tragovi ekrana. | Ni ti tragovi neće ostati. „Slikano pravim telefonom“ više neće značiti da se to zaista desilo. |
| 10 | Kloniranje glasa | Prevare kloniranim glasom već postoje, a 2026. otkriven je i alat koji ceo poziv može da vodi bez čoveka. | Program će sam zvati hiljade ljudi, svakoga glasom koji poznaje. Glas više neće biti dokaz o tome ko zove. |
| 11 | Dividenda lažova | Video se još smatra dokazom, pa izgovor „to je AI“ uz video teže prolazi nego uz tekst. | Kad svi budu znali koliko se lako pravi video, ni pravi snimak neće biti dokaz ako ga niko ne potvrdi. |
| 12 | Provera drugim kanalom | Obično je dovoljno da prekineš vezu i pozoveš broj koji već imaš. Javiće se prava osoba. | Na poziv će možda odgovoriti AI asistent, glasom te osobe. Biće potreban susret ili dogovorena šifra. |
| 13 | Lateralno čitanje | Drugi izvori još pomažu, iako je popisano preko 3000 portala koje velikim delom piše AI. | Za svaku laž odmah će moći da nastane sto portala koji je „potvrđuju“. Proveravaćemo i ko stoji iza njih. |
| 14 | „Promenio sam račun, kiriju uplati na novi“ | Prevaru još može da oda nepoznat broj, loš srpski ili neprirodan glas. | Prevaru neće odati ništa od toga. Ovih pet koraka i tada važi, jer ne traže da prepoznaš AI. |
| 15 | Nulto poverenje | Princip se koristi u računarskim mrežama, a poznatima kod kuće i na poslu još verujemo na reč. | Važiće za svaku sliku, poruku i poziv. Većinu provera radiće program, a čovek one najvažnije. |
| 16 | Potvrda da je korisnik čovek | Prvi sistemi postoje, na primer World ID, koji skenira oko, ali ih većina sajtova ne traži. | Bez potvrde možda nećeš moći da otvoriš nalog ni da ostaviš komentar. Ko je ne dobije, ostaje napolju. |

## Izrazi koji nisu zasebni pojmovi

Slajdovi mogu da se čitaju i bez govora. Izrazi koji nisu novi pojmovi objašnjeni su ovde:

| Izraz | Gde je objašnjen |
|---|---|
| Digitalni potpis, heš, javni i privatni ključ, sertifikat | Pretpostavljeni pojmovi u `_meta/odluke.md`; sertifikat ukratko i na slajdovima 2 i 5 |
| Metapodatak o poreklu, standard C2PA | [[Metapodatak o poreklu]]; ukratko na slajdu 2 |
| Višestruka ekspozicija | Slajd 2 |
| Nalog „očevidac“ | [[Novinska agencija Vidik]] |
| Skoro poštena kocka, Savez sudija | [[Kocka]]; ukratko na slajdovima 4 i 5 |
| Lista poverenja C2PA | Slajd 5 |
| AI asistent koji odgovara na pozive | Slajd 12; [[Provera drugim kanalom]] |
| Vertikalno čitanje | Slajd 13 |
| World ID | Slajd 16; [[Potvrda da je korisnik čovek]] |
