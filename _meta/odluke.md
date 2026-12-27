---
tip: odluke
---
# Odluke

## Pretpostavljeni pojmovi
Pojmovi koje publika zna bez definisanja. Ne otvaraju se ponovo osim na zahtev studenta.

- model mašinskog učenja
- treniranje
- trening skup
- raspodela verovatnoće
- slučajna promenljiva
- parametri modela
- očekivanje (matematičko očekivanje)
- uslovna raspodela
- neuronska mreža
- transformer
- normalna (Gausova) raspodela
- Šenonova entropija
- klasifikator
- funkcija gubitka
- Furijeova transformacija
- piksel, kanal boje
- sadržaj (tekst, slika, audio, video)
- standardna devijacija
- sigmoida (logistička funkcija)
- digitalni potpis
- kriptografska heš funkcija (heš)
- metapodaci (fajla)
- pseudoslučajna vrednost
- javni i privatni ključ
- digitalni sertifikat i izdavalac sertifikata
- matrica, aritmetička sredina i ponderisani prosek
- optimizacija funkcije gubitka, gradijent
- lokalna medijana
- ugao između vektora i trigonometrijski kosinus

## Konvencije
- Termin **primerak** (sample, instance) označava jednu jedinicu sadržaja (tekst, slika, audio ili video zapis). Termin „primer“ se ne koristi u tom značenju, jer je rezervisan za odeljak Primer u beleškama.

- Strategija uzorkovanja (temperatura, top-k) ne ulazi u [[Raspodela modela|raspodelu modela]] i obrađuje se kao poseban pojam [[Strategija uzorkovanja]].
- [[Uzorkovanje]] je definisano u užem, statističkom smislu, tako da obuhvata i uzorkovanje iz raspodele podataka, ne samo iz modela.
- „Jezički model“ se koristi u primerima nelinkovan, kao budući pojam.
- Za engleski „prompt“ koristi se neprevedeni termin **prompt**, sa promenom po padežima kao imenica muškog roda (prompt, prompta, promptom). Alternative „upit“, „uputstvo“ i „instrukcija“ se ne koriste.
- Veza [[Metoda maksimalne verodostojnosti|metode maksimalne verodostojnosti]] sa KL divergencijom obrađuje se u beleški [[KL divergencija]], ne u beleški metode.

- Podela na [[Eksplicitni generativni model|eksplicitne]] i implicitne generativne modele pravi se po izračunljivosti verodostojnosti, a ne po tome da li model formalno definiše gustinu (kao kod Goodfellowa). Posledica: modeli čija se verodostojnost ne može u praksi izračunati, npr. Bolcmanove mašine, svrstavaju se u implicitne.

- Redosled čitanja i izlaganja pojmova prati zavisnosti definicija i tok priče: (1) odakle dolaze primerci: [[Uzorkovanje]], [[Raspodela podataka]]; (2) model i generisanje: [[Generativni model]], [[Raspodela modela]], [[Uslovno generisanje]]; (3) učenje: [[Verodostojnost]], [[Metoda maksimalne verodostojnosti]], [[KL divergencija]]; (4) vrste modela: [[Eksplicitni generativni model]], [[Implicitni generativni model]]. Primer iz agencije kod uzorkovanja koristi jezički model pre definicije generativnog modela; to se prihvata kao najava.

