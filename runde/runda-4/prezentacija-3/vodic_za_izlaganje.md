# Vodič za izlaganje: UnMarker i SynthID

18 slajdova, okvirni plan 17 min 0 s. Ostavljen je prostor do 20 minuta za prelaze i pitanja.

Ovo je predlog govora. Beleške i izvori nalaze se i u PowerPoint datoteci. Brojevi u objašnjavajućim primerima nisu izvršeni SynthID eksperimenti.

## 1. Kako je napadnut SynthID

Okvirno vreme: 20 s.

Kolega je objasnio kako SynthID označava sadržaj i kako se žig proverava. Ja nastavljam pitanjem: šta može da uradi napadač koji želi da žig više ne bude prepoznat, a da slika ostane upotrebljiva?

Pratićemo UnMarker. Njegov postupak proučavamo kroz deset novih pojmova. Završni deo razdvaja rezultate samog rada od naknadnog, osporenog rezultata za SynthID. Tema su slike, a ne probijanje tekstualnog žiga.

## 2. Fotografija iz prethodne prezentacije

Okvirno vreme: 45 s.

U prethodnoj prezentaciji pratili smo nalog „meštanin“. Njegova fotografija je snimljena ekranom i smanjena. Metapodatak je nestao, ali je žig preživeo. To je očekivano ponašanje sistema koji je treniran da podnese takve izmene.

Za ovu prezentaciju Vidik čuva kopiju sa potvrđenim žigom. Na radnoj kopiji ispitujemo napad. Početna i izmenjena slika treba da prikazuju istu scenu, ali cilj napada je drugačiji nalaz provere. Ovo je ilustrativan slučaj iz baze. Stvarne rezultate autora prikazaću odvojeno. Naučeni žig, poruku žiga i metapodatke ne definišem ponovo.

## 3. Deset novih pojmova povezuje postupak napada

Okvirno vreme: 25 s.

Prva grupa govori o tome šta napadač zna i gde postupak može da se primeni. Zatim razlikujemo signale koji opstaju u sitnim detaljima od onih povezanih sa strukturom slike.

Srednja grupa objašnjava kako se bira promena: želimo odstupanje u frekvencijskom prikazu, ali ograničavamo promenu izgleda. Filteri omogućavaju da susedne piksele menjamo zajedno. Na kraju preciziramo šta brojimo kao uspeh. Sve strelice na ovoj mapi predstavljaju veze u objašnjenju, a ne nove korake generisanja slike.

## 4. Univerzalni napad na žig

Okvirno vreme: 55 s.

Reč univerzalan ovde govori o više različitih šema žiga. Zamislite da nekoliko proizvođača označava slike različitim postupcima. Napadač želi jednu metodu obrade koju može da primeni bez otkrivanja tajne svakog od njih.

To ne znači da svim slikama dodaje iste brojeve. UnMarker za svaku sliku posebno traži promene, ali koristi isti princip i ne poznaje ciljni detektor. U literaturi postoji i drugačiji izraz, univerzalna perturbacija, za jednu istu promenu mnogih ulaza. To ovde nije značenje. Takođe, uspeh na testiranim šemama ne predstavlja dokaz da će svaki budući sistem biti savladan.

## 5. Napad bez upita

Okvirno vreme: 60 s.

Kod jednostavnog napada možemo zamisliti petlju: izmeni sliku, pitaj detektor, pa prema odgovoru izaberi sledeću izmenu. Napad bez upita nema taj kanal povratne informacije. Ne može da pita da li se približava uspehu.

Ipak, može mnogo da računa na svom računaru. Zna kakva je početna slika, vidi svakog kandidata i računa razliku njihovog izgleda i drugih osobina. Ta lokalna merenja vode optimizaciju. Kada je kandidat gotov, istraživač mora da ga proveri da bi znao rezultat eksperimenta. To je evaluacija. Ako bi taj odgovor vratio u pretragu i prema njemu nastavio da menja sliku, više ne bi poštovao ovo ograničenje.

## 6. Semantički žig

Okvirno vreme: 60 s.

Semantički ovde ne znači da poruka žiga ima neko smisleno značenje, na primer rečenicu o poplavi. Govorimo o tome koliko je signal žiga povezan sa izgledom i strukturom prikazanog sadržaja.

U podeli koju koriste autori UnMarker-a, neki žigovi ostavljaju trag koji može da zahvati krupnije, sporije promene u slici. Zato uklanjanje sitnog šuma nije dovoljno. Oni kao primere razmatraju StegaStamp i Tree-Ring. Naučeni žig iz kolegine prezentacije je druga osa podele: kaže da su ugradnju i proveru naučile mreže. Iz samog naziva SynthID ne saznajemo tačan unutrašnji signal. To napadaču ostaje nepoznato.

## 7. Adverzarijalna perturbacija

Okvirno vreme: 55 s.

Perturbacija jednostavno znači promenu ulaza. Adverzarijalna je zato što je napadač bira sa određenom namerom. Na primer, varalica ne menja nasumično zapisnik kocke, nego baš jednu šesticu koja pravi razliku između prihvatanja i odbijanja.

