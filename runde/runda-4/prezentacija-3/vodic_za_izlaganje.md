# Vodič za izlaganje: zaobilaženje žiga u tekstu i slikama

18 slajdova, okvirni plan 16 min 50 s. Ostavljen je prostor do 20 minuta za prelaze i pitanja.

Ovo je predlog govora. Beleške i izvori nalaze se i u PowerPoint datoteci. Primeri na srpskom i brojke za računanje su ilustracije. Tekstualni eksperiment koristi lokalni model sa SynthID-Text-om, a slikovni rezultati potiču iz posebnih objava o Googleovoj proveri.

## 1. Zaobilaženje SynthID žiga

Okvirno vreme: 20 s.

Kolega je objasnio kako SynthID označava tekst i slike. Sada pratimo po jedan način zaobilaženja njihove provere. Za tekst menjamo način izražavanja, a za sliku menjamo njen brojčani zapis uz ograničeno kvarenje izgleda.

Tekstualni deo oslanja se na ETH-ovo ispitivanje SynthID-Text-a na lokalnom modelu i na DIPPER kao alat. Za slike pratimo UnMarker i rezultate protiv Googleove provere. To su različiti eksperimenti. Brojeve ne predstavljamo kao direktno poređenje pobednika.

## 2. Dva materijala iz istog izveštaja

Okvirno vreme: 35 s.

Vidik prima tekst o nevremenu i fotografiju drveća palog na automobile. To je slučaj naloga „meštanin“ iz kolegine prezentacije. U našem ogledu čuvamo početne kopije sa potvrđenim žigom i pravimo radne kopije za proveru otpornosti.

Za tekst koristimo preformulisanje. Za sliku koristimo UnMarker. Prikazi Vidika su ilustracije. Za tekst čuvamo značenje i činjenice iz izvora, za sliku prepoznatljivost scene. G-vrednosti, turnir i naučeni žig već su predznanje, pa ih ne definišem ponovo.

## 3. Napad bez upita

Okvirno vreme: 50 s.

Zamislite da posle svake izmene pitamo detektor da li još vidi žig. Takvi odgovori bi mogli da vode sledeći korak. Ovde biramo postupke koji takvu petlju ne zahtevaju. Napadač može da računa ili koristi drugi model, a da ne poziva ciljni detektor.

Kod teksta predstavljam osnovni napad samostalnim preformulisanjem. ETH opisuje i jači napad potpomognut učenjem obrasca žiga, ali ga ovde ne obrađujemo. UnMarker takođe ne koristi povratnu informaciju ciljnog detektora. Istraživač ipak mora da proveri gotov izlaz da bi izmerio uspeh.

## 4. Parafraziranje

Okvirno vreme: 75 s.

Parafrazer je sistem koji izvršava preformulisanje. DIPPER je konkretan model za taj zadatak. U referentnom ETH ispitivanju Llama2-7B sa SynthID-Text-om pravi označeni tekst, DIPPER-11B ga preformuliše, a lokalni detektor proverava žig. Napad ne dobija ključ koji provera koristi. Nalog „meštanin“ može da preformuliše izveštaj pre slanja. U primeru ostaju isti grad, uzrok i broj stabala, ali se reči i njihov redosled razlikuju. To je željeni rezultat parafraziranja.

Promena tri stabla u pet nije verna parafraza. Samo zamena ponekog sinonima takođe ne mora dovoljno oslabiti žig. DIPPER može da obrađuje duže odlomke i kontroliše jačinu preformulisanja. Naši srpski primeri služe za objašnjenje i nisu izlazi iz objavljenog engleskog eksperimenta.

## 5. Novi tokeni menjaju obrazac žiga

Okvirno vreme: 60 s.

Iz kolegine prezentacije znamo da g-vrednost zavisi od ključa, tekućeg tokena, poslednjih nekoliko tokena i sloja turnira. Originalni tekst nastao je izborima koji favorizuju povoljne g-vrednosti. To stvara statistički trag.

Kada parafrazer promeni reči i njihov redosled, menja i lokalne kontekste. Detektor na preformulisanom tekstu zato računa druge g-vrednosti, koje više ne moraju pokazivati stari obrazac. Na slajdu su reči radi čitljivosti. Prava tokenizacija može ih drugačije podeliti. Ne tvrdimo da svaka parafraza uklanja žig ili da je svaka nova ocena tačno 0,5.

## 6. Semantička sličnost

Okvirno vreme: 60 s.

Semantički ovde znači u vezi sa značenjem. Dve rečenice mogu koristiti različite reči, a opisivati istu situaciju. Takvo poređenje nam treba da napad ne bi bio samo brisanje ili zamena celog izveštaja nepovezanim sadržajem.

Automatske mere mogu porediti vektore obeležja tekstova, što je pojam iz postojeće baze. ETH pri oceni preformulisanja koristi P-SP, koji poredi tekstualne vektore kosinusnom sličnošću. Sledeći slajd objašnjava tu meru. Sam visok rezultat ne garantuje očuvanje svakog broja, imena ili negacije.

