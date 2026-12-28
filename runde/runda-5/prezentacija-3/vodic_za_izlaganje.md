# Vodič za izlaganje: koje bih programe koristio na poslu i zašto

22 slajda, okvirni plan 18 min 35 s. Ostavljen je prostor do 20 minuta za prelaze i pitanja.

Ovo je predlog govora, u prvom licu množine. Isti tekst je u beleškama PowerPoint datoteke, a izvori su na dnu slajdova i u [izvori.md](izvori.md). Brojevi iz proba izmereni su skriptama iz foldera [kod](kod/), a svi ostali potiču iz navedenih testova.

## Pre izlaganja

- Pokrenuti `python pokreni_sve.py` (uputstvo je u [README.md](README.md)) i uporediti ispis sa slajdovima 11, 13, 14, 15 i 16.
- Isprobati bar četiri besplatna alata: SynthID Detector, InVID-WeVerify, GPTZero i Git AI. Za probu glasa postoji i stranica detect.resemble.ai, besplatna samo za nekomercijalnu upotrebu. Tako odgovor na pitanje „da li ste ovo koristili“ nije samo iz literature.
- Cene su proverene 27. decembra 2026. Pred samo izlaganje pogledati ih još jednom, jer se menjaju.

## 1. Koje bih programe koristio na poslu i zašto

Okvirno vreme: 40 s.

Dobar dan, ja sam Pavle Tasić, a tema je koje bih programe koristio na poslu i zašto. U prvoj prezentaciji runde 3 videli smo kako trag, žig i napad izgledaju u osam reprezentacija medija. Danas idemo korak dalje i za svaku oblast biramo stvaran program. Kažemo koji je najbolji, zašto je bolji od konkurencije i, ako se plaća, koja je besplatna zamena i šta joj fali. Ako je besplatan alat stvarno najbolji, ostajemo samo na njemu. Gde god je bilo moguće, oslonili smo se na testove koje nisu radili proizvođači.

## 2. Detektor se plaća, dokaz je skoro uvek besplatan

Okvirno vreme: 45 s.

Ovo je ceo odgovor na jednom slajdu. Levo su detektori. Oni daju procenu, i tu se najbolji plaća: Pangram za tekst, Reality Defender za sliku, Amped Authenticate za izmenjen deo slike, Resemble Detect za glas i Sightengine za video. U sredini su alati koji čitaju dokaz: žig, potpis, zapis o kodu i raniju objavu. Oni su besplatni, osim što se TinEye za posao plaća nekoliko centi po pretrazi. Razlog je jednostavan: za procenu neko mora stalno da trenira model, a dokaz je dovoljno pročitati. Desno je 3D. Tu pouzdanog detektora nema, pa alat samo meri. Ta oznaka stoji uz svaki alat i na sledećim slajdovima.

## 3. Pet pitanja pre reči „najbolji“

Okvirno vreme: 45 s.

Pre izbora treba reći šta znači „najbolji“. Zato za svaki alat postavljamo pet pitanja. Prvo, koliko puta alat lažno optuži, jer to na poslu boli više od jedne propuštene slike. Drugo, ko je merio: tražimo test koji nije radio proizvođač. Treće, smemo li da ga koristimo i koliko košta. Četvrto, do kada rezultat važi, jer novi generatori stalno izlaze. Peto, da li daje procenu ili dokaz. Ako besplatan radi sve što treba, uzimamo samo njega. Ako je plaćeni bolji, uzimamo njega i navodimo besplatnu zamenu. Ako jedan ne pokriva sve, uzimamo dva koja se dopunjuju.

## 4. Prediktivna vrednost nalaza

Okvirno vreme: 45 s.

Prvi pojam odgovara na prvo pitanje, o lažnim optužbama. Zove se prediktivna vrednost nalaza. Jednostavno rečeno: kad alat kaže da je slika generisana, kolika je šansa da je u pravu? Uzmimo hiljadu fotografija, od kojih je samo dvadeset generisano. Prema testu Univerziteta Purdue, Reality Defender lažno optuži 5,5 odsto stvarnih fotografija, a to su ovde 54. I kada bi otkrio svih dvadeset generisanih, imali bismo 74 uzbune, a tačnih samo 20. To je 27 odsto. Znači, 5,5 odsto zvuči malo, ali su skoro tri od četiri uzbune pogrešne, jer stvarnih fotografija ima mnogo više. Zato je uzbuna povod za proveru, a ne presuda.

## 5. Kontrolni skup

Okvirno vreme: 60 s.