- [[Strategija uzorkovanja]] i [[Strategija izbora tokena]] su dva pojma. Strategija uzorkovanja je širi pojam: svako pravilo kojim se raspodela modela menja neposredno pre uzorkovanja, uključujući [[Temperatura|temperaturu]]. Strategija izbora tokena je uži pojam: samo pravilo konačnog izbora tokena (pohlepni izbor, top-k, top-p). Uža beleška se linkuje na širu.
- [[Poligon]] je drugi sekundarni kontekst, za primere sa imenovanim modelima i detektorima (Tekst-G, Lica-G, P-Detektor i dr.). Glavni primer svakog pojma ostaje u kontekstu [[Novinska agencija Vidik]], a jednostavan u kontekstu [[Kocka]].
- Izuzetak za prezentaciju 1 runde 3: jednostavni primeri u beleškama [[Agregacija dokaza]], [[Desinhronizacija žiga]], [[Lokalizacija generisanog sadržaja]], [[Napad regeneracijom]], [[Neprimetnost žiga]], [[Redundantnost žiga]], [[Spektralni artefakt]], [[Vremenska nedoslednost]] i [[Žig raširenog spektra]] ostaju opšti primeri izvan konteksta Kocka. Neposredno pokazuju prostorni raspored, oštećenje, neprimetnost ili vremenske i frekvencijske osobine, odnosno poređenje pravila agregacije, bez dodatnog proširivanja konteksta. Primarni primeri ostaju vezani za agenciju Vidik.
- Svaki pojam ima svoju belešku u `pojmovi/`, a naziv fajla je srpski termin u nominativu jednine. Više pojmova u jednom fajlu se ne drži.
- Materijali prezentacija čuvaju se u `runde/runda-N/prezentacija-K/`, urednički pregled u `runde/runda-N/urednici.md`, a pregled runde u `runde/runda-N/README.md`. Raspored je opisan u `README.md`.
- [[Generisani sadržaj]] je definisan uže: ceo primerak dobijen uzorkovanjem iz generativnog modela. Primerak koji je samo delom dobijen iz generativnog modela ne obuhvata se ovim pojmom; videti otvoreno pitanje. Koristi se termin „generisani“, a ne „sintetički“, radi doslednosti sa terminima generativni model i uslovno generisanje; „sintetički sadržaj“ je alias.
- Kada pojam već postoji u bazi, beleške i slajdovi koriste njegov naziv, a ne opisni sinonim: [[Napad uklanjanjem|napad uklanjanjem]] (ne „zaobilaženje“), [[Falsifikovanje žiga|falsifikovanje žiga]] (ne „lažiranje“), [[Robusnost detekcije|robusnost detekcije]] (ne „otpornost“), [[Frekvencijski domen|frekvencijski domen]] (ne „frekvencijski prikaz“).

