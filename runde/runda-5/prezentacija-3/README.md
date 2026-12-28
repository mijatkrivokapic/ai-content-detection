# Runda 5, prezentacija 3: koje bih programe koristio na poslu i zašto

**Prezenter:** Pavle Tasić, R2 47/2026. **Obim:** 10 novih pojmova, 22 slajda (20 sadržajnih, uz naslov i literaturu). **Plan izlaganja:** 18 minuta i 35 sekundi, sa prostorom za prelaze i pitanja do 20 minuta.

Za svaku od deset oblasti prezentacija odgovara na tri pitanja: koji program biramo, zašto je bolji od konkurencije i čime može besplatno da se zameni. Ako je najbolji program besplatan, zamenu ne tražimo. Ako jedan program ne pokriva sve što treba, biramo dva koja se dopunjuju.

## Materijali

- [Prezentacija za PowerPoint](runda-5-prezentacija-3.pptx), sa izmenjivim grafikonima i tabelama, govornim beleškama i izvorima na svakom slajdu.
- [PDF prezentacije](runda-5-prezentacija-3.pdf).
- [Vodič za izlaganje](vodic_za_izlaganje.md): predlog govora sa vremenima i kratki odgovori na moguća pitanja.
- [Izvori i granice rezultata](izvori.md).
- [Probe](kod/): pet malih proba besplatnih alata, sa rezultatima u [rezultati.json](kod/rezultati.json).

## Polazište

Polazi od [runde 3, prezentacije 1](../../runda-3/prezentacija-1/runda-3-prezentacija-1.pdf) Marka Joknića, koja za osam reprezentacija medija objašnjava trag, žig i napad. Definicije iz nje se ne ponavljaju. Ovde se za svaku reprezentaciju bira stvaran program, a dodate su i dve provere kojih tamo nema: poreklo i ranija objava.

## Izbor po oblastima

| Oblast | Naš izbor | Šta radi | Cena | Zašto je bolji od drugih | Besplatna zamena i šta joj fali |
|---|---|---|---|---|---|
| Niz tokena, tekst | Pangram 4.1, a za srpski Copyleaks | detektor, daje procenu | 20 $ mesečno; Copyleaks 17 $ mesečno | 98% na zajedničkom testu, a sledeći GPTZero 91%; otkrio 65% generisanih naučnih radova, a GPTZero i Copyleaks nijedan | GPTZero: ne optužuje ljude, ali propušta oko polovinu prepravljenog teksta |
| Niz tokena, programski kod | Git AI | čita dokaz (zapis) | besplatno | zapis umesto procene; prati 14 AI agenata, a plaćeni Cursor Blame samo svoj program | nije potrebna; za tuđi kod bez zapisa ostaje samo procena, na primer Pangram |
| Mreža piksela, slika | Reality Defender | detektor, daje procenu | 399 $ mesečno, uz godišnju uplatu; 50 slika mesečno besplatno | dobar na dva nezavisna testa: upola manje lažnih uzbuna od sledećeg i 84% otkrivenih teških slika, naspram 30% kod alata Hive | Hive Detect i AI or Not zajedno: Hive retko optuži, ali propušta; AI or Not uhvati i jako izmenjene slike, ali se uzbuni i na obično doterivanje |
| Isečak slike | Amped Authenticate | traži tragove, procenu donosi stručnjak | na upit | više od 40 filtera, pa se jedan nalaz proverava drugim; radi svih sedam upoređenih provera; običan detektor tu padne na oko 55% tačnosti | InVID-WeVerify i TruFor: četiri od sedam provera, bez senki i perspektive, fotoaparata i izveštaja za sud |
| Frekvencijski domen, žig | SynthID Detector | čita dokaz (žig) | besplatno | čita žig koji ugrađuju Google, OpenAI, NVIDIA, Kakao, Apple i HeyGen, a njega ne čitaju ni plaćeni Digimarc i IMATAG; proverava i potpis C2PA | nije potrebna |
| Spektrogram, glas | Resemble Detect | detektor, daje procenu | oko 2 $ po minutu zvuka | 24 greške na 4.524 snimka, dobar na još dva testa, proizvođač ga obnavlja | Hiya kroz InVID-WeVerify: 99,1%, ali se čeka odobrenje naloga; redakcije mogu da traže i Resemble Press Access, 90 provera mesečno besplatno |
| Niz kadrova, video | Sightengine | detektor, daje procenu | od 29 $ mesečno | AUC 0,978 na 40.000 snimaka, a sledeći Resemble 0,941 | Hive i SynthID Detector: Hive je u drugom testu lažno optužio 66% stvarnih snimaka |
| Oblak tačaka i mreža poligona (mesh) | CloudCompare i trimesh | samo mere | besplatno | mere što nam treba, a ni plaćeni Geomagic Control X i PolyWorks ne kažu da li je model generisan | nije potrebna |
| Poreklo | Adobe Inspect i c2patool | čitaju dokaz (potpis) | besplatno | Inspect ume da nađe i potpis koji je mreža obrisala, a c2patool proverava mnogo fajlova; pravila za čitanje potpisa su javna i ista za sve, pa plaćen alat nije potreban | nije potrebna |
| Ranija objava | InVID-WeVerify i TinEye | čitaju dokaz (raniju objavu) | InVID besplatno, TinEye 200 $ za 5.000 pretraga | pet pretraživača jednim klikom i datum prve objave | samo InVID-WeVerify: datum prve objave traži se ručno |