Drugi pojam odgovara na pitanje ko je merio. Zašto nije dovoljan tuđi test? Copyleaks je u jednoj studiji otkrio 97 odsto generisanih rukopisa, a u drugoj nijedan generisani naučni rad. Treći red se čita obrnuto, jer su to lažne optužbe: isti besplatan detektor na jednom testu optuži 17 odsto stvarnih slika, a na drugom 95. Zato pravimo kontrolni skup, svoj mali test sa slikama za koje znamo da li su stvarne. Na prvoj polovini biramo prag, ocenu od koje alat javlja uzbunu, a na drugoj brojimo greške. Koliko slika treba? Ako pravilo u 300 provera ne pogreši nijednom, to ne znači da nikad ne greši, nego da greši najviše u oko jedan odsto slučajeva. Posle 30 provera moglo bi da greši i u deset odsto, a da to ne vidimo.

## 6. Nekomercijalna licenca

Okvirno vreme: 45 s.

Treći pojam odgovara na pitanje smemo li uopšte da koristimo alat. To je nekomercijalna licenca, a poruka je da besplatno nije isto što i dozvoljeno. TruFor i AntiDeepfake svako može da preuzme, ali firma ne sme da ih koristi. Slično je sa sajtom TinEye: besplatan je samo za nekomercijalnu upotrebu. DIRE i AEROBLADE uopšte nemaju licencu, pa nema ni dozvole. GPL je drugačija: firma sme da koristi program, a izvorni kod mora da da tek ako ga deli ili prodaje dalje. Licence se i menjaju, pa je SAFIRE od avgusta 2026. slobodan i za firme. Zato licencu pročitamo pre nego što alat ugradimo.

## 7. Za tekst: Pangram, a za srpski Copyleaks

Okvirno vreme: 50 s.

Krećemo od teksta. Među najboljima su detektori Pangram, GPTZero i Originality, a mi smo se odlučili za Pangram. Na istom testu tačan je u 98 odsto slučajeva, GPTZero u 91, a Originality u 90. Nije lažno optužio nijedan od 495 ljudskih tekstova. Najveća razlika je na naučnim radovima: Pangram je otkrio 65 odsto generisanih, a GPTZero i Copyleaks nijedan. Košta 20 dolara mesečno. Besplatna zamena je GPTZero, do deset hiljada reči mesečno. Ni on ne optužuje ljude, ali propušta oko polovinu naknadno prepravljenog teksta. Pangram ne navodi srpski. Od pregledanih ga navodi samo Copyleaks, za oko 17 dolara mesečno, pa za srpski uzimamo njega, ali tek pošto ga ispitamo na svojim tekstovima.

## 8. Za kod: Git AI, a ne detektor

Okvirno vreme: 55 s.

Kod programskog koda ne biramo detektor, nego Git AI, besplatan dodatak za Git. AI agent mu prijavi svoje redove, pa uz svaki red piše da li ga je uneo čovek ili agent. To je zapis, znači dokaz, a ne procena. Konkurent Cursor Blame se plaća i vidi samo svoj program, a Git AI prati četrnaest agenata. Zašto ne detektor? Na testu od dva miliona primera detektori za kod prošli su gore od bacanja novčića. Kod je predvidljiv, pa čovek i AI često napišu isti red. To se zove niska entropija. Git AI ipak ne vidi kod koji čovek sam kopira iz četbota, ni tuđi kod koji stigne bez zapisa. Tu ostaje samo procena, na primer Pangram, i ona je povod da pitamo autora, a ne dokaz.

## 9. Za sliku: Reality Defender

Okvirno vreme: 55 s.

Za sliku su među najboljima detektori Reality Defender, Neural Defend, Hive i Sightengine. Odlučili smo se za Reality Defender, jer je jedini dobar na dva nezavisna testa. Na testu Univerziteta Purdue ima upola manje lažnih uzbuna od sledećeg, a na testu VendorBench otkrio je 84 odsto teških slika, a Hive samo 30. Neural Defend je tu bio još bolji, ali drugi nezavisan test nismo našli. Cena je 399 dolara mesečno. Besplatna zamena su dva alata zajedno, Hive Detect i AI or Not. Zašto dva? Hive na tri od četiri testa nije optužio nijednu stvarnu sliku, ali dosta propušta. AI or Not uhvati i jako izmenjene slike, ali se uzbuni i na obično doterivanje. Kad se oglase oba, sumnja je jaka, a kad se oglasi samo jedan, odlučuje čovek.

## 10. Za izmenjen deo: Amped Authenticate