## Promene konvencija
- 2026-10-31: Strategija uzorkovanja se više ne obrađuje u okviru pojma Uzorkovanje, već kao poseban pojam. Razlog: šira definicija uzorkovanja bila bi cirkularna (preko Generativnog modela) i ne bi pokrila uzorkovanje trening skupa iz raspodele podataka.
- 2026-11-01: Svaki pojam ima dva primera, ovim redom: odeljak „Jednostavan primer“ iz sekundarnog konteksta [[Kocka]], za intuiciju, pa odeljak „Primer“ iz primarnog konteksta [[Novinska agencija Vidik]], za primenu na problem. Ranije je primer iz primarnog konteksta bio jedini obavezan, a kocka se javljala samo kao sekundarni primer. Razlog: jednostavan primer olakšava razumevanje pojma pre primene.
- 2026-11-01: Uveden je opcioni odeljak „Kontraprimer“, posle odeljka „Primer“, za pojmove kod kojih kontraprimer pomaže razumevanju. Postojeće rečenice koje su u primerima služile kao kontraprimeri premeštene su u taj odeljak. KL divergencija nema kontraprimer, jer asimetrija u primeru već pokazuje šta pojam nije. Odeljak se deli na pasuse označene sa **Kocka.** i **Agencija Vidik.**, prema primeru na koji se kontraprimer odnosi.
- 2026-11-01: Tema, problem i primarni kontekst iz konfiguracije potvrđeni su; više nisu otvoreno pitanje.
- 2026-11-01: Za engleski „training set“ dosledno se koristi termin **trening skup** (trening skupa, trening skupu), umesto ranijeg „skup za treniranje“. Pridev „trenirajući“ (trenirajući primerci) ostaje u upotrebi.
- 2026-11-03: Strategija uzorkovanja i strategija izbora tokena vode se kao dva pojma, širi i uži. U belešci Strategija izbora tokena uklonjen je alias „strategija uzorkovanja“, da se pretraga ne bi mešala, i dodata je napomena sa linkom na širi pojam; ostali tekst beleške nije menjan.
- 2026-11-03: Uveden sekundarni kontekst Poligon, preuzet iz Pojmovnika, jer ga koriste beleške iz runde 1 (prezentacija 3).
- 2026-11-03: Beleške iz prezentacije 3 razdvojene su u pojedinačne fajlove, bez izmene teksta. Dodate su beleške za pojmove iz prezentacije 2 i beleška Strategija uzorkovanja.
- 2026-11-03: Kontekst Novinska agencija Vidik dopunjen je modelima kojima se služi nalog „očevidac“ (jezički model, model lica, model slika iz teksta), jer ih beleške iz runde 1 već koriste. Kontekst Kocka dopunjen je zapisnikom bacanja.
- 2026-11-03: Repozitorijum je organizovan po rundama (folder `runde/`). Prezentacije runde 1 premeštene su iz korena u `runde/runda-1/`, bez izmene sadržaja.
- 2026-11-03: Dodati pretpostavljeni pojmovi: neuronska mreža, transformer, normalna (Gausova) raspodela, Šenonova entropija, klasifikator, funkcija gubitka, Furijeova transformacija, piksel, kanal boje. Softmax ostaje definisan, jer za njega postoji beleška.
- 2026-11-10: Pojmovi ove prezentacije ne koriste primarni kontekst [[Novinska agencija Vidik]]. Razlog: pojmovi se tiču reprezentacija koje Vidik ne obuhvata (zvuk, 3D modeli). Jednostavan primer je iz konteksta [[Kocka]]. Odeljak „Primer“ dat je iz konteksta [[Poligon]], sa imenovanim modelima (Slika-G, Lica-G, Glas-G). Pasusi odeljka „Kontraprimer“ koji ne potiču iz konteksta Kocka označeni su sa **Opšti slučaj.**
- 2026-11-10: U belešci Generativna suparnička mreža primer je model lica trenirana kao GAN, a u belešci Difuzioni model i Varijacioni autoenkoder model slika iz teksta, koji je difuzioni model u latentnom prostoru sa varijacionim autoenkoderom. Za Model toka koristi se hipotetički model toka za fotografije lica, jer ga u ostalim primerima nema.
- 2026-11-10: [[Difuzioni model]] je u definiciji eksplicitni generativni model, kao [[Varijacioni autoenkoder]] i [[Model toka]], jer [[Eksplicitni generativni model]] obuhvata i modele sa donjom granicom verodostojnosti.
- 2026-11-13: Dodat pojam Generisani sadržaj, u užem značenju (ceo primerak), i pretpostavljeni pojam sadržaj. Razlog za užu definiciju: šira, koja obuhvata i delimično generisan sadržaj (kao kod NIST AI 100-4), zahteva prag „značajne“ izmene koji je subjektivan, a detekcija delimično generisanog sadržaja ima i zadatak lokalizacije generisanog dela.
- 2026-11-13: Dodat pojam Detektor, uže od NIST AI 100-4: detektor je algoritam (čovek nije detektor, iako radi detekciju), a definicija je binarna (generisan ili ne); određivanje generisanog dela i generativnog modela su proširenja. Detektor ne linkuje Prag odluke, da lanac definicija ne bi bio cirkularan. Kontekst Novinska agencija Vidik dopunjen je detektorima generisanog sadržaja za tekst i fotografije.
- 2026-11-13: Dodat pojam Naučeni detektor, u užem značenju kao kod NIST AI 100-4 (nadgledano učenje na primercima označenim kao generisani ili negenerisani); jednoklasni detektori nisu obuhvaćeni. Koristi se termin „naučeni“, a „trenirani detektor“ je alias. Kontekst: detektor za tekst meri perpleksnost, a detektor fotografija je naučeni.
- 2026-11-13: Dodat pojam Prag odluke, sa jednim pragom, u skladu sa binarnom definicijom detektora; dva praga i ručna provera su proširenje. Kao izvor je naveden T. Fawcett (2006), odeljak 4, gde se prag uvodi kao vrednost kojom klasifikator sa skorom postaje binarni klasifikator; formulacija je proverena u tekstu rada.
- 2026-11-15: Dodat pojam Ključ žiga kao tajna vrednost, u skladu sa beleškom Vodeni žig; javni žig je u napomeni. Kontekst: jezički model naloga „očevidac“ ugrađuje žig, a ključ drži proizvođač.
- 2026-11-15: Dodati pojmovi Mesto ugradnje žiga, Nulta hipoteza, Z-skor, P-vrednost i Detekcija sa žigom, i pretpostavljeni pojam standardna devijacija. Nulta hipoteza se ne definiše preko p-vrednosti, da lanac ne bi bio cirkularan. U primerima zelena lista je četvrtina rečnika, kao u beleški Vodeni žig, a prag je z > 4. Kontekst: model slika iz teksta ugrađuje žig u početni šum.
- 2026-11-15: Izvori za Nultu hipotezu, Z-skor i P-vrednost provereni su u tekstu izvora. Za Nultu hipotezu Casella i Berger zamenjeni su priručnikom NIST/SEMATECH i radom Kirchenbauer i dr., jer formulaciju iz udžbenika nije bilo moguće proveriti.
- 2026-11-13: Prezentacija 3 (runda 2) dodala je pojmove: Lažno pozitivan nalaz, Lažno negativan nalaz, Stopa lažno pozitivnih nalaza, Stopa otkrivanja, Stopa otkrivanja pri fiksnoj stopi lažno pozitivnih nalaza, Model pretnje, Napad uklanjanjem, Falsifikovanje žiga, Robusnost detekcije i Neviđeni generator. Kontekst Kocka dopunjen je elementima Zelena kocka, Pravilo provere i Varalica. Pozitivna klasa je generisani sadržaj ("pozitivan" znači "označen kao generisan").
- 2026-11-13: Napad uklanjanjem obuhvata i uklanjanje žiga i izbegavanje detekcije bez žiga (u literaturi scrubbing i evasion). Falsifikovanje žiga je njegov suprotni pojam: uklanjanje pravi lažno negativan nalaz, falsifikovanje lažno pozitivan.
- 2026-11-17 (urednici, runda 2): Spojene su beleške prezentacija 1, 2 i 3 runde 2. Datoteka Nevidjeni generator preimenovana je u Neviđeni generator, da naziv datoteke prati naslov beleške. Unosi prezentacije 1 u ovom fajlu ujednačeni su sa ostalima (bez oznake prezentacije, hronološki).
- 2026-11-17 (urednici, runda 2): Pojam Lažno pozitivan nalaz, koji je prezentacija 2 koristila nelinkovan, sada je definisan u prezentaciji 3. Beleške Detekcija bez žiga, Vodeni žig, Prag odluke i Detekcija sa žigom linkuju ga, odnosno Stopu lažno pozitivnih nalaza.