## 7. Kosinusna sličnost

Okvirno vreme: 60 s.

Vektore zamislite kao strelice iz iste početne tačke. Posmatramo ugao između njih. Kada pokazuju u istom smeru, kosinus je jedan. Pod pravim uglom je nula, a pri suprotnim smerovima minus jedan. Dužina strelice sama po sebi ne menja ovu sličnost.

Na crtežu su dva didaktička vektora sa po dve komponente, oba dužine jedan, pa je rezultat 0,8. To nisu izmereni embedding vektori srpskih rečenica. U P-SP modelu tekstualni prikaz nastaje prosekom naučenih vektora delova reči, a par tekstova se poredi kosinusnom sličnošću. Viši rezultat podržava procenu bliskosti značenja u tom modelu, uz proveru važnih detalja. Sama negativna ocena ne znači da rečenice tvrde logičke suprotnosti. Za nulti vektor ova mera nije definisana.

## 8. Šta je pokazao tekstualni eksperiment

Okvirno vreme: 75 s.

ETH-ov izveštaj iz decembra 2024. navodi uspeh iznad 90 procenata za preformulisanje u ispitanom SynthID-Text podešavanju, i bez prethodnog učenja obrasca žiga. Predstavljamo taj osnovni napad. Još veći rezultat uz dodatni napad nije naš drugi metod.

Generator je Llama2-7B sa SynthID-Text-om, a parafrazer DIPPER-11B. Tekstovi imaju prosečno oko hiljadu tokena pre i devetsto posle preformulisanja. Uspeh traži dobru parafrazu prema P-SP meri i negativan nalaz pri ciljnoj stopi lažno pozitivnih nalaza 0,1%. To ne dokazuje isti uspeh na današnjoj internoj Googleovoj proveri tekstova iz Geminija. Rad o DIPPER-u je iz 2023, dok je konkretan SynthID test naknadno ETH-ovo ispitivanje iz 2024.

## 9. UnMarker spaja tri vrste obrade

Okvirno vreme: 70 s.

Prelazimo sa izveštaja na fotografiju. UnMarker traži promene koje narušavaju signal žiga, a ograničava promenu izgleda. U punom CHL postupku kombinuje blago centralno isecanje, direktne promene piksela i optimizovane filtere.

Prva faza remeti prostorni raspored. Direktne promene povećavaju razliku Furijeovih koeficijenata. Filteri omogućavaju usklađene promene susednih piksela koje zahvataju sporije promene slike. Pri tome se koriste lokalni proseci i medijane. Objasniću svrhu tih delova, bez izvođenja svih formula. Hipotezu autora o nosaču žiga ne predstavljamo kao dokaz o svim mogućim žigovima niti kao otkrivenu tajnu strukturu SynthID-a.

## 10. Perceptivno rastojanje

Okvirno vreme: 60 s.

Bez zahteva za kvalitetom bilo bi lako uništiti sliku i zajedno sa njom tragove. Koristan napad treba da sačuva upotrebljiv sadržaj. Zato se meri razlika početne slike i kandidata.

Perceptivne mere poput LPIPS koriste obeležja iz mreže i pokušavaju da prate ljudsko opažanje. UnMarker ih koristi kao ograničenje, uz dodatne uslove. Mali rezultat ne garantuje da niko neće primetiti oštećenje. Zato se gledaju i izlazne slike. Ovo je slična uloga kao kontrola značenja kod teksta, ali meri drugi aspekt sadržaja.

## 11. Budžet izmene

Okvirno vreme: 40 s.

Prethodni pojam daje meru razlike dve slike. Budžet određuje koliko te razlike dopuštamo. Time objašnjavamo zašto napad ne može slobodno da izbriše celu sliku kako bi uklonio žig. Brojevi na slajdu su izmišljeni radi računanja, bez univerzalnog LPIPS praga.

UnMarker traži izmene unutar granica vezanih za izgled, a u nekim fazama dodaje i ograničenje razlike piksela. Prekoračenje u optimizaciji izaziva kaznu koja vodi dalju pretragu. Ovo ograničenje se proverava prema početnoj slici. Prag odluke detektora ima drugu ulogu: iz ocene određuje nalaz žiga. Veći budžet proširuje dozvoljene izmene, bez garancije uspeha napada ili nevidljivosti oštećenja.

## 12. Spektralni gubitak

Okvirno vreme: 65 s.

Frekvencijski prikaz iz prethodne baze opisuje sitne brze prelaze i sporije prostorne promene. Napad koristi razliku početne i izmenjene slike kao cilj pretrage, pošto nema ocenu ciljnog detektora.