Okvirno vreme: 65 s.

Sledeće pitanje je gde je slika menjana. Običan detektor tu ne pomaže. Jedan test iz 2026. pokazao je da Hive i Sightengine, kad AI izmeni samo deo, a ostatak ostane original, padnu sa preko devedeset na oko 55 odsto. Među najboljima su Amped Authenticate, TruFor i SAFIRE, a mi smo se odlučili za Amped Authenticate, program za forenzičare. TruFor i SAFIRE su detektori i svaki gleda sliku na jedan način, pa nalaz nemamo čime da proverimo. Amped gleda na više načina, sa preko četrdeset filtera, pa jedan nalaz proverimo drugim. Samo on ovde proverava senke, perspektivu i fotoaparat i pravi izveštaj za sud. Zaključak ipak donosi stručnjak, a ne program. Cena je na upit, a poređenje u brojkama nismo našli. Besplatna zamena je InVID-WeVerify zajedno sa alatom TruFor, za koji se traži odobrenje. Oni pokrivaju četiri od sedam provera, bez senki i perspektive, fotoaparata i izveštaja za sud.

## 11. Za žig: SynthID Detector

Okvirno vreme: 55 s.

Žig je skriveni signal koji generator namerno upiše u sliku. Dovoljan je besplatan SynthID Detector. Iako se tako zove, on ne procenjuje, nego čita žig koji ugrađuju Google, OpenAI, NVIDIA i Apple. Proverava i potpis C2PA. Plaćeni Digimarc i IMATAG taj žig ne čitaju, oni služe da označimo svoj sadržaj. Nađen žig je jači nalaz od procene: u jednom testu nije pogrešno nađen ni na jednoj od dvesta stvarnih fotografija. Ipak, redakcija Full Fact objavila je pet fotografija koje izgledaju stvarno, a alat se oglasio. Google je izdao ispravku, ali i nađen žig potvrđujemo. Ako žig nije nađen, ne znamo ništa: slika je možda stvarna, možda iz drugog generatora, a možda se žig izgubio. U našoj probi je stariji žig nestao već posle kompresije. Zato tada uključujemo detektor.

## 12. Za glas: Resemble Detect

Okvirno vreme: 55 s.

Za glas su među najboljima detektori Resemble, Hiya i Pindrop, a mi smo se odlučili za Resemble Detect. Na javnoj tabeli Podonos pogrešio je 24 puta na 4.524 snimka, što je 99,5 odsto tačnosti. Pindrop ima 95, a Reality Defender, naš izbor za sliku, ovde samo 71. Resemble je pri vrhu i druge javne tabele i dobar u testu lista New York Times, a proizvođač ga obnavlja. Ispred njega su ARCAS i deetech.ai, ali za njih nismo našli potvrdu na drugom testu. Plaća se oko dva dolara po minutu zvuka. Besplatna zamena je Hiya kroz InVID-WeVerify, sa 99,1 odsto, ali se čeka odobrenje naloga. Tabela je rađena na engleskom. Koliko bi alat grešio na srpskom ne znamo, pa to prvo merimo sami.

## 13. Za video: Sightengine

Okvirno vreme: 50 s.

Za video su među najboljima detektori Sightengine, Resemble i Hive, a mi smo se odlučili za Sightengine. Bio je prvi na izazovu francuskog Ministarstva odbrane, sa AUC 0,978 na četrdeset hiljada snimaka. Kod te mere je 0,5 slučajno pogađanje, a 1 savršen rezultat. Sledeći je Resemble sa 0,941, pa Hive sa 0,929. Uz to košta od 29 dolara mesečno, a Reality Defender 399, i na istom izazovu je slabiji. Rezultate je objavio pobednik, pa ga prvo merimo na svom kontrolnom skupu. Besplatna zamena su opet dva alata: Hive procenjuje svaki snimak, a SynthID Detector čita žig, ako ga snimak ima. Fali im pouzdanost, jer je Hive na drugom testu lažno optužio dve trećine stvarnih snimaka.

## 14. Za 3D: alat koji meri, jer detektora nema

Okvirno vreme: 55 s.