Isti alat ponegde služi za više oblasti: InVID-WeVerify za izmenjen deo, glas i raniju objavu, SynthID Detector za žig i video, Hive za sliku i video, Pangram za tekst i tuđi kod, a Resemble za glas i, ako se već plaća, za video.

Zaključak: procena po tragu se plaća, jer neko mora da je održava. Dokaz, kao što su žig, potpis, zapis o kodu i ranija objava, skoro uvek je besplatan.

## Deset novih pojmova

| # | Pojam | Slajd | Uloga |
|---|---|---|---|
| 1 | [[Prediktivna vrednost nalaza]] | 4 | Koliko je uzbuna alata tačno |
| 2 | [[Kontrolni skup]] | 5 | Da li alat radi na našem materijalu |
| 3 | [[Nekomercijalna licenca]] | 6 | Da li firma sme da koristi alat |
| 4 | [[Lista poverenja]] | 15 | Čijem potpisu se veruje |
| 5 | [[Perceptivni heš]] | 16 | Da li je isti sadržaj već u arhivi |
| 6 | [[Proaktivno označavanje]] | 17 | Kako se prepoznaje sopstveni sadržaj |
| 7 | [[Zastarevanje detektora]] | 18 | Do kada izbor važi |
| 8 | [[Slojevita provera]] | 19 | Kojim redom se alati koriste |
| 9 | [[Spajanje nalaza]] | 19 | Kako se od više nalaza dolazi do jednog zaključka |
| 10 | [[Lanac čuvanja dokaza]] | 20 | Kako se pokazuje šta je sa fajlom rađeno |

Uz svaki pojam na slajdu stoji kratak primer sa kockom, a u belešci i primer iz agencije Vidik.

Nazivi i aliasi provereni su prema 113 pojmova sa grane `main`, od koje ova grana polazi. Postojeće beleške nisu menjane.

## Izrazi koji nisu zasebni pojmovi

| Izraz | Gde je objašnjen |
|---|---|
| AUC | Slajd 13: 0,5 je slučajno pogađanje, a 1 savršen rezultat |
| Jednaka stopa grešaka (EER) | Slajd 18: prag na kome alat podjednako često optuži stvarno i propusti generisano; manje je bolje |
| Niska entropija koda | Slajd 8 i [vodič](vodic_za_izlaganje.md) |
| Licenca GPL | Slajd 6, vodič i kontraprimer u belešci [[Nekomercijalna licenca]] |
| Mesh, poligon, marching cubes | Slajd 14 i vodič; mesh je alias pojma [[Mreža poligona]] |
| SHA-256 | Slajdovi 16 i 20 i vodič; heš je pretpostavljeni pojam |
| Ključni kadrovi | Slajd 16 i vodič |
| Vreća sa kockama, sudija X, zapečaćena koverta | [[Kocka]] |
| Nalog „svedok“ | [[Novinska agencija Vidik]] |

## Tok izlaganja