Kod slike δ predstavlja čitav niz promena piksela. Ne mora svaka promena biti ista, niti napadač mora unapred znati koji piksel nosi žig. Važno je da se promene biraju prema cilju, uz ograničenje prihvatljivog oštećenja. Slučajan šum telefona zbog toga nije adverzarijalna perturbacija. U nastavku ćemo videti kako UnMarker bira δ i bez pristupa detektoru.

## 8. Perceptivno rastojanje

Okvirno vreme: 65 s.

Ako samo saberemo razlike svih piksela, ne dobijamo uvek dobru procenu izgleda. Blago posvetljivanje menja mnogo piksela, a scena ostaje jasna. Druga izmena može pokvariti važan mali detalj iako je ukupan broj promenjenih piksela manji.

Perceptivna mera pokušava da to bolje prati. LPIPS poredi obeležja koja mreža izvuče iz dve slike. Manje rastojanje obično znači sličniji izgled prema toj konkretnoj meri. UnMarker koristi takva rastojanja da ograniči oštećenje, uz dodatna ograničenja. Ovo nije ocena da li je slika generisana. Takođe nije nepogrešiv ljudski sud: malu vrednost treba dopuniti vizuelnom proverom, naročito važnih detalja.

## 9. Spektralni gubitak

Okvirno vreme: 70 s.

Frekvencijski domen već poznajemo: sitni brzi prelazi i sporije promene opisuju se različitim frekvencijama. Ne uvodim ponovo amplitudu i fazu, jer ih postojeća beleška već objašnjava.

Novi pojam je funkcija kojom merimo koliko se prikazi dve slike razlikuju. U jednoj fazi UnMarker koristi Direct Fourier Loss. On oduzima kompleksne Furijeove koeficijente, računa apsolutne vrednosti razlika i sabira ih. Nije samo razlika amplituda. Napad pokušava da ovo odstupanje poveća, dok perceptivna mera ograničava promenu izgleda. To je zamena za nedostupnu ocenu detektora. Veći DFL sam ne dokazuje da je žig uklonjen. Za niže frekvencije potrebni su i drugačiji ciljevi i filteri.

## 10. Optimizabilni filter

Okvirno vreme: 75 s.

Filter novu vrednost piksela računa iz njega i njegovih suseda. Težina kaže koliko koji sused utiče. Na skici su vrednosti 50, 60 i 200. Sa težinama 0,6, 0,3 i 0,1 rezultat je 68. To su ilustrativni brojevi koji pokazuju operaciju.

Kod običnog filtera isti obrazac težina često prelazi preko cele slike. Ovde svaka lokacija može dobiti svoje težine. Optimizacija ih traži tako da naruši signal žiga, a sačuva izgled. U niskofrekvencijskoj fazi to omogućava usklađene promene susedstva. Ovo ne znači da napadač trenira ili poznaje SynthID detektor. Podešava samo obradu slike koju poseduje.

## 11. Filtriranje uz očuvanje ivica

Okvirno vreme: 55 s.

Ako tamni automobil i svetlu okolinu samo usrednjimo, preko njihove granice dobijamo siv prelaz i gubimo obris. Filter sa očuvanjem ivica pokušava da umanji takvo mešanje.

U bilateralnom pristupu sused može biti prostorno blizu, a ipak imati mali uticaj jer se mnogo razlikuje po boji. UnMarker takođe koristi dodatni faktor vezan za boju referentne slike, uz optimizovane prostorne težine. Time pokušava da sačuva veoma važne granice. Očuvanje ivica i optimizabilnost nisu isto: prvo opisuje ponašanje filtera, drugo kako dobija težine. Samo uključivanje običnog pametnijeg zamućenja nije dovoljno da dobijemo postupak i rezultate iz rada.

## 12. Usrednjavanje po blokovima

Okvirno vreme: 65 s.

Usrednjavanje po blokovima je jednostavna operacija. Četiri vrednosti 40, 44, 48 i 52 predstavljamo prosekom 46. Posle izmene 44, 48, 52 i 56 daju prosek 50. Razlika tih sažetaka je 4.

UnMarker poredi ovakve lokalne proseke kroz Mean Pool Loss. To pomaže da promene zahvate grupe piksela, a ne samo izolovane tačkice. Ipak, sam MPL ne opisuje celu niskofrekvencijsku fazu. Postoji i dodatna funkcija koja približava piksele lokalnim medijanama i podstiče zaglađivanje. Uz filtere i perceptivno ograničenje ti delovi rade zajedno. Na skici su blokovi 2×2 samo radi čitljivosti. Rad koristi 5×5.

## 13. UnMarker spaja tri vrste obrade

Okvirno vreme: 70 s.

Sada možemo spojiti priču. U konfiguraciji CHL iz rada C je blago centralno isecanje. Njime se mogu oslabiti prostorno osetljivi tragovi i olakšati ostatak napada. Autori u tom eksperimentu koriste 10% centralnog isecanja.