Za 3D pouzdan detektor nismo našli. Na skupu LOKI i ljudi i najbolji model pogađaju oko 72 odsto, a slučajno pogađanje je oko 50. Zato biramo alate koji samo mere. Prvo tri pojma. Oblak tačaka su samo tačke u prostoru, bez veza. Kad se tačke spoje u površinu, dobijemo mesh, a poligon je jedna pločica te površine, najčešće trougao. CloudCompare meri oblak tačaka, a trimesh mesh, oba besplatno. Plaćeni Geomagic i PolyWorks porede skeniran deo sa nacrtom. To treba fabrici, ali ne kaže da li je model napravio AI. Na grafikonu je ista vaza. U ručno napravljenom meshu svaka tačka ima šest suseda, a posle postupka marching cubes samo 55 od sto. Taj postupak koriste i generatori i programi za skeniranje, pa je to trag, a ne dokaz.

## 15. Za poreklo: Adobe Inspect i c2patool

Okvirno vreme: 65 s.

Kod porekla pitamo ko je potpisao fajl. Biramo dva besplatna alata koja se dopunjuju, i oba čitaju dokaz. Adobe Inspect čita potpis C2PA, a kad mreža obriše potpis, ume da nađe kopiju, ako je sačuvana kod kompanije Adobe. Drugi, c2patool, to ne ume, ali radi lokalno i za mnogo fajlova. Pravila za čitanje potpisa su javna i ista za sve, pa nam plaćeni Truepic ne treba. Četvrti pojam je lista poverenja, spisak izdavalaca kojima verujemo. U probi smo sliku potpisali sami, kao fotoaparat koji ne postoji. Alat je rekao „Valid“, jer slika posle potpisa nije menjana. Nije rekao „Trusted“, jer za taj fotoaparat ne garantuje niko sa spiska. I još dve stvari. Potpis kaže ko je potpisao, a ne da je prizor istinit. A ako je sertifikat u međuvremenu opozvan, Inspect to ne javi, dok u alatu c2patool tu proveru uključimo sami.

## 16. Da li ovo postoji od ranije: InVID i TinEye

Okvirno vreme: 60 s.

Zašto proveravamo da li slika postoji od ranije? Zato što neko može da pošalje staru stvarnu fotografiju i da kaže da je današnja. Nju detektor propušta, jer nije generisana. InVID-WeVerify je besplatan i jednim klikom šalje sliku na pet pretraživača. Iz videa sam izdvoji ključne kadrove, a mi biramo koji ćemo da pretražimo. TinEye ređa nalaze od najstarijeg, pa vidimo prvu objavu. Za posao se plaća, oko četiri centa po pretrazi, a bez njega datum tražimo ručno. Da li sliku već imamo u arhivi, proverava PDQ. On pravi perceptivni heš, naš peti pojam, to jest otisak slike. SHA-256 kaže da li je fajl isti, a perceptivni heš da li je slika ista. Probali smo na 14 slika. Kad ih kompresujemo, PDQ prepozna sve. Kad ih isečemo ili napravimo snimak ekrana sa trakama, ne prepozna nijednu, pa tada koristimo javnu pretragu.

## 17. Proaktivno označavanje

Okvirno vreme: 60 s.

Do sada smo proveravali tuđe, a sada gledamo svoje. Šesti pojam je proaktivno označavanje: svoj sadržaj označimo pre objave, da kasnije možemo da pokažemo šta je naše. Potpis stoji u podacima uz sliku i kaže ko ju je potpisao, ali nestane kad mreža obriše podatke. Žig je u samoj slici i ne vidi se, pa tada ostaje, ali otvoreni žig može da stavi svako. Zato potpis dokazuje, a žig pomaže da kopiju nađemo. Za fotografije je najbolji izbor potpis C2PA zajedno sa žigom IMATAG, koji sam traži kopije po internetu. Zato se i plaća, oko 300 evra mesečno. Besplatna zamena je Adobe Content Authenticity. On stavi potpis i žig, ali ne javlja ako neko preuzme sliku, pa to proveravamo alatom InVID. Za zvuk je dovoljan besplatni AudioSeal, a za tekst dobar alat nismo našli, pa original čuvamo na svom sajtu.

## 18. Zastarevanje detektora

Okvirno vreme: 40 s.

Sedmi pojam odgovara na pitanje do kada naš izbor važi. AASIST, otvoren detektor glasa, imao je 2022. oko 99 odsto na svom testu. Na glasovima iz 2026. ima 48 odsto, kao bacanje novčića. Nije se pokvario, nego su se promenili generatori. To objašnjava i zašto se dobar detektor plaća: neko ga održava. Resemble je novim modelom spustio grešku sa 12,7 na 2,1 odsto, a otvoren model ostaje kakav je objavljen. Zato jednom mesečno ponavljamo merenje na kontrolnom skupu sa novim generatorima. Ko padne ispod granice, ispada iz izbora.