- 2026-12-05 (uredničke ispravke, runda 3): U belešci Agregacija dokaza kontraprimer se zasniva na jednom bacanju, a ne na bloku; razjašnjeno je da su i zbir i maksimum oblici agregacije. Zadržani su opšti jednostavni primeri prezentacije 1 kao navedeni izuzeci. Otvoreno pitanje o delimično generisanom sadržaju ažurirano je jer je postupak lokalizacije sada obrađen.
- 2026-12-05 (urednici, runda 3): Obe prezentacije sa ispravkama iz PR-ova #8 i #9 objedinjene su na grani `urednici-runda-3` i integrisane u `main`. Usklađeni su primeri detektora fotografija A i B, smer praga u beleškama o greškama i razlika između rekonstrukcije kod AEROBLADE i DIRE; uklonjeni su neprecizni „zero-shot“ aliasi. Dodati su pregled runde i urednički izveštaj.
- 2026-12-06: Prezentacija 1 (runda 4) dodala je pojmove: Teorija dualnog procesa, System 1 model, Jednoprolazno zaključivanje, Glava za odluku, Kalibracija, Enkoderski model, Kontrastivni model, Model nagrade, Destilacija znanja i Kaskada. Koristi se značenje termina System 1 iz rada Roitman (arXiv:2610.33775): svaki veliki jezički model koji piše token po token je System 2, a ne značenje iz rada Li i dr. (arXiv:2502.17419), po kome je običan jezički model System 1. Termin „System 1 model“ se ne prevodi. Enkoderski model (transformer koji čita ceo ulaz) je zaseban pojam od pojma Enkoder iz runde 1. Kaskada je proširenje praga odluke sa dva praga, najavljeno u belešci Prag odluke. Kontekst Novinska agencija Vidik dopunjen je modelom nagrade uz koji je doteran jezički model naloga „očevidac“. Primeri sa destilacijom iz DIRE-a i kaskadom detektora fotografija su ilustrativni i nisu upisani u kontekst.
- 2026-12-11 (revizija, runda 4, prezentacija 1): Kontraprimer beleške Kaskada više ne naziva glasanje dva detektora agregacijom dokaza, jer se agregacija dokaza u bazi odnosi na delove jednog primerka, a ne na više detektora nad celim primerkom. Definicija System 1 modela umesto „ocene na ograničenoj skali“ kaže „jednu ocenu“, da bi obuhvatila model nagrade i detektor zasnovan na perpleksnosti; glava za odluku može da da i jednu ocenu. Destilacija i fino podešavanje razlikuju se po izvoru oznaka i ne isključuju se. Dodat je pretpostavljeni pojam sigmoida. Primer u belešci Kalibracija loše ocene mutnih fotografija navodi kao znak loše kalibracije, a ne kao utvrđen uzrok.