H je faza u kojoj direktno menjaju piksele prema DFL cilju, uz ograničavanje promene izgleda. L koristi optimizabilne filtere i ciljeve lokalnih proseka i medijana za usklađenije promene. Potpuni postupak pokriva različite osobine testiranih žigova. To nije prikaz unutrašnjeg algoritma SynthID-a. To je algoritam napadača, koji polazi samo od slike i svojih ciljeva. Ne rekonstruiše tajni ključ i ne traži tačan skriveni obrazac.

## 14. Stopa uspeha napada

Okvirno vreme: 65 s.

Broj uspeha ima smisla samo ako znamo šta brojimo i nad kojim skupom. Ovde uzimamo fotografije za koje je žig pre napada bio potvrđen. Ako od njih dvadeset šesnaest posle napada dobije negativan nalaz, imamo osamdeset procenata uspeha u tom eksperimentu.

Primer je izmišljen za objašnjenje metrike. Ako slika nije bila prepoznata ni pre napada, ne pripisujemo njeno propuštanje toj izmeni. Kod binarne provere i svih početno pozitivnih slika stopa uspeha je jedan minus stopa otkrivanja posle obrade. Kod tri ishoda neodređeni nalaz ne smemo prećutno pretvoriti u negativan. Odvojeno proveravamo i kvalitet: uništena slika može zaobići proveru, a da napadaču praktično ništa ne vredi.

## 15. U radu opada detekcija sedam testiranih šema

Okvirno vreme: 70 s.

Ovo je tabela iz rada, tačnije izabrana kolona detekcije iz tabele 2. Za svaku šemu autori proveravaju sto nasumičnih slika. Pre napada detekcija je sto procenata. Posle pune CHL obrade ostaje između nula i četrdeset tri procenta, zavisno od šeme.

Pogledajte posebno StegaStamp i Tree-Ring. Visokofrekvencijski deo sa isecanjem ostavlja StegaStamp na sto procenata detekcije, a Tree-Ring na devedeset devet. Kompletan napad spušta njihove rezultate na četrdeset tri i četrdeset procenata. To objašnjava zašto je uvedena i druga faza. Prikazana stopa detekcije nije ukupna tačnost klasifikatora niti stopa lažno pozitivnih nalaza. SynthID se ne nalazi među ovih sedam redova.

## 16. Za SynthID autori prijavljuju 79% uspeha

Okvirno vreme: 80 s.

Sada prelazimo na SynthID, odvojeno od prethodne tabele. Autori su u svom repozitorijumu naknadno naveli eksperiment sa Imagen slikama i proverom preko Vertex AI SDK-a. Tvrde da je detekcija pala sa približno sto na približno dvadeset jedan procenat, što nazivaju stopom uspeha od sedamdeset devet procenata.

Google DeepMind je, prema dopuni IEEE Spectrum članka od petnaestog avgusta 2025, osporio taj broj i naveo znatno manji uspeh u svojoj proveri. Zato prikazujemo čija je tvrdnja, kojim kanalom je testirana i da je osporena. Iz kratkog README navoda ne izmišljamo veličinu uzorka niti pretpostavljamo istu verziju kao danas. Priznanje ranjivosti ili nagrada takođe samo po sebi ne potvrđuje baš taj procenat. Ovo nije dokaz da je svaka verzija SynthID-a trajno savladana.

## 17. Kako Vidik koristi nalaz posle mogućeg napada

Okvirno vreme: 55 s.

Za Vidik je najvažnija posledica da negativan nalaz provere nije potvrda ljudskog porekla fotografije. Slika možda nema podržani žig, žig je oslabljen ili napadnut, ili sistem nema dovoljno pouzdan signal. Neodređen nalaz takođe čuvamo kao poseban ishod.

To vraća ulogu drugih izvora dokaza: izvorni fajl, poređenje sa arhivom, drugi snimci događaja i detekcija bez žiga. Prva prezentacija runde objasnila je i kaskadu, pa ručna provera može biti njen sporiji deo. Ne uvodimo te pojmove ponovo. Ovi rezultati govore o testiranim slikama. Ne prenosimo ih na tekst, audio, svaku noviju verziju ili sve buduće žigove.

## 18. Šta smo naučili iz napada

Okvirno vreme: 30 s.

Glavna ideja je da napadač može da cilja osobine koje nose signal provere, čak i kada ne zna ključ i ne dobija odgovore detektora tokom obrade. UnMarker to radi spajanjem spektralnog cilja, filtera i kontrole izgleda.

Druga poruka je način čitanja rezultata: tražimo početni skup, konfiguraciju, kvalitet izlaza i izvor brojke. Za diskusiju možemo pitati koliko oštećenja slike bi Vidik smatrao prihvatljivim i šta je potrebno za nezavisno ponavljanje SynthID eksperimenta. Time nastavljamo priču o proveri porekla, umesto da negativan nalaz proglasimo konačnim dokazom.