## 19. Slojevita provera i spajanje nalaza

Okvirno vreme: 60 s.

Ostalo je pitanje procena ili dokaz, a uz njega i kako sve ovo koristimo zajedno. Osmi pojam je slojevita provera: isti fajl ispitujemo različitim vrstama provera, od dokaza ka proceni. Prvo potpis, pa ranija objava, pa žig. Tek ako ništa ne nađemo, uključujemo detektor. Na kraju odlučuje čovek: pozove pošiljaoca na broj koji već imamo i pogleda šta kažu drugi izvori. Dva detektora zaredom nisu slojevita provera, jer oba traže isto. Deveti pojam je spajanje nalaza: jedan zaključak iz više provera, po pravilu zadatom unapred. Kod nas je dokaz ispred procene, a procena je samo povod. Na grafikonu su tri besplatna detektora slike. Kada je dovoljna uzbuna jednog, lažno je optužena svaka peta stvarna slika. Kada se traže bar dva, manje od dva odsto. Cena je što se otkrije manje: 70 umesto 96 odsto.

## 20. Lanac čuvanja dokaza

Okvirno vreme: 45 s.

Deseti pojam je lanac čuvanja dokaza: zapis o tome ko je, kada i čime radio sa fajlom. Čim fajl stigne, uzmemo mu otisak, to jest heš SHA-256. Ako se kasnije promeni i jedan bajt, otisak je drugačiji, pa znamo da je fajl menjan. Izvornik zaključamo i radimo nad kopijom. Uz svaki nalaz upišemo verziju alata i prag. To je važno jer se alati menjaju, pa ista slika sledećeg meseca može da dobije drugu ocenu. Snimak ekrana sa ocenom nije dovoljan, jer se ne vidi ni koji je fajl proveren ni sa kojim pragom. Odluku potpisuje čovek, a ne alat.

## 21. Deset odluka na jednom mestu

Okvirno vreme: 55 s.

Da sažmemo. Detektori daju procenu, i tu plaćamo: Pangram za tekst, Reality Defender za sliku, Amped za izmenjen deo, Resemble za glas i Sightengine za video. Za svaki imamo besplatnu zamenu i znamo šta joj fali. Dokaz čitamo besplatno, a jedina doplata je TinEye, zbog datuma prve objave. Ista boja pokazuje alat koji služi za više oblasti. InVID pomaže u tri, Hive i SynthID rade i za sliku i za video, a Resemble, ako ga već plaćamo za glas, može i za video. Redovno sve to košta oko 465 dolara mesečno, zajedno sa alatom Copyleaks za srpski. Uz to idu Resemble i TinEye po korišćenju i Amped na upit. Ako možemo da platimo samo jednu licencu, plaćamo onu za medij koji nam najčešće stiže.

## 22. Hvala na pažnji

Okvirno vreme: 10 s.

Izvori su na slajdovima i u repozitorijumu, zajedno sa probama i beleškama novih pojmova. Hvala na pažnji, možemo da pređemo na pitanja.

## Moguća pitanja i kratki odgovori

**Da li ste koristili ove alate?** Besplatne alate iz proba jesmo: PDQ, biblioteku za C2PA, invisible-watermark, trimesh i FFmpeg. Skripte su u repozitorijumu. Plaćene nismo. Za njih se oslanjamo na objavljene testove i zato na svakom slajdu piše ko je merio. (Ovo važi tek kada se probe zaista pokrenu.)

**Šta je razlika između detektora i alata koji čita dokaz?** Detektor traži tragove u samom sadržaju i daje ocenu, pa može da pogreši na obe strane. Alat koji čita dokaz traži nešto što je neko namerno zapisao ili objavio: žig, potpis, zapis o kodu ili raniju objavu. Zato prvo tražimo dokaz, a detektor uključujemo tek kad dokaza nema. SynthID Detector je u drugoj grupi, iako u imenu ima reč „Detector“.

**Zašto se na slajdovima pominje kocka?** To je zajednički primer iz baze znanja, koji koriste i druge prezentacije. Za kocku svi znaju kolike su šanse, pa se novi pojam na njoj lako pokaže. Nameštena kocka stoji umesto generisanog sadržaja, poštena umesto stvarnog, zapisnik bacanja umesto fajla koji proveravamo, a sudija umesto nas.

**Po čemu se prediktivna vrednost razlikuje od stope lažno pozitivnih nalaza?** Stopa lažno pozitivnih nalaza kaže koliko stvarnih slika alat optuži, kod nas 5,5 odsto. Prediktivna vrednost kaže koliko je od svih uzbuna tačno, kod nas najviše 27 odsto. Prva zavisi od alata, a druga i od toga koliko generisanih slika uopšte stiže.