- 2026-12-13 (runda 4, prezentacija 2): Dodati pojmovi G-vrednost, Turnirsko uzorkovanje, Žig bez izobličenja, Preskakanje ponovljenog konteksta, Funkcija ocene žiga, Naučeni žig, Poruka žiga, Neodređen nalaz i Metapodatak o poreklu, na osnovu sistema SynthID, i pretpostavljeni pojmovi digitalni potpis, kriptografska heš funkcija, metapodaci i pseudoslučajna vrednost. Formulacije izvora proverene su u tekstu: Dathathri i dr. (Nature, 2024) sa dodatkom, Gowal i dr. (arXiv:2510.09263), NIST AI 100-4 i C2PA 2.3. Brojevi u primerima izračunati su tačno (binomna raspodela).
- 2026-12-13 (runda 4, prezentacija 2): [[Neodređen nalaz]] uvodi treći ishod provere, kao proširenje binarnog detektora najavljeno 2026-11-13; beleške [[Detektor]] i [[Prag odluke]] nisu menjane.
- 2026-12-13 (runda 4, prezentacija 2): [[Žig bez izobličenja]] i [[Preskakanje ponovljenog konteksta]] definisani su na nivou jednog primerka, kao u SynthID-Text (u izvoru single-sequence non-distortion, K = 1); ostali nivoi navedeni su u napomenama. Preskače se kada se ponovi kontekst, a ne par kontekst i token, što je provereno u radu i u kodu synthid-text.
- 2026-12-13 (runda 4, prezentacija 2): Kontekst Kocka dopunjen je elementima Turnirski program (podrazumevano bez preskakanja ponovljenog konteksta), Dvostruko pravilo provere, Zaglavlje zapisnika i Naučeni par programa. Kontekst Novinska agencija Vidik dopunjen je javnim četbotom, portalom za proveru porekla, nalogom „meštanin“, službenim telefonima dopisnika i ručnom proverom.