Direct Fourier Loss sabira apsolutne vrednosti razlika kompleksnih Furijeovih koeficijenata. To nije samo razlika amplituda. Veće frekvencijsko odstupanje treba uskladiti sa malom promenom izgleda. Za fazu filtera rad dodatno koristi razlike lokalnih proseka i približavanje lokalnim medijanama. Samo iz porasta ove funkcije ne znamo da li je žig zaobiđen, pa rezultat merimo na kraju.

## 13. Optimizabilni filter

Okvirno vreme: 65 s.

Filter koristi piksel i njegove susede. Svaki dobije težinu. U ilustraciji računamo 50 puta 0,6 plus 60 puta 0,3 plus 200 puta 0,1 i dobijamo 68. Time se vidi da udaljeniji broj po vrednosti ne mora snažno uticati na rezultat.

UnMarker može da koristi druge težine na drugim lokacijama. Traži ih za konkretnu sliku i cilj napada. Susedne piksele zato menja usklađeno. Ne trenira SynthID detektor i ne mora znati njegove parametre. Sledeći pojam objašnjava kako se čuvaju jasne granice objekata.

## 14. Filtriranje uz očuvanje ivica

Okvirno vreme: 55 s.

Ako običan prosek pomeša tamni automobil i svetlu okolinu, dobijamo siv prelaz preko njegove granice. Primer 50, 52 i 200 daje običan prosek oko 100,7. Kada svetli sused dobije mali uticaj, rezultat ostaje bliži tamnom delu.

Sa ilustrativnim težinama 0,45, 0,50 i 0,05 rezultat je 58,5. U UnMarker-u dodatne težine na osnovu razlike boja ograničavaju lokalna oštećenja, dok optimizacija bira prostorne težine. Ova zaštita je deo šireg postupka. Sama primena običnog filtera sa očuvanjem ivica ne predstavlja ceo UnMarker.

## 15. Stopa uspeha napada

Okvirno vreme: 60 s.

Naše tačke prikazuju ilustraciju sa dvadeset početno pozitivnih slika. Ako šesnaest dobije negativan nalaz, uspeh je osamdeset procenata u tom konkretnom skupu. Podaci su izmišljeni radi računanja i ne predstavljaju SynthID rezultat.

Pravilo uspeha mora biti jasno. ETH-ova tekstualna mera traži i dobru parafrazu, dok stopa za sliku može brojati negativne nalaze uz odvojenu ocenu kvaliteta. Takve brojke ne poređujemo kao da imaju isti protokol. Neodređene nalaze prikazujemo zasebno. Uništen izlaz može izbeći detekciju, a ipak ne biti koristan napad.

## 16. Rezultati UnMarker-a zavise od testa

Okvirno vreme: 70 s.

Prvi navod je naknadna objava autora UnMarker-a: prijavljuju 79% uspeha na SynthID-u, koristeći Imagen i proveru preko Vertex AI SDK-a. Google DeepMind osporava stopu u izjavi prenetoj u IEEE Spectrum-u. To je odvojeno od originalne tabele sedam drugih žigova iz rada.

Drugi navod je kasniji rad MarkNull iz 2026. Njegovi autori testiraju više metoda na dvadeset Imagen-3 slika kroz Gemini fast mode. U njihovoj tabeli 4 i UnMarker dobija 100% uspeha. Ovde MarkNull citiramo kao izvor dodatnog testa istog napada, bez uvođenja trećeg postupka u prezentaciju. Uzorak je mali, a verzija, provera i kvalitet nisu isti kao u prvom navodu. Nema osnova za tvrdnju o univerzalnih 100%.

## 17. Šta Vidik proverava posle napada

Okvirno vreme: 60 s.

Tekstualni napad menja formulacije, pa procenjujemo sličnost značenja i proveravamo važne podatke. Slikovni napad menja brojčani zapis, pa čuvamo izgled i važne detalje. Oba proveravamo na sadržaju poznatog porekla i odvajamo broj uspeha od kvaliteta izlaza.

Vidik može da traži izvorni fajl, druge izveštaje i snimke, proveru pošiljaoca i dodatne detektore. Preformulisan AI tekst i dalje je preformulisan AI tekst čak i ako konkretan žig nije otkriven. Verno prenošenje izmišljene vesti takođe ne potvrđuje da se događaj desio. Rezultate lokalnog SynthID-Text eksperimenta ne preslikavamo na trenutnu Googleovu internu proveru.

## 18. Kada žig prestane da se prepoznaje

Okvirno vreme: 30 s.

Preformulisanje bira nove reči i kontekste uz očuvanje značenja. UnMarker traži promene slike uz ograničenje njenog izgleda. Za oba postupka rezultat ima smisla tek uz opis eksperimenta i kriterijuma kvaliteta.

Pitanje za diskusiju: ako Vidik ne otkrije žig u pristiglom materijalu, koji sledeći dokaz traži pre objave? Time se vraćamo na problem baze: pouzdanu verifikaciju sadržaja u redakciji.