**Kako se bira prag na kontrolnom skupu?** Alat svakoj slici da ocenu, na primer od 0 do 1. Na prvoj polovini kontrolnog skupa pogledamo ocene stvarnih slika i prag stavimo tako da ga pređe najviše jedna od sto. Ako je to 0,8, uzbuna je svaka ocena iznad 0,8. Zatim na drugoj polovini, sa istim pragom, izmerimo koliko generisanih slika otkriva i koliko stvarnih ipak optuži.

**Zašto „najviše jedan odsto“, ako nije bilo nijedne greške?** Zato što smo videli samo 300 provera, a ne sve moguće. Da pravilo greši u jednom odsto slučajeva, očekivali bismo oko tri greške, a šansa da ne vidimo nijednu je oko pet odsto. Zato sa pouzdanošću od 95 odsto kažemo da greši najviše toliko. Možda greši i mnogo ređe, ali to na 300 provera ne možemo da pokažemo.

**Šta znači licenca GPL?** To je licenca otvorenog koda. Program smemo da koristimo i u firmi i za zaradu. Ako ga delimo ili prodajemo dalje, moramo da damo i izvorni kod, pod istom licencom. Nekomercijalna licenca pita za šta koristimo program, a GPL šta radimo kad ga delimo.

**Šta znači da kod ima nisku entropiju?** Entropija govori koliko je teško pogoditi šta sledi. U tekstu rečenica može da se nastavi na mnogo načina, pa izbor reči odaje ko piše. U kodu posle početka petlje skoro uvek sledi isto. Zato čovek i AI napišu isti red, a detektor nema po čemu da ih razlikuje.

**Zašto je najbolji detektor uglavnom onaj koji se plaća?** Zato što ga neko održava. Resemble je novim modelom na istoj tabeli spustio grešku sa 12,7 na 2,1 odsto, a otvoreni AASIST je ostao na 32,8. Zato su i naše besplatne zamene uglavnom ograničene verzije plaćenih alata, a ne otvoreni modeli.

**Može li se besplatno postići isto?** Za kod, žig, poreklo i 3D da, tu je najbolji alat već besplatan. Za glas skoro: Hiya ima 99,1 odsto, a Resemble 99,5, ali se čeka odobrenje naloga. Za tekst je GPTZero blizu dok neko tekst ne prepravi. Za sliku i video ni dva besplatna alata zajedno ne stižu plaćeni: propuštaju teške slike, odnosno lažno optužuju stvarne snimke.

**Kako znate da ti testovi nisu pristrasni?** Ne znamo do kraja, i zato pišemo ko je merio. Najslabija su tri mesta. Rezultate francuskog izazova objavio je pobednik, a zvaničnu objavu ministarstva nismo našli. Tabela Podonos preuzeta je iz rada proizvođača koji je na njoj prvi. Za Amped Authenticate nezavisno poređenje u brojkama nismo našli. Zato pre kupovine pravimo svoj kontrolni skup.

**Zašto Reality Defender, a ne Neural Defend, koji je na VendorBench-u bolji?** Neural Defend je tu imao 96 odsto tačnosti, a Reality Defender 85. Ali to je jedan test sa sto slika, a drugi nezavisan test za slike nismo našli. Reality Defender je dobar na dva. Ako Neural Defend potvrdi rezultat na još jednom testu ili na našem kontrolnom skupu, menjamo izbor.

**Zašto ne Sightengine i za slike, kad je mnogo jeftiniji?** Na VendorBench-u nije optužio nijednu stvarnu sliku, ali je otkrio samo 25 odsto teških. U testu organizacije NewsGuard prepoznao je pet od petnaest jako izmenjenih. Ako je budžet mali, a najvažnije je da nikoga ne optužimo lažno, razuman je izbor.

**Zašto Resemble, a ne ARCAS, koji je na tabeli prvi?** Kod sistema ARCAS organizator je dobio gotove odgovore, a nije sam pokretao model. Resemble je pri vrhu i na drugoj tabeli i u testu lista New York Times.