- 2026-12-13, prezentacija 3 runde 4, preuređena verzija: obrađuje jedan tekstualni napad, preformulisanje pomoću DIPPER-a, i jedan slikovni napad, UnMarker. Ukupno deset novih pojmova: [[Napad bez upita]], [[Parafraziranje]], [[Semantička sličnost]], [[Kosinusna sličnost]], [[Perceptivno rastojanje]], [[Budžet izmene]], [[Spektralni gubitak]], [[Optimizabilni filter]], [[Filtriranje uz očuvanje ivica]] i [[Stopa uspeha napada]]. Četiri ranije predložene beleške van novog izbora uklonjene su samo sa ove grane, a ostaju u istoriji Gita.
- 2026-12-13, prezentacija 3 runde 4: nazivi i aliasi provereni su prema 103 pojma sa main grane i grana prezentacija 1 i 2 runde 4. Parafraziranje imenuje jezičku operaciju, parafrazer sistem koji je izvršava, a postojeći napad uklanjanjem njen mogući napadački cilj. Semantička sličnost opisuje bliskost značenja, dok kosinusna sličnost određuje konkretnu matematičku meru poređenja vektorskih prikaza. Primeri ostaju u Kocki i Vidiku.
- 2026-12-13, prezentacija 3 runde 4: DIPPER je alat iz rada iz 2023, a konkretno ispitivanje SynthID-Text-a potiče iz ETH-ove objave iz 2024, na lokalnom Llama2-7B modelu. Prikazana je osnovna parafraza bez prethodnog učenja obrasca žiga. Rezultati nisu predstavljeni kao napad na trenutnu internu Googleovu proveru tekstova iz Geminija. Kontekst dopunjen opisom bacanja i referentnim tekstom.
- 2026-12-13, prezentacija 3 runde 4: za slike su odvojeni prijavljenih 79% uspeha iz repozitorijuma autora UnMarker-a, uz osporavanje Google DeepMind-a, i 100% za UnMarker na 20 slika u tabeli 4 rada MarkNull iz 2026. MarkNull se navodi samo kao izvor dodatnog testa. Brojevi različitih eksperimenata i medijuma nisu direktna rang-lista uspešnosti.

- 2026-12-13, prezentacija 3 runde 4, dorada izbora pojmova: objašnjenje parafrazera i DIPPER-a spojeno je sa [[Parafraziranje|parafraziranjem]], bez zasebne beleške o parafrazeru. Umesto nje uveden je [[Budžet izmene]], ograničenje dozvoljenog odstupanja sadržaja prema izabranoj meri. [[Perceptivno rastojanje]] meri razliku, a budžet određuje njenu dozvoljenu granicu. Izvor je UnMarker, odeljak 5 i jednačine 1, 3 i 5. Prezentacija ostaje na 10 novih pojmova, 18 slajdova i planu 16 minuta i 50 sekundi.

- 2026-12-14, prezentacija 3 runde 4: na zahtev prezentera zasebni pojam vernosti izvornom tekstu zamenjen je pojmom [[Kosinusna sličnost]]. Novi slajd prikazuje dva didaktička vektora i vezu sa P-SP modelom iz rada Wieting i dr. (EMNLP 2022, odeljci 3 i 4). Napomene o proveri važnih podataka ostaju uz [[Parafraziranje|parafraziranje]] i [[Semantička sličnost|semantičku sličnost]], bez tvrdnje da je ETH koristio zaseban sistem za proveru svake tvrdnje. Deset novih pojmova, 18 slajdova i plan 16:50 ostaju usklađeni. Primeri dopunjeni u Kocki i Vidiku.