| Deo | Slajdovi | Plan |
|---|---|---|
| Uvod, pregled izbora i pet pitanja | 1–3 | 2 min 10 s |
| Po čemu biramo | 4–6 | 2 min 30 s |
| Najbolji alat po oblastima | 7–16 | 9 min 25 s |
| Svoj sadržaj i odluka | 17–20 | 3 min 25 s |
| Deset odluka na jednom mestu, literatura | 21–22 | 1 min 5 s |
| Ukupno | 22 | 18 min 35 s |

## Obuhvat dokaza

- **Izbor se oslanja na objavljene testove.** Gde god je bilo moguće, to su testovi koje nije radio proizvođač. Tri izuzetka su otvoreno navedena: rezultate izazova francuskog Ministarstva odbrane objavio je pobednik, a zvanična objava nije nađena, tabela Podonos preuzeta je iz rada proizvođača koji je na njoj prvi, a za Amped Authenticate poređenje u brojkama nije nađeno, pa je izabran po tome šta sve proverava.
- **Testovi se razlikuju.** Brojevi iz različitih testova ne smeju da se porede međusobno. Na svakom grafikonu su samo alati sa istog testa.
- **Ni ispravan potpis nije kraj provere.** Standard C2PA proveru opoziva ne zahteva, a dva ispravna alata mogu za isti potpis da daju različit nalaz (arXiv:2604.24890). Zato se u alatu c2patool ta provera uključuje.
- **Ni nađen žig nije presuda.** SynthID Detector se u oktobru 2026. oglasio i na naizgled stvarnim fotografijama (Full Fact), pa i takav nalaz potvrđuje čovek.
- **Plaćeni detektori, otvoreni modeli i Git AI nisu pokretani** za ovu prezentaciju. Pre stvarne upotrebe sledi provera na kontrolnom skupu.
- **Izmereno za ovu prezentaciju:** PDQ na 14 fotografija, dva žiga iz biblioteke invisible-watermark na 15 fotografija, provera potpisa C2PA na jednoj fotografiji u pet situacija, jedna vaza u dva mesha i jedan snimak od 6 sekundi. To su male probe koje pokazuju kako se alat ponaša, a ne ocena njegovog kvaliteta.
- Cene i dostupnost proverene su 27. decembra 2026, a licence 24. decembra 2026. Tumačenje licenci nije pravni savet.

## Ponovno pokretanje proba

Potrebni su Python 3.13 i, za probu 5, program FFmpeg.

```
cd kod
pip install -r requirements.txt
pip install --no-deps invisible-watermark==0.2.0
python pokreni_sve.py
```

| Proba | Skripta | Slajd | Trajanje |
|---|---|---|---|
| 1. Perceptivni heš prema kriptografskom | [proba_hes.py](kod/proba_hes.py) | 16 | nekoliko sekundi |
| 2. Napadi iz runde 3 nad dva žiga | [proba_zig.py](kod/proba_zig.py) | 11 | oko 7 minuta na dva jezgra |
| 3. Potpis C2PA i lista poverenja | [proba_poreklo.py](kod/proba_poreklo.py) | 15 | nekoliko sekundi, preuzima zvaničnu listu |
| 4. Broj suseda u mreži poligona | [proba_3d.py](kod/proba_3d.py) | 14 | nekoliko sekundi |
| 5. Rezovi i nedoslednost u videu | [proba_video.py](kod/proba_video.py) | 13 | nekoliko sekundi |

Opcija `--bez-ziga` preskače probu 2. Vremena u milisekundama i broj sertifikata na listi menjaju se od računara do računara i od dana do dana, a ostali rezultati ostaju isti. Fotografije su iz biblioteke scikit-image, pa se ništa dodatno ne preuzima.

## Izmene u bazi znanja

- `pojmovi/`: deset novih beleški iz tabele.
- `konteksti/Kocka.md`: Vreća sa kockama, Spisak ovlašćenih sudija, Fakultetski program i Zapečaćena koverta.
- `konteksti/Novinska agencija Vidik.md`: nalog „svedok“, inženjer za proveru, SynthID Detector, komplet alata za proveru, kontrolni skup fotografija, zapis o proveri, mesečno merenje i označavanje pre objave.
- `_meta/odluke.md`: šest pretpostavljenih pojmova, jedanaest odluka i dva otvorena pitanja.