**Zašto Amped Authenticate, ako za njega nema brojki?** Biramo ga po tome šta sve proverava: svih sedam provera sa slajda, a besplatne zamene četiri. Kad se više različitih provera složi, zaključak je sigurniji, ali ga donosi stručnjak. Ako filteri ne nađu ništa, slika ne mora da bude prava. Prema proizvođaču, senke i perspektiva mogu da se provere i kada je slika kompresovana i smanjena. Ako nalaz ne ide na sud, besplatna zamena je često dovoljna. TruFor sam nije: deo koji je dodao AI slabo pogodi, poklapanje mu je u jednom testu 0,12 do 0,19 od najviše 1.

**U nekim testovima Hive i Sightengine imaju preko 90 odsto, a kod vas otkrivaju 30 i 25. Šta je tačno?** Oba, jer su to različiti testovi. U jednom od njih AI doradi deo slike, ali cela slika prođe kroz model, pa trag ostane svuda. Kad se ostatak vrati na original, oba padnu na oko 55 odsto, skoro kao bacanje novčića. Kod nas je test sa sto namerno teških slika. Zato brojeve iz različitih testova ne poredimo i pravimo svoj kontrolni skup.

**Da li neki od ovih alata kaže koji je model napravio sadržaj?** Delom. Hive uz ocenu navodi i najverovatniji model, a nađen žig SynthID znači da je sliku napravio ili izmenio alat kompanije Google ili nekog njenog partnera. Nama je za objavu dovoljno da znamo da li je sadržaj generisan. Utvrditi koji je tačno model u pitanju poseban je i teži zadatak.

**Šta ako SynthID Detector pogreši?** Može da pogreši. Full Fact je u oktobru objavio pet naizgled stvarnih fotografija na kojima se oglasio. Google je 15. oktobra izdao ispravku, posle koje alat za njih kaže da nije siguran, ali je posle toga nađen bar još jedan takav slučaj. Zato nalaz potvrđujemo kod autora, a ne objavljujemo presudu na osnovu alata.

**Šta koristimo za srpski tekst?** Copyleaks, oko 17 dolara mesečno, jer srpski navodi među podržanim jezicima, ali tek kada ga ispitamo na srpskim tekstovima poznatog porekla. GPTZero navodi hrvatski, ali rad na više jezika daje samo uz plaćanje. Do rezultata tekst proverava čovek.

**Koliko bi to koštalo malu redakciju?** Oko 66 dolara mesečno za Pangram, Copyleaks i Sightengine, uz Resemble i TinEye po korišćenju. Reality Defender podiže sumu na oko 465, ali je prvih pedeset slika mesečno besplatno. Resemble redakcijama odobrava i besplatan pristup, 90 provera mesečno.

**Da li Resemble Detect može i besplatno?** Može na dva načina, ali svaki ima uslov. Stranica detect.resemble.ai je samo za nekomercijalnu upotrebu i za zvuk do dva minuta. Press Access daje 90 provera mesečno, ali samo redakcijama koje proizvođač odobri. Ako nijedan ne odgovara, ostaje Hiya kroz InVID-WeVerify, uz odobrenje naloga.

**Smemo li tuđi snimak da pošaljemo na te servise?** Javno objavljen sadržaj da. Poverljiv materijal izvora ne, jer odlazi na tuđi server. Za njega koristimo otvorene alate koji rade kod nas, iako su slabiji.

**Ako SynthID Detector čita i potpis C2PA, zašto nam trebaju Adobe Inspect i c2patool?** Za brzu proveru jedne slike SynthID Detector je dovoljan. Adobe Inspect ume da nađe i potpis koji je mreža obrisala, ako je sačuvan kod kompanije Adobe. Za SynthID Detector takav podatak nismo našli. Alat c2patool radi lokalno i za mnogo fajlova, i na njemu sami biramo listu poverenja.

**Zašto je dobro što je standard za potpis otvoren?** Pravila za čitanje potpisa su javna, pa dobar besplatan alat može da pročita isto što i plaćen. Zato čitanje ne plaćamo. Nalaz ipak može da se razlikuje ako jedan alat proverava opoziv ili koristi drugu listu poverenja, a drugi ne. Otvoren standard ne znači da potpis svako može da falsifikuje: za to je potreban tajni ključ potpisnika.

**Da li Adobe Inspect i c2patool proveravaju da li je sertifikat opozvan?** Ne sami od sebe, jer standard to ne traži. U radu iz aprila 2026. Adobe Inspect je potpis sa opozvanim Nikonovim sertifikatom prikazao kao ispravan. U alatu c2patool ta provera postoji, ali se uključuje u podešavanjima. Zato je za svaki važan potpis uključimo. Opozvan znači da je izdavalac javio da sertifikat više ne važi, na primer zato što je ključ ukraden.