- 2026-12-15, prezentacija 3 runde 4: na zahtev prezentera uklonjen je završni slajd „Kada žig prestane da se prepoznaje“. Prezentacija sada ima 17 slajdova, deset novih pojmova i plan izlaganja 16 minuta i 20 sekundi. PDF, izvorni sadržaj i vodič usklađeni su sa tim obimom.
- 2026-12-15 (urednici, runda 4): Sve tri prezentacije sa ispravkama iz PR-ova #10, #11 i #13 objedinjene su na grani `urednici-runda-4` i integrisane u `main`. Uklonjeni su aliasi koji nisu sinonimi pojma (BERT, contrastive learning, routing, perceptual loss), rečenica o UnMarker-u premeštena je iz definicije Spektralnog gubitka u napomene, a beleške prezentacije 3 prevedene su u bezličan stil. Dodati su pregled runde i urednički izveštaj.
- 2026-12-22 (runda 5, prezentacija 2): Dodati pojmovi Sidro poverenja, Lanac poverenja, Opoziv sertifikata, Analogna rupa, Kloniranje glasa, Dividenda lažova, Provera drugim kanalom, Lateralno čitanje, Nulto poverenje i Potvrda da je korisnik čovek, i pretpostavljeni pojmovi javni i privatni ključ, i digitalni sertifikat i izdavalac sertifikata. Prezentacija nastavlja napomenu iz beleške [[Metapodatak o poreklu]] da potpis dokazuje samo ko tvrdi da je zapis tačan.
- 2026-12-22 (runda 5, prezentacija 2): Koristi se termin sidro poverenja, a ne „koren poverenja“, jer lista C2PA kao sidra navodi i podređene izdavaoce. Lanac poverenja je ograničen na lanac sertifikata. [[Nulto poverenje]] je iz mrežne bezbednosti prošireno na proveru sadržaja. [[Provera drugim kanalom]] je uža od NIST-ovog pojma „out of band“ (poseban kanal): traži i da je kanal bio poznat od ranije. „Kanal“ je tu kanal komunikacije, a ne kanal boje iz liste pretpostavljenih pojmova.
- 2026-12-22 (runda 5, prezentacija 2): Konteksti su dopunjeni: Kocka elementima Savez sudija, Sudija S, Snimak bacanja, Skoro poštena kocka i Javljanje ishoda telefonom; Vidik drugim pokušajem naloga „očevidac“, lažnim pozivom, programom za proveru potpisa, evidencijom saradnika, snimkom direktora i obimom provere prema šteti. Element Sudija S delom odgovara na otvoreno pitanje iz runde 4 o sudiji u kontekstu Kocka; Sudija početnik nije dodat.
- 2026-12-25 (runda 5, prezentacija 2): U drugom pokušaju naloga „očevidac“ detektor fotografija A ne označava fotografiju, jer ponovno snimanje slabi tragove generatora (Li i dr., ICCV 2025). Ocena 0,93 iz ranijih beležaka odnosi se na prvu, neposredno poslatu fotografiju poplave.
- 2026-12-26 (runda 5, prezentacija 2): Nazivi pojmova provereni su prema upotrebi kod nas. „Nulto poverenje“, „lanac poverenja“, „opoziv sertifikata“, „kloniranje glasa“ i „dividenda lažova“ se koriste, pa su zadržani. Za „personhood credential“ koristi se [[Potvrda da je korisnik čovek]], jer „ljudskost“ na srpskom znači čovečnost.
- 2026-12-26 (runda 5, prezentacija 2): Slajdovi odvajaju „Danas“ (stanje krajem 2026) od „U budućnosti“ (pretpostavke prezentera). Pretpostavke nisu unete u beleške, nego ostaju u materijalima prezentacije.
- 2026-12-26 (urednici, runda 4): Uveden je dogovor da se za pojam koji već postoji u bazi koristi njegov naziv, a ne opisni sinonim. Primedbe za autore upisane su u `runde/runda-4/urednici.md`; beleške i slajdovi po njima nisu menjani.

