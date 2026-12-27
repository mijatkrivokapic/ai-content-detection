# Izvori i granice rezultata

Pristupljeno od 22. do 27. decembra 2026. Primeri sa Kockom i Vidikom su izmišljeni. Brojevi desno na slajdu 18 su ilustracija. Polja „U budućnosti“ su pretpostavke prezentera, a ne nalaz iz izvora.

## Stanje krajem 2026. (polja „Danas“)

- Lumethic, [koji telefoni potpisuju slike](https://www.lumethic.com/en/articles/smartphones-c2pa-content-credentials), ažurirano 26. 12. 2026: Pixel 10 i 11 potpisuju svaku sliku, Samsung samo slike menjane AI alatima, a iPhone ne koristi C2PA. Pročitan izvod.
- Archive London, [pregled za foto-arhive](https://archive.london/journal/c2pa-content-credentials-for-photo-archives/), 17. 11. 2026: većina slika u opticaju nema potpisan metapodatak. Pročitan izvod.
- Pixel, avgust 2026: [Tech AI Wire](https://techaiwire.com/articles/c2pa-photo-credentials-broken-android/) i [AI Bacon](https://aibacon.net/posts/c2pa-android-broken-pixel-camera-assurance-level-2-strongbox-wontfix.html). Istraživač D. Buchanan je, uz potpunu kontrolu nad telefonom, dobio ispravan potpis na generisanoj slici. Ključ nije izvučen, a Google je odgovorio da propust ne može da ispravi. Pročitani izvodi; [originalni tekst](https://www.da.vidbuchanan.co.uk/blog/android-c2pa.html) nije pročitan.
- ImgKey, [C2PA Adoption Status](https://imgkey.com/c2pa-adoption-status/), 2026: nijedan veliki pregledač sam ne prikazuje metapodatke o poreklu. Pročitan izvod.
- E. Golaszewski i dr., [Verifying Provenance of Digital Media: Why the C2PA Specifications Fall Short](https://arxiv.org/abs/2604.24890), 2026: provera opoziva po standardu nije obavezna, a neki alati prihvataju i opozvane sertifikate. Pročitani sažetak i izvod.
- Cloud Security Alliance, [ATHR](https://labs.cloudsecurityalliance.org/research/csa-research-note-athr-ai-vishing-platform-20260419-csa-styl/), 19. 4. 2026, prema nalazu firme Abnormal Security. U istom alatu razgovor mogu da vode i ljudi. Nalaz potiče od jedne firme, koja prodaje zaštitu. Pročitan izvod.
- Google, [zaštita od lažnih poziva na Androidu](https://blog.google/security/android-fake-call-detection/), 2. 6. 2026, i [Tech Times](https://www.techtimes.com/articles/318493/20260616/android-june-2026-update-hits-samsung-phones-rcs-fake-call-detection-now-active.htm), 16. 6. 2026: telefon proverava da li poziv dolazi sa telefona osobe iz imenika, a ne analizira glas. Pročitani izvodi.
- BigGo Finance, [detekcija prevarnih poziva u Južnoj Koreji](https://finance.biggo.com/news/zMwaUJwBe-PiouNmN7YF), 2026: aplikacija ixi-O tokom poziva traži i generisan glas. Pročitan izvod.
- [Benchmarking Audio Deepfake Detection Robustness in Real-world Communication Scenarios](https://arxiv.org/abs/2504.12423), 2025: detektori generisanog glasa slabije rade posle kompresije i gubitka paketa u pozivu. Pročitan izvod.
- L. Grohmann, F. A. Halle, M. Appel, [Deepfake! A Liar’s Dividend for Audiovisual Material](https://www.mcm.uni-wuerzburg.de/fileadmin/06110000/2026/Grohmann__Halle___Appel_2026__Preprint_.pdf), prihvaćeno za objavljivanje u časopisu Psychology of Popular Media, 2026: 182 ispitanika u Nemačkoj. Tvrdnja da je video lažan poređena je sa izvinjenjem, a merena je ocena sposobnosti političara, ne podrška. Pročitan izvod.
- TechCrunch, [Truecaller](https://techcrunch.com/2024/05/22/truecaller-partners-with-microsoft-to-let-its-ai-respond-to-calls-in-your-own-voice), 22. 5. 2024: asistent odgovara na pozive glasom vlasnika telefona. Pročitan izvod.
- NewsGuard, [saopštenje](https://newsguardtech.com/press/newsguard-launches-real-time-ai-content-farm-detection-datastream-to-counter-onslaught-of-ai-slop-in-news), 12. 3. 2026: 3006 portala. Pročitan izvod.
- Rest of World, [World ID](https://restofworld.org/2026/sam-altman-worldcoin-zoom-tinder-partnerships/), 27. 4. 2026: saradnja sa aplikacijama Tinder, Zoom i Docusign najavljena je 17. 4. 2026; popis zemalja u kojima je sistem zaustavljen ili pod istragom. Pročitan izvod.

## Granice detekcije

- V. S. Sadasivan i dr., [Can AI-Generated Text be Reliably Detected?](https://arxiv.org/abs/2303.11156), 2023. Dokaz se odnosi na tekst. Pročitan sažetak.
- S. Chakraborty i dr., [On the Possibilities of AI-Generated Text Detection](https://arxiv.org/abs/2304.04736), 2023, suprotan stav: detekcija je moguća dok se raspodele razlikuju, ali traži sve više primeraka što je model bolji. Pročitan sažetak.
- Račun na slajdu 4: bar 5 šestica u 10 bacanja; verovatnoća šestice 1/6, 1/2 i 1/5 daje 1,5%, 62,3% i 3,3%. Prvi broj, udeo poštenih kocki koje pravilo pogrešno proglasi nameštenim, nije napisan na slajdu. Prva dva broja već su u prezentaciji 3 runde 2; treći je nov. Stubići na grafiku su tačne binomne verovatnoće.
- C. Li i dr., [Bridging the Gap Between Ideal and Real-world Evaluation](https://arxiv.org/abs/2509.09172), ICCV 2025: posle ponovne digitalizacije 16 od 17 detektora lošije prepoznaje generisane slike. Ponovna digitalizacija obuhvata četiri postupka (skeniranje i slikanje odštampane slike, slikanje ekrana i slikanje projekcije), a rezultat je zbirni. Pročitan izvod.

## Potpis i sertifikati

- NIST CSRC Glossary, [trust anchor](https://csrc.nist.gov/glossary/term/trust_anchor): definicije iz SP 800-63-4, 800-57 i drugih. Pročitano.
- [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.txt), odeljci 3.2 i 3.3. Pročitan sažetak tih odeljaka.
- Content Authenticity Initiative, [Trust lists](https://opensource.contentauthenticity.org/docs/conformance/trust-lists). Pročitan izvod.
- C2PA, [Content Credentials, bela knjiga](https://c2pa.org/wp-content/uploads/sites/33/2025/10/content_credentials_wp_0925.pdf), 2025: provera ne utvrđuje da su podaci istiniti; preporuka da se uz potpis ugradi status sertifikata. Pročitano.
- N. Dufour i dr., [AMMeBa](https://arxiv.org/pdf/2405.11697), 2024, dodatak B.2: pojam potiče iz zaštite od kopiranja. Pročitano.

## Nikon Z6 III

- [heise online](https://heise.de/-10667707), septembar 2025: postupak i slika mopsa. Pročitano.
- [PetaPixel](https://petapixel.com/2025/09/22/nikon-cant-fully-solve-the-z6-iiis-c2pa-problems-alone/), 22. 9. 2025: povlačenje sertifikata i alati koji podrazumevano ne proveravaju opoziv. Pročitano.
- [Digital Camera World](https://www.digitalcameraworld.com/photography/photojournalism/nikon-revokes-all-c2pa-image-authenticity-certificates-after-major-vulnerability-exposed), 24. 9. 2025: propust je otkriven 4. septembra; povlačenje svih sertifikata. Pročitan izvod.
- Nikon, [saopštenje o verziji 2.00 za Z6 III](https://www.nikon.com/company/news/2025/0827_imaging_01/), 27. 8. 2025: tada je aparatu dodato potpisivanje po standardu C2PA. Pročitan izvod.
- Nije potvrđeno da li je usluga u međuvremenu ponovo pokrenuta, pa se to u prezentaciji ne tvrdi.

## Ljudi i prevare

- S. Barrington, E. A. Cooper, H. Farid, [People are poorly equipped to detect AI-powered voice clones](https://pmc.ncbi.nlm.nih.gov/articles/PMC11958761/), 2025. Oko 80% i oko 60% (procenti iz sažetka); 604 slušaoca, 220 govornika, snimci na engleskom, prosečno 5,37 s. Pročitani sažetak i metode.
- A. Diel i dr., [Human performance in detecting deepfakes](https://doi.org/10.1016/j.chbr.2024.100538), 2024: 55,54%, interval 48,87% do 62,10%, zbirno za zvuk, slike, tekst i video. Pročitan sažetak.
- K. J. Schiff, D. S. Schiff, N. S. Bueno, [The Liar’s Dividend](https://www.cambridge.org/core/journals/american-political-science-review/article/liars-dividend-can-politicians-claim-misinformation-to-evade-accountability/687FEE54DBD7ED0C96D72B26606AA073), 2024. 15 287 ispitanika, samo iz SAD. Izuzetak za video: studija 4, strategija okupljanja pristalica. Pročitan veći deo rada.
- S. Wineburg, S. McGrew, [Lateral Reading](https://www.hendrix.edu/uploadedFiles/Academics/Faculty_Resources/Teaching_and_Learning/EvaluatingDigitalInformation.pdf), 2017. Uzorak od 45 ljudi. Pročitan sažetak.
- NIST CSRC Glossary, [out of band](https://csrc.nist.gov/glossary/term/out_of_band), iz NISTIR 7711: poseban komunikacioni kanal. Uslov da je kanal poznat od ranije je naš dodatak. Pročitano.
- Lažiranje broja pozivaoca (caller ID spoofing), slajd 14: američki regulator [FCC](https://fcc.gov/spoofing); za Srbiju [Centar za sigurniji internet](https://csi.org.rs/vesti/spoofing-opasna-prevara-sa-laznim-pozivima-i-porukama) i [Novosti](https://www.novosti.rs/drustvo/vesti/1661703/javili-ste-nepoznat-broj-culi-samo-tisinu-iza-ovog-jezivog-poziva-krije-opasna-prevara), 2026. Pročitani izvodi.
- FBI IC3, [I-120324-PSA](https://www.ic3.gov/PSA/2024/PSA241203), 2024. Tajna reč se preporučuje za porodicu, a povratni poziv na samostalno pronađen broj za banke i organizacije. Primer sa kirijom na slajdu 14 je izmišljen; koraci prate ovaj savet i savete MUP-a, a čekanje do potvrde je naš dodatak. Pročitano.
- Arup: [CNN](https://www.cnn.com/2024/02/04/asia/deepfake-cfo-scam-hong-kong-intl-hnk/index.html), februar 2024: zaposleni je prvo posumnjao na lažni mejl, a prema policiji svi koje je video na pozivu bili su lažni. Ime firme je objavljeno kasnije: [Fortune](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/), maj 2024. Pročitan izvod.
- Upozorenje MUP-a, prema [Kuriru](https://www.kurir.rs/techvision/vesti/10107988/kako-prepoznati-telefonske-prevare), 19. 9. 2026. MUP opisuje lažnu nesreću i savetuje proveru; kloniranje glasa u tom članku dodaje redakcija Kurira, a ne MUP.

## Otisak prsta (samo u govoru uz slajd 7)

- P. Bontrager i dr., [DeepMasterPrints](https://arxiv.org/abs/1705.07386), 2018: generativna suparnička mreža trenirana na pravim otiscima, uz pretragu latentnog prostora, pravi otiske koji se poklapaju sa otiscima više osoba. Pročitan sažetak.

## Budućnost

- NIST, [SP 800-207](https://doi.org/10.6028/NIST.SP.800-207), 2020. Pročitani sažetak i odeljak 2.
- S. Adler i dr., [Personhood credentials](https://arxiv.org/abs/2408.07892), 2024. Pročitani sažetak, definicija i odeljak o zahtevima: najviše jedna potvrda po osobi kod svakog izdavaoca, i više izdavalaca.
- P. F. Michael i dr., [Noise-Coded Illumination](https://arxiv.org/abs/2507.23002), ACM Transactions on Graphics, 2025. Pročitani veći deo rada i izvod vesti sa Univerziteta Kornel. Radi samo za prostor sa kodiranim svetlom. Autori ne tvrde da je neprobojno: pokušaji da se kod proceni i oponaša obično ostavljaju tragove, a metod je posebno slab na izmene boje i osvetljenosti (odeljak 9.3.5).
- J. S. Park i dr., rad sa Stanforda, [arXiv:2411.10109](https://arxiv.org/abs/2411.10109), 2024: modeli 1052 odrasle osobe iz SAD, iz dvosatnih razgovora. Naslov i brojke u sažetku su kasnije promenjeni; sada piše da najbolja simulacija pogađa 72,8% odgovora, a da sami ljudi posle dve nedelje ponove 79,5% svojih. U izlaganju se zato kaže samo da odgovaraju slično. Pročitan sažetak.
- P. Pataranutaporn i dr., [Synthetic Human Memories](https://arxiv.org/abs/2409.08895), CHI 2025: 200 učesnika u četiri grupe, 2,05 puta više lažnih sećanja u grupi sa videom od izmenjene slike nego u kontrolnoj. Pročitan sažetak.
- J. Strecker, S. Mayer, K. Bektaş, [Personalized Reality](https://dl.gi.de/items/89eb4789-1778-49f7-87c6-884da15a6726/full), 2024, i nastavak [Connecting Personalized Realities](https://ceur-ws.org/Vol-4226/paper31.pdf), 2026, Univerzitet u Sankt Galenu: pojam personalizovane stvarnosti i rizik da ljudi izgube zajedničku sliku stvarnosti. Pročitan izvod.
- Četiri pretpostavke na slajdu 17 su procena prezentera, a ne nalaz iz izvora.

## Nazivi pojmova na srpskom

Provereno 26. decembra 2026. da se izraz koristi; pročitani su samo izvodi.

- „Nulto poverenje“: [vodič Kancelarije Saveta za nacionalnu bezbednost](https://nsa.gov.rs/extfile/sr/5082/Vodic_principi_ib_.pdf).
- „Lanac poverenja“: [srpska strana organizacije Let's Encrypt](https://letsencrypt.org/sr/certificates).
- „Opoziv sertifikata“: [dokument Računarskog centra Univerziteta u Beogradu](https://web.rcub.bg.ac.rs/~cbp/wp-content/uploads/2013/10/BPD106.pdf).
- „Dividenda lažova“: [naslov članka na portalu Magločistač](https://www.maglocistac.rs/drustvo/u-srbiji-i-zvanicno-legalizovana-tzv-dividenda-lazova-kao-legitiman-izvor-prihoda-politicara).
- „Analogna rupa“: [CARNet CERT, Upravljanje digitalnim pravima](https://www.cert.hr/15365/ccert-pubdoc-2007-10-207-2), 2007, odeljak 5.1.3 (na hrvatskom).