**Koja je razlika između liste poverenja, lanca poverenja i lanca čuvanja dokaza?** Lista poverenja je spisak izdavalaca kojima unapred verujemo. Svaki od njih je jedno sidro poverenja. Lanac poverenja je put od onoga ko je potpisao do nekog sa tog spiska. Oba govore da li potpisu verujemo. Lanac čuvanja dokaza je nešto drugo: zapis o tome ko je, kada i čime kod nas radio sa fajlom.

**Da li PDQ prepoznaje snimak ekrana?** Probali smo na 14 slika. Snimak ekrana sa crnim trakama iznad i ispod slike nije prepoznao nijednom. Slike koje smo samo smanjili i kompresovali prepoznao je u 13 od 14 slučajeva. Čist snimak ekrana, bez traka, blizak je tome, ali ga nismo posebno merili. Kada nismo sigurni, koristimo InVID i TinEye.

**Po čemu se SHA-256 razlikuje od perceptivnog heša?** SHA-256 iz celog fajla izračuna jedan dugačak broj, njegov otisak. Promeni li se i jedan bajt, otisak je potpuno drugačiji. Zato pokazuje da li je fajl isti, i koristimo ga u lancu čuvanja dokaza. Perceptivni heš se računa iz izgleda slike, pa ostane skoro isti kad se slika smanji ili kompresuje. Zato pokazuje da li je slika ista, i koristimo ga za traženje u arhivi.

**Ko bira ključne kadrove iz videa?** InVID ih izdvoji sam: podeli video na delove i iz njih uzme slike. Mi zatim biramo koju ćemo da pošaljemo na pretragu.

**Može li da vara i potpis?** Može. Nikon je 2025. opozvao sertifikate za model Z6III jer je greška dozvoljavala da fotoaparat potpiše i sliku koju nije snimio. Može da se slika i ekran. Potpis kaže ko je potpisao, a ne da je prizor istinit.

**Koja je razlika između potpisa i žiga?** Potpis je kao pečat na koverti: piše čiji je i vidi se da li je koverta otvarana, ali ga nema kad se koverta baci. Tako i potpis nestane kad mreža obriše podatke uz sliku. Žig je kao vodeni znak u papiru: ne vidi se odmah i ostaje u samoj slici, dok ga obrada ne ošteti. Naš potpis možemo da stavimo samo mi, a otvoreni žig može svako. Zato potpis dokazuje, a žig pomaže da kopiju nađemo.

**Šta su stariji i naučeni žig na slajdu 11?** To su dva otvorena žiga iz iste biblioteke. Stariji, dwtDct, upisuje se formulom, a naučeni, rivaGan, upisuje neuronska mreža. Nijedan od njih nije SynthID. Služe samo da pokažu da žig može da nestane i običnom obradom, pa „žig nije nađen“ ne znači „slika je stvarna“.

**Zašto dokumentacija tvrdi da žig preživljava JPEG, a u probi nije?** Zavisi od toga kako JPEG čuva boju. Sa punom bojom (4:4:4) žig je u probi prepoznat na pet od petnaest fotografija, a sa uobičajenim zapisom (4:2:0) ni na jednoj. To je mala proba, ali je dovoljna da pokaže da se tvrdnja iz dokumentacije proverava na sopstvenoj obradi.

**Šta je marching cubes i zašto brojimo susede?** To je postupak koji iz popunjenog prostora napravi mesh. Koriste ga i generatori 3D modela i programi za skeniranje. Posle njega tačke imaju različit broj suseda, u našoj probi od četiri do devet, a u ručno napravljenom meshu svaka ima šest. To je trag postupka, a ne dokaz da je model napravio AI.

**Šta tačno rade Geomagic i PolyWorks?** Porede skeniran deo sa nacrtom i pokažu gde i koliko odstupa. Fabrika tako proverava da li je deo dobro napravljen. Na pitanje da li je model napravio AI taj izveštaj ne odgovara, pa nam ne trebaju.

**Zašto je detektor tek četvrti, kad može odmah da se pokrene?** Program može odmah da pokrene sve. Slojevi samo kažu kojim redom gledamo nalaze i čemu više verujemo. Dokaz gledamo prvi, a ocena detektora je važna tek kad dokaza nema.

**Po čemu se spajanje nalaza razlikuje od agregacije dokaza?** Agregacija spaja delove jednog primerka u istoj proveri, na primer ocene isečaka jedne fotografije. Spajanje nalaza povezuje različite provere celog primerka, na primer potpis, žig i ocenu detektora.