## Otvorena pitanja
- Pohlepni izbor: beleška [[Uzorkovanje]] ga tumači kao granični slučaj uzorkovanja, a beleška [[Strategija izbora tokena]] kaže da nije uzorkovanje. Treba usvojiti jedno tumačenje.
- Da li treba dopustiti opšte jednostavne primere i izvan izričito zabeleženih izuzetaka kada Kocka slabo pokazuje pojam?
- Formulacija izvora za [[Uslovno generisanje]] (Goodfellow i dr., Deep Learning, pogl. 20) nije proverena.
- Postupak [[Lokalizacija generisanog sadržaja|lokalizacije generisanog dela]] obrađen je u rundi 3. Zaseban pojam za delimično generisan sadržaj (primerak koji je samo delom dobijen iz generativnog modela, npr. stvarna fotografija u koju je model ubacio predmet) još nije definisan. Uža definicija [[Generisani sadržaj|generisanog sadržaja]] ostaje nepromenjena i takav primerak isključuje. Konkretan slučaj iz runde 4: SynthID označava i stvarnu fotografiju koju je model samo izmenio, pa nalaz „žig otkriven“ znači da je primerak ceo ili delom napravljen ili izmenjen modelom (videti [[Naučeni žig]]).
- Prezentacija 1 (runda 2) ne koristi primarni kontekst Vidik. Treba potvrditi da je to prihvatljivo ili dopuniti beleške primerom iz Vidika.
- Beleška [[Falsifikovanje žiga]] ima jednostavan primer sa novčanicom, a ne iz konteksta [[Kocka]], što odstupa od konvencije. Dve mogućnosti: (1) autor zamenjuje primer primerom iz konteksta Kocka (zapisnik sa previše petica posle trojke, napravljen bez znanja ključa (3, 5)), pa se kontekst ne dopunjuje; (2) novčanica ostaje kao izuzetak, uz upis u promene konvencija. Novčanica se ne dodaje u kontekst, jer se pojavljuje samo u jednoj belešci.
- Izvori beleške [[Trag generatora]] nisu proveravani, a termin [[Neviđeni generator]] nije ustaljen (kaže se u samoj belešci).
- Srpski prevodi pojmova iz runde 4 nisu ustaljeni: „žig bez izobličenja“ ili „nedistorzioni žig“ (non-distortionary); „preskakanje“ ili „maskiranje ponovljenog konteksta“ (repeated context masking); „neodređen nalaz“ ili „uzdržavanje od odluke“ (inconclusive, abstention). Otvoreno je i da li je nosivost (capacity) zaseban pojam ili deo [[Poruka žiga|poruke žiga]], kako je sada.
- Izraz „post hoc“ u izvorima ima dva značenja: detekcija bez žiga (Dathathri i dr.) i ugradnja žiga u gotov izlaz (Gowal i dr.). Baza ga ne koristi kao termin; ako se uvede, treba izabrati jedno značenje.
- Definicija [[System 1 model|System 1 modela]] kaže „jedan ili nekoliko prolaza“, a beleška [[Jednoprolazno zaključivanje]] i slajd 2 prezentacije 1 vezuju brzinu za jedan prolaz. Predlog: „kroz fiksan broj prolaza kroz mrežu, koji ne zavisi od dužine izlaza“.
- Sudija se koristi u jednostavnim primerima više beleški runde 4 ([[Enkoderski model]], [[Metapodatak o poreklu]], [[Napad bez upita]], [[Budžet izmene]], [[Stopa uspeha napada]]), a [[Destilacija znanja]] koristi iskusnog igrača i početnika. Nijedan od njih nije element konteksta [[Kocka]]. Predlog: dodati elemente Sudija i Sudija početnik i iz konteksta ukloniti napomene o prezentaciji i stavku Ilustrativni vektori opisa bacanja (videti `runde/runda-4/urednici.md`).
- Srpski nazivi „analogna rupa“ (analog hole), „sidro poverenja“ (trust anchor) i „lateralno čitanje“ (lateral reading) iz runde 5 nisu ustaljeni; predlozi su dobrodošli.
