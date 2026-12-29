# Izvori i granice rezultata

Pristupljeno 24. decembra 2026, a cene i dostupnost alata ponovo su provereni 27. decembra 2026. Izvori o delimično izmenjenim slikama i o opozivu sertifikata dodati su 28. decembra 2026. Uz svaki izvor piše šta je iz njega uzeto. Oznaka **preko prikaza** znači da je broj preuzet iz navedenog pregleda, a da originalni rad nije otvoren. Primeri sa Kockom i agencijom Vidik su didaktički.

## Polazište

[M. Joknić, Detekcija generisanog sadržaja za različite reprezentacije medija, runda 3, prezentacija 1](../../runda-3/prezentacija-1/runda-3-prezentacija-1.pdf). Uzeto: podela na osam reprezentacija, trag, žig i napad za svaku, i alati koje pominje. Broj suseda temena kao mogući trag u mreži poligona takođe potiče odatle.

## Po čemu biramo (slajdovi 4 do 6)

- [G. Lin i dr., Fit for Purpose? Deepfake Detection in the Real World, arXiv:2510.16556](https://arxiv.org/abs/2510.16556), tabela 4, Univerzitet Purdue. Uzeto: tačnost i stopa lažnih uzbuna komercijalnih alata na 232 slike i 173 snimka sa društvenih mreža. Autori navode da su im neki proizvođači dali probni pristup. Iz procenata sledi da je među slikama bilo oko 200 stvarnih i samo oko 30 generisanih, pa je ocena otkrivanja gruba, a ocena lažnih uzbuna pouzdanija.
- Grafikon na slajdu 4: 980 stvarnih fotografija puta stopa lažnih uzbuna iz te tabele. Najviše 27% dobija se kao 20 / (20 + 54), uz pretpostavku da alat otkrije svih 20 generisanih.
- T. Fawcett, An introduction to ROC analysis, Pattern Recognition Letters 27(8), 2006, str. 861–874. Uzeto: definicija preciznosti, odnosno prediktivne vrednosti.
- [Programs.com, AI Detector Accuracy Tracker](https://programs.com/resources/ai-detector-accuracy/), decembar 2026, **preko prikaza**: Copyleaks je otkrio 96,7% generisanih u studiji sa 120 rukopisa ([Villa i dr., 2026](https://doi.org/10.1186/s41073-026-00228-9)), a nijedan od 40 potpuno generisanih radova u studiji sa ukupno 160 tekstova ([Van Vlasselaer i dr., 2026](https://doi.org/10.1007/s40979-026-00226-w)). Iz drugog rada je i podatak da je Pangram otkrio 65%, a GPTZero nijedan.
- [NewsGuard, Leading AI Image Detection Tools Mislead Online Users, 8. maj 2026](https://www.newsguardtech.com/?p=33448). Uzeto: Hive i Sightengine bez greške na 15 stvarnih fotografija, AI or Not sa jednom. Brojevi za izmenjene slike (AI or Not 15 od 15 jakih izmena i 87% blagih, Sightengine 5 od 15) uzeti su **preko prikaza** na itechguides.com i techbloat.com.
- [Creative Commons BY-NC 4.0, pravni tekst](https://creativecommons.org/licenses/by-nc/4.0/legalcode), odeljak 1(i). Uzeto: značenje nekomercijalne upotrebe.
- [J. Ali, Abductive Corroboration of Probabilistic AI Models for Forensic Synthetic Media Detection, arXiv:2607.05434, 2026](https://arxiv.org/abs/2607.05434), Institut Alan Tjuring. Uzeto: Hive je otkrio 84% od 200 slika generatora GPT-Image-2 i nije optužio nijednu od 200 stvarnih fotografija (tabela IV); otvoreni detektor [Ateeqq](https://huggingface.co/Ateeqq/ai-vs-human-image-detector) optužio je 16,8% od 2.000 stvarnih fotografija (tabela III); ishod pravila „bar jedan“ i „bar dva“ od tri otvorena detektora na 4.000 slika (tabela VIII). Generisane slike su sa mreže X i njihovo poreklo nije dokazano potpisom.
- [S. N. Deshmukh i dr., VendorBench-100, arXiv:2607.06254, 2026](https://arxiv.org/abs/2607.06254) i [tabela rezultata u repozitorijumu](https://github.com/sharayu-20/vendorbench-100/blob/main/docs/RESULTS.md). Uzeto: 79 teških generisanih ili izmenjenih slika i 21 stvarna. Otkriveno: Neural Defend 98,7%, Reality Defender 83,5%, TruthScan 35,4%, Hive 30,4%, Sightengine 25,3%. Lažno optuženo od 21 stvarne: Neural Defend 3, Reality Defender 2, ostala tri nijedna, a otvoreni Ateeqq 20. Skup je mali i namerno težak. Rad nema izjavu o sukobu interesa.
- [TinEye, da li je besplatan](https://help.tineye.com/article/239-is-tineye-free-to-use). Uzeto: sajt je besplatan samo za nekomercijalnu upotrebu.
- „Najviše 1%“ na slajdu 5 računa se kao 1 − 0,05^(1/300), gornja granica sa pouzdanošću 95% kada na 300 primeraka nema nijedne greške. Za 30 primeraka isti račun daje oko 10%.
- Primer sa kockom na slajdu 4: od 10 nameštenih kocki pravilo „bar 4 šestice u 10 bacanja“ označi u proseku 8,3, a od 90 poštenih 6,3, pa je tačno 8,3 / 14,6, oko 57%. Na slajdu su brojevi zaokruženi.

## Tekst (slajd 7)

- [A. Anand i dr., Measuring, Localizing, and Reducing the AI-Like Writing Style of Post-Trained LLMs, arXiv:2605.30526, 2026](https://arxiv.org/abs/2605.30526), tabela 9. Uzeto: tačnost sedam detektora na istom testu, sa pet oblasti i osam porodica modela. Autori su sa univerziteta u Čikagu i Ilinoisu i iz instituta TTIC.
- Epoch AI, jul 2026, **preko prikaza** [guptadeepak.com](https://guptadeepak.com/tools/top-5-ai-content-detectors/). Uzeto: nijedna lažna optužba na 495 ljudskih tekstova za Pangram i GPTZero.
- Studija Univerziteta u Čikagu (B. Jabarian i A. Imas), **preko prikaza** [sounday.ai](https://sounday.ai/guides/best-ai-detectors/). Uzeto: GPTZero propušta oko polovinu teksta provučenog kroz alat za prepravljanje.
- Liste podržanih jezika: [Copyleaks](https://docs.copyleaks.com/reference/actions/miscellaneous/ai-detection-supported-languages) navodi srpski, a [GPTZero](https://support.gptzero.me/articles/1682612063-what-languages-does-gptzero-support) i [Pangram](https://www.pangram.com/knowledge-hub/what-languages-does-pangram-work-on) ne. GPTZero navodi hrvatski. Za Originality.ai lista nije proverena.

## Programski kod (slajd 8)

- [Git AI, README](https://github.com/git-ai-project/git-ai), licenca Apache 2.0. Uzeto: AI agenti sami prijavljuju redove koje su napisali; 14 podržanih agenata; zapis se čuva u belešci uz izmenu (Git Notes) i opstaje posle komandi merge, rebase i squash; preimenovanje fajla se ne prati. Da ne vidi kod nalepljen iz razgovora zaključeno je iz načina rada. Program nije pokretan. Primer na slajdu je izmišljen, po uzoru na prikaz iz dokumentacije.
- [Cursor Blame, dokumentacija](https://cursor.com/docs/integrations/cursor-blame). Uzeto: dostupan je samo u paketu Enterprise i prati izmene napravljene u programu Cursor.
- [AICD Bench, arXiv:2602.02079, 2026](https://arxiv.org/abs/2602.02079), **preko prikaza** [axonbuild.com](https://axonbuild.com/blog/how-to-tell-if-code-was-ai-generated/). Uzeto: dva miliona primera, devet jezika i namenski detektori ispod slučajnog pogađanja na zadatku čovek ili mašina. Odatle je i tvrdnja da Pangram ima 96,2% za kod duži od 40 redova.
- [Fast.io, pregled detektora koda](https://fast.io/resources/best-ai-code-detectors-2026/). Uzeto: Span, 95% uz 5% uzoraka bez odluke.

## Slika i izmenjen deo (slajdovi 9 i 10)

- Tabela Univerziteta Purdue, VendorBench-100, J. Ali i NewsGuard, navedeni gore. „Hive na tri od četiri testa nije optužio nijednu stvarnu sliku“: 0 od 15 (NewsGuard), 0 od 200 (J. Ali), 0 od 21 (VendorBench-100), ali 18,5% u testu Univerziteta Purdue.
- [Amped Software, Amped Authenticate](https://ampedsoftware.com/authenticate). Uzeto: analiza kompresije, kopiranih delova, senki i perspektive, prepoznavanje fotoaparata po šumu senzora (PRNU), otkrivanje generisanih slika i izveštaj za sud sa navedenim radom za svaki filter. Cena se dobija na upit. To su tvrdnje proizvođača. **Nezavisno poređenje u brojkama nije nađeno.**
- [Forensic Focus, prikaz alata Amped Authenticate](https://www.forensicfocus.com/?p=494438). Uzeto: više od 40 filtera.
- [S. Ren i dr., How well are open sourced AI-generated image detection models out-of-the-box, arXiv:2602.07814, 2026](https://arxiv.org/abs/2602.07814). Uzeto: Community Forensics je najbolji od 23 otvorena detektora, sa prosečnom tačnošću 75%, a na najnovijim komercijalnim generatorima pogađa 35–42%.
- [E. Nebioglu, E. Bilgiç i A. Popescu, AI-Generated Image Detectors Exploit Global Artifacts: Evidence from Inpainting Exchange, arXiv:2602.00192, 2026](https://arxiv.org/abs/2602.00192), tabela 1. Uzeto: kada AI izmeni deo slike, a pikseli van izmene se vrate iz originala, tačnost padne sa 91,4% na 54,8% kod alata Hive i sa 92,6% na 55,5% kod alata Sightengine. Slučajno pogađanje je 50%.
- [A Large-scale AI-generated Image Inpainting Benchmark, arXiv:2502.06593, 2025](https://arxiv.org/abs/2502.06593). Uzeto za odgovor u vodiču: poklapanje mape alata TruFor pre i posle dotreniravanja. Broj je iz prikaza rada u pretrazi, a pun tekst nije pročitan.
- [Hive, dokumentacija za slike i video](https://docs.thehive.ai/docs/ai-image-and-video-detection). Uzeto za odgovor u vodiču: uz ocenu navodi i model koji je najverovatnije napravio sliku.
- [Izvorni kod dodatka InVID-WeVerify](https://github.com/AFP-Medialab/verification-plugin), verzija 0.95. Uzeto: 16 forenzičkih filtera otvorenih za sve (6 za kompresiju, 3 za šum, 2 za kopirane delove, 2 naučena modela i 3 za ručni pregled), a TruFor, MMFusion, OMG-Fuser i Hiya samo za odobrene korisnike. Filtera za senke, perspektivu i prepoznavanje fotoaparata nema. Tabela sa sedam provera na slajdu 10 napravljena je poređenjem tog spiska sa stranicom alata Amped Authenticate.
- [SAFIRE](https://github.com/mjkwon2021/SAFIRE), README. Uzeto: od 5. avgusta 2026. kod je pod licencom Apache 2.0, a parametri pod CC BY 4.0.

## Žig u slici (slajd 11)

- [Google, objava o alatu SynthID Detector, 7. oktobar 2026](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/synth-id-ai-content/). Uzeto: javna dostupnost i provera slike, videa i zvuka.
- [Google, novosti u alatu SynthID Detector, 10. decembar 2026](https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector). Uzeto: uz žig se sada proverava i potpis C2PA, za sliku, video i zvuk; partneri su OpenAI, NVIDIA, Kakao, Apple i HeyGen. U objavi nije navedeno da alat pronalazi i potpis koji je obrisan iz fajla.
- J. Ali, arXiv:2607.05434, tabela I. Uzeto: žig SynthID nije nađen ni na jednoj od 200 stvarnih fotografija. Gornja granica sa pouzdanošću 95% je 1,83%.
- [Full Fact, 21. oktobar 2026](https://fullfact.org/toolkit/google-synthid-detector-flagging-apparently-real-images/). Uzeto: pet naizgled stvarnih fotografija na kojima se SynthID Detector oglasio, ispravka od 15. oktobra, posle koje je nalaz za njih „nesigurno“, i bar jedan sličan slučaj posle ispravke. Nije objavljeno koliko je fotografija ukupno provereno, pa se iz toga ne može izračunati stopa greške.
- [Digimarc, dodatak za pregledač](https://github.com/digimarc-corp/c2pa-content-credentials-extension), README. Uzeto: čita žig Digimarc i TrustMark. U dokumentaciji alata Digimarc, IMATAG i TrustMark nema podatka da čitaju žig SynthID.
- [invisible-watermark](https://github.com/ShieldMnt/invisible-watermark), README. Uzeto: tvrdnja da podrazumevani žig preživljava JPEG. Proba je pokazala da to zavisi od zapisa boje: sa punom bojom (4:4:4) i kvalitetom 75 prepoznato je 5 od 15 fotografija, a sa uobičajenim zapisom 4:2:0 nijedna. README navodi i da metode nisu robusne na promenu veličine i isecanje, pa su ti rezultati očekivani.

## Glas (slajd 12)

- Tabela Podonos od 29. oktobra 2026, prema [radu proizvođača Neural Defend, arXiv:2611.27215](https://arxiv.org/abs/2611.27215). Uzeto: tačnost 28 sistema na 4.524 snimka na engleskom. Prva dva mesta drži sistem ARCAS istog proizvođača, koji je svoje odgovore poslao sam, a treće deetech.ai sa 20 grešaka. Resemble je izabran jer je potvrđen i na drugim testovima. Hiya je odbila 2,3%, a Reality Defender 17,2% snimaka, pa njihova tačnost važi za ostatak.
- Tabela Speech DF Arena, prema [arXiv:2607.28351](https://arxiv.org/abs/2607.28351); opis tabele u [arXiv:2509.02859](https://arxiv.org/abs/2509.02859). Uzeto: prosečna jednaka stopa grešaka 2,57% za Resemble i 15,85% za XLSR-TCM, a za slajd 18 zbirna 12,7%, 2,1% i 32,8%.
- The New York Times, 25. februar 2026, **preko prikaza** u listu [The Star](https://www.thestar.com.my/tech/tech-news/2026/03/10/these-tools-say-they-can-spot-ai-fakes-do-they-really-work). Uzeto: za lažni zvuk najbolji su bili Sensity i Resemble.

## Video (slajd 13)

- Izazov francuskog Ministarstva odbrane 2026, prema [objavi pobednika](https://sightengine.com/detect-ai-generated-videos) i pregledu [fritz.ai](https://fritz.ai/best-ai-video-detectors/). Uzeto: AUC pet sistema na 40.000 snimaka. **Zvanična objava ministarstva nije nađena.**
- Lažne uzbune alata Hive na videu, 66%, uzete su iz tabele 4 rada arXiv:2510.16556.
- Prema pregledu fritz.ai, platforma Hive se od oktobra 2026. zove Deploy, a dodatak za pregledač zadržao je ime Hive.

## 3D (slajd 14)

- [J. Ye i dr., LOKI, arXiv:2410.09732, 2024](https://arxiv.org/abs/2410.09732), tabela 2. Uzeto: 72,0% za ljude, 72,3% za najbolji model i 50,5% za slučajno pogađanje na 3D modelima.
- [Hexagon, Geomagic Control X](https://nexus.hexagon.com/home/product/geomagic-control-x/) i [GoEngineer, poređenje programa](https://www.goengineer.com/en-us/blog/choosing-analysis-and-inspection-software). Uzeto: Geomagic Control X i PolyWorks Inspector porede sken sa CAD modelom i prave izveštaj o kontroli. Da ne utvrđuju da li je model generisan zaključeno je iz njihove namene.
- Izvorni kod: [Open3D](https://github.com/isl-org/Open3D) i [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2). Uzeto: oba koriste postupak marching cubes.

## Poreklo i ranija objava (slajdovi 15 i 16)

- [Adobe, CAI Soft Binding API](https://developer.adobe.com/cai-soft-binding-api/) i [uputstvo na uncrop.si](https://uncrop.si/guides/content-credentials-c2pa/). Uzeto: obrisan zapis može da se pronađe preko žiga ili otiska, ali samo ako je sačuvan u Adobe-ovom skladištu.
- C2PA Technical Specification 2.3 i [dokumentacija alata c2patool](https://github.com/contentauth/c2patool/blob/main/docs/usage.md). Uzeto: stanja „Valid“, „Trusted“ i „Invalid“ i lista poverenja. Poglavlje o modelu poverenja **nije provereno u punom tekstu**.
- [E. Golaszewski i dr., Verifying Provenance of Digital Media: Why the C2PA Specifications Fall Short, arXiv:2604.24890, 2026](https://arxiv.org/abs/2604.24890), slika 2 i odeljak o opozivu. Uzeto: standard proveru opoziva ne zahteva; Adobe Inspect je potpis sa opozvanim Nikonovim sertifikatom prikazao kao ispravan, a alat Verifieddit kao neispravan, pa ni ispravni alati ne daju uvek isti nalaz.
- [Podešavanja biblioteke c2pa-rs](https://opensource.contentauthenticity.org/docs/manifest/json-ref/settings-schema), na kojoj radi c2patool. Uzeto: provera opoziva preko mreže (`verify.ocsp_fetch`) podrazumevano je isključena, a uključuje se u fajlu sa podešavanjima (opcija `--settings`). [PetaPixel, 22. septembar 2025](https://petapixel.com/2025/09/22/nikon-cant-fully-solve-the-z6-iiis-c2pa-problems-alone/): kada se provera uključi, sporne Nikonove slike je ne prolaze.
- [Truepic, Lens SDK](https://truepic.com/capture). Uzeto: potpisivanje pri snimanju, na samom uređaju.
- TinEye: [cena za poslovnu upotrebu](https://blog.tineye.com/new-image-search-pricing/), 200 $ za 5.000 pretraga, odnosno 0,04 $ po pretrazi, i [uslovi za besplatnu upotrebu](https://help.tineye.com/article/239-is-tineye-free-to-use). Redosled od najstarijeg nalaza naveden je u [pregledu na codaone.ai](https://www.codaone.ai/tools/tineye).
- [Meta, PDQ](https://github.com/facebook/ThreatExchange/tree/main/pdq). Uzeto: heš od 256 bitova i preporučeni prag od 31 bita.
- Izvorni kod dodatka InVID-WeVerify. Uzeto: povratna pretraga preko servisa Google Lens, Bing, Yandex, TinEye i Baidu.
- [Bellingcat, opis dodatka InVID-WeVerify](https://bellingcat.gitbook.io/toolkit/more/all-tools/invid), pristupljeno 28. decembra 2026. Uzeto: ključne kadrove iz videa izdvaja sam alat, a korisnik bira šta će dalje da pretraži.

## Svoj sadržaj, održavanje i odluka (slajdovi 17 do 20)

- [R. San Roman i dr., Proactive Detection of Voice Cloning with Localized Watermarking, ICML 2024](https://arxiv.org/abs/2401.17264). Uzeto: AudioSeal pokazuje i deo snimka koji je ubačen.
- [AFP, proba tokom izbora u SAD 2024, preko CEPIC-a, 13. februar 2025](https://cepic.org/post/afp-successfully-tests-a-new-technology-to-verify-the-authenticity-of-its-photos-during-the-us-elections). Uzeto: prototip Nikonovog fotoaparata sa potpisom C2PA i nevidljiv žig firme IMATAG. Broj fotografija nije naveden.
- [Adobe, Content Authenticity](https://blog.adobe.com/en/publish/2025/04/24/adobe-content-authenticity-now-public-beta-helps-creators-secure-attribution). Uzeto: besplatna aplikacija u probnoj verziji, potpis na najviše 50 slika JPG ili PNG odjednom i nevidljiv žig.
- [c2pa-org/conformance-public](https://github.com/c2pa-org/conformance-public), stanje od 24. decembra 2026. Uzeto: zvanična lista poverenja C2PA, 38 sertifikata, koju preuzima proba 3.
- [AASIST](https://github.com/clovaai/aasist), README. Uzeto: jednaka stopa grešaka 0,83% na skupu ASVspoof 2019, što na tom pragu odgovara tačnosti od oko 99%. Isti model na tabeli Podonos iz oktobra 2026. ima tačnost 48%, koliko i slučajno pogađanje.
- [NIST AI 100-4, Reducing Risks Posed by Synthetic Content, 2024](https://doi.org/10.6028/NIST.AI.100-4), odeljci 3.1 i 3.2. Uzeto: praćenje porekla i detekcija kao pristupi koji se dopunjuju. Redosled slojeva i pravila spajanja su predlog ove prezentacije. Brojevi na grafikonu su iz rada J. Alija, tabela VIII.
- M. Fontani i dr., A Framework for Decision Fusion in Image Forensics Based on Dempster–Shafer Theory of Evidence, IEEE Transactions on Information Forensics and Security 8(4), 2013. **Nije provereno u punom tekstu.**
- J. Gama i dr., A Survey on Concept Drift Adaptation, ACM Computing Surveys 46(4), 2014. **Nije provereno u punom tekstu.**
- [NIST, rečnik, chain of custody](https://csrc.nist.gov/glossary/term/chain_of_custody), prema SP 800-101 Rev. 1. Uzeto: ko, kada i zašto. Heš i verzija alata dodati su ovde.
- [ExifTool, istorija izmena](https://exiftool.org/history.html), verzija 12.24 od 13. aprila 2021, i CVE-2021-22204. Uzeto: greška u čitanju DjVu fajlova koja je dozvoljavala izvršavanje koda.

## Cene (slajdovi 7 do 21)

Provereno 27. decembra 2026. Gde je naveden link, cena je pročitana sa stranice proizvođača ili iz pregleda na koji link vodi. Iznosi su bez poreza i mogu da se promene.

| Alat | Cena | Besplatno | Izvor |
|---|---|---|---|
| Pangram | 20 $ mesečno, odnosno 15 $ uz godišnju uplatu | proba od 7 dana | stranica proizvođača i [guptadeepak.com](https://guptadeepak.com/tools/top-5-ai-content-detectors/) |
| Copyleaks | 16,99 $ mesečno, odnosno 13,99 $ uz godišnju uplatu; do 25.000 reči mesečno | provera teksta do 25.000 znakova bez plana | [Copyleaks](https://copyleaks.com/pricing), [aixploria.com](https://www.aixploria.com/en/?p=15438) |
| GPTZero | od 12,99 $ mesečno, uz godišnju uplatu | 10.000 reči mesečno, bez rada na više jezika | stranica proizvođača |
| Reality Defender | 399 $ mesečno, uz godišnju uplatu; 1.000 provera i jedan korisnik | 50 slika mesečno, bez zvuka i videa | [Reality Defender](https://realitydefender.com/api) |
| Sightengine | od 29 $ mesečno; 10.000 operacija, video do 50 MB | 2.000 operacija mesečno, bez videa | [Sightengine](https://sightengine.com/pricing) |
| Resemble Detect | 0,035 $ po sekundi zvuka, oko 2,10 $ po minutu, bez pretplate | redakcijama 90 provera mesečno, uz odobrenje; stranica detect.resemble.ai samo za nekomercijalnu upotrebu i zvuk do 2 minuta | [cene](https://www.resemble.ai/pricing/), [Press Access](https://www.resemble.ai/start/press-access-tier-deepfake-detection-for-journalists), [besplatna stranica](https://www.resemble.ai/?p=20204121) |
| AI or Not | od 5 $ mesečno | 20 provera slika | [itechguides.com](https://www.itechguides.com/which-ai-image-detector-should-you-use-in-accuracy-privacy-and-file-support-compared/) |
| Hive (Deploy) | na upit | dodatak za pregledač | [fritz.ai](https://fritz.ai/best-ai-video-detectors/) |
| TinEye | 200 $ za 5.000 pretraga | samo nekomercijalna upotreba | [TinEye](https://blog.tineye.com/new-image-search-pricing/) |
| IMATAG | od 299 € mesečno; Capterra navodi 250 $ | nema | [pregled od 7. oktobra 2026](https://www.positioniseverything.net/tools/imatag-monitor/), [Capterra](https://www.capterra.com/p/191439/Imatag/) |
| Amped Authenticate, Truepic, Span | na upit | nema | stranice proizvođača |

Redovan trošak od oko 465 $ mesečno na slajdu 21 je zbir 20 + 16,99 + 399 + 29.

## Licence pročitane u repozitorijumima (slajd 6)

| Alat | Licenca | Napomena |
|---|---|---|
| [TruFor](https://github.com/grip-unina/TruFor), [MMFusion](https://github.com/IDT-ITI/MMFusion-IML) | samo nekomercijalna upotreba | mogu da se koriste kroz InVID-WeVerify, uz odobrenje |
| [AASIST4](https://github.com/lab260ai/AASIST4) | CC BY-NC 4.0 | decembar 2026; po merenju svojih autora greši manje od detektora sa kojima je poređen |
| [AntiDeepfake](https://github.com/nii-yamagishilab/AntiDeepfake) | parametri CC BY-NC-SA 4.0 | |
| [AEROBLADE](https://github.com/jonasricker/aeroblade), [DIRE](https://github.com/ZhendongWang6/DIRE) | nema fajla sa licencom | bez dozvole autora nije dozvoljeno |
| [SAFIRE](https://github.com/mjkwon2021/SAFIRE) | Apache 2.0, parametri CC BY 4.0 | od 5. avgusta 2026. |
| [Community Forensics](https://github.com/JeongsooP/Community-Forensics) | MIT | licenca parametara na Hugging Face-u nije posebno proverena |
| [ImBD](https://github.com/Jiaqi-Chen-00/ImBD), [Fast-DetectGPT](https://github.com/baoguangsheng/fast-detect-gpt) | Apache 2.0, MIT | |
| [Binoculars](https://github.com/ahans30/Binoculars) | BSD 3-Clause | autori navode da je namenjen istraživanju |
| [XLSR-TCM](https://github.com/ductuantruong/tcm_add) | MIT | |
| [AudioSeal](https://github.com/facebookresearch/audioseal), [Video Seal](https://github.com/facebookresearch/videoseal), [TrustMark](https://github.com/adobe/trustmark) | MIT, i parametri | AudioSeal od aprila 2024. |
| [Watermark Anything](https://github.com/facebookresearch/watermark-anything) | MIT | parametri iz rada su nekomercijalni, a oni od 12. decembra 2024. pod MIT |
| [c2patool](https://github.com/contentauth/c2patool) | MIT ili Apache 2.0 | |
| [Git AI](https://github.com/git-ai-project/git-ai) | Apache 2.0 | |
| [InVID-WeVerify](https://github.com/AFP-Medialab/verification-plugin), [trimesh](https://github.com/mikedh/trimesh) | MIT | |
| MeshLab, CloudCompare | GPL | upotreba u firmi je dozvoljena |

Tumačenje licenci je praktično uputstvo, a ne pravni savet.

## Probe

Brojevi iz proba su u [kod/rezultati.json](kod/rezultati.json), zajedno sa verzijama biblioteka. Ograničenja:

- Fotografije su iz biblioteke scikit-image: 15 slika, među njima i mikroskopski i svemirski snimci. Za PDQ je izostavljena jedna čiji je kvalitet heša ispod preporuke autora.
- Za žig su fotografije radi brzine smanjene na najviše 640 piksela. Na većim fotografijama rezultat posle smanjivanja mogao bi da bude drugačiji.
- Proba potpisa koristi sertifikat napravljen na licu mesta. Zvanična lista preuzima se sa interneta u trenutku pokretanja.
- Snimak i vaza su veštački, napravljeni samo da pokažu šta alat meri. Crteži vaze na slajdu 14 imaju isti oblik kao vaza iz probe 4.
- Grafikon na slajdu 14 prikazuje samo udeo temena sa tačno 6 suseda. Ceo raspored, od 4 do 9 suseda, nalazi se u fajlu sa rezultatima.
