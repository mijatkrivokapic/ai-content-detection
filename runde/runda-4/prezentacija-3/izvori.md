# Izvori i tumačenje dokaza

Pristupljeno 13. decembra 2026. Obrađuju se dva postupka: preformulisanje teksta i UnMarker za slike. Primeri sa Kockom i Vidikom su didaktički, bez sprovedenih novih napada na Googleove usluge. Izvorni sadržaj i govorne beleške označavaju obuhvat svake brojke.

## Tekstualni napad

[K. Krishna, Y. Song, M. Karpinska, J. Wieting i M. Iyyer, Paraphrasing evades detectors of AI-generated text, but retrieval is an effective defense, NeurIPS 2023](https://arxiv.org/abs/2303.13408), odeljak 3, opisuje DIPPER, model za preformulisanje odlomaka uz kontrolu promene reči i redosleda sadržaja. Odeljak 4 ispituje detektore generisanog teksta. Ovaj rad prethodi SynthID-Text-u i njegov rezultat nije predstavljen kao SynthID eksperiment.

[N. Jovanović, T. Gloaguen i M. Vechev, Probing Google DeepMind’s SynthID-Text Watermark, ETH Zürich SRI Lab, 20. decembar 2024](https://www.sri.inf.ethz.ch/blog/probingsynthid), odeljak 4, izvor je konkretnog SynthID-Text ispitivanja.

- Generator: lokalni Llama2-7B sa SynthID-Text-om. Autori izričito objašnjavaju da su eksperimente izveli lokalno, jer tadašnji Gemini App i Web nisu bili pogodni za hiljade sličnih upita.
- Parafrazer: DIPPER-11B. Tekstovi imaju prosečno oko 1000 tokena pre i 900 posle preformulisanja.
- Provera: weighted mean detektor iz njihovog podešavanja, ciljna stopa lažno pozitivnih nalaza 0,1%. Autori uspeh računaju kao dobru parafrazu prema P-SP meri uz negativan nalaz žiga, FNR* pri toj stopi.
- U tekstu izveštaja navode stope iznad 90% za ispitani SynthID-Text postupak čak i bez prethodnog učenja obrasca žiga. Prezentacija obrađuje tu osnovnu varijantu. Rezultat blizu 100% uz prethodno učenje obrasca nije pripisan samostalnom preformulisanju.
- Broj nije predstavljen kao ispitivanje trenutne Googleove interne provere tekstova iz Geminija, kao rezultat za srpski jezik ili kao garancija za svaku dužinu i podešavanje.

[S. Dathathri i dr., Scalable watermarking for identifying large language model outputs, Nature 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11499265/) izvor je veze g-vrednosti sa ključem, kontekstom i tokenom, kao i objašnjenja provere. Pojmovi iz kolegine prezentacije koriste se kao predznanje, bez novih beleški za iste termine. Primere na srpskom ne predstavljamo kao stvarnu tokenizaciju ili izlaze DIPPER-a.

## Kvalitet preformulisanog teksta

[J. Wieting i dr., Paraphrastic Representations at Scale, EMNLP 2022](https://aclanthology.org/2022.emnlp-demos.38/) opisuje reprezentacije i procenu semantičke sličnosti teksta. Semantička sličnost opisuje bliskost značenja, a automatska ocena može propustiti promenu važnog detalja.

Kosinusna sličnost u odeljcima 3 i 4 rada Wieting i dr. iz 2022. zasniva se na uglu između tekstualnih vektora. P-SP pravi prikaz teksta prosekom naučenih vektora delova reči i koristi kosinusno poređenje. Semantička sličnost je osobina značenja koju procenjujemo, a kosinusna sličnost konkretna matematička mera poređenja prikaza.

Na slajdu 7 prikazani su didaktički vektori (1; 0) i (0,8; 0,6). Oba imaju dužinu 1, pa njihov kosinus iznosi 0,8. Broj nije predstavljen kao izmerena ocena srpskih rečenica, verovatnoća ili garancija očuvanja podataka. Vrednosti 1, 0 i −1 opisuju odnose usmerenosti vektora. Za nulti vektor mera nije definisana. Negativna ocena sama po sebi ne potvrđuje logičku suprotnost tvrdnji.

## Slikovni napad

[A. Kassis i U. Hengartner, UnMarker: A Universal Attack on Defensive Image Watermarking, IEEE S&P 2025](https://arxiv.org/abs/2405.08363), DOI 10.1109/SP61157.2025.00005. Korišćena je autorska verzija arXiv:2405.08363v2.

- Odeljak 3: odsustvo odgovora ciljnog detektora tokom pripreme napada. Završno merenje ostaje odvojeno.
- Odeljak 5, jednačine 1, 3 i 5: budžet izmene ograničava odstupanje od početnog sadržaja izabranom merom. Odeljak 5.1 koristi izraz perturbation budget. Primer 0,04 / 0,05 / 0,08 na slajdu 11 je didaktički, bez tvrdnje o univerzalnim pragovima LPIPS-a.
- Odeljak 5.1: direktne promene piksela i Direct Fourier Loss, zbir apsolutnih vrednosti razlika kompleksnih Furijeovih koeficijenata. To nije samo razlika amplituda.
- Odeljci 5.2.1–5.2.3: optimizabilni filteri, težine susedstva i dodatni uticaj razlike boja radi očuvanja ivica.
- Odeljak 5.2.4: niskofrekvencijska faza koristi lokalne proseke i lokalne medijane. Sažetak nije predstavljen kao samo primena DFL-a na niže frekvencije.
- Originalni rad testira sedam drugih šema, a ne SynthID. Hipoteze autora o nosaču žiga ne predstavljamo kao dokazan zakon za sve buduće šeme ili otkrivenu tajnu implementaciju SynthID-a.

[R. Zhang i dr., The Unreasonable Effectiveness of Deep Features as a Perceptual Metric, CVPR 2018](https://richzhang.github.io/PerceptualSimilarity/) izvor je perceptivnog rastojanja i LPIPS-a kao jednog primera. Mali rezultat ne zamenjuje ljudsku proveru izgleda. UnMarker u optimizaciji i evaluaciji koristi različite konkretne mere prema postavci rada.

[C. Tomasi i R. Manduchi, Bilateral Filtering for Gray and Color Images, ICCV 1998](https://users.cs.duke.edu/~tomasi/papers/tomasi/tomasiIccv98.pdf) izvor je filtriranja uz očuvanje ivica. UnMarker kombinuje dodatne težine vezane za boju sa optimizovanim prostornim težinama. Običan bilateralni filter nije predstavljen kao ceo napad.

## Dva odvojena rezultata UnMarker-a protiv SynthID-a

[Autorski repozitorijum UnMarker, odeljak Google SynthID](https://github.com/andrekassis/ai-watermark#news) prijavljuje 79% uspeha, uz pad detekcije sa približno 100% na 21%. Navodi Imagen i proveru preko Vertex AI SDK-a. Veličina SynthID uzorka nije izmišljena na osnovu uzoraka drugih šema.

[IEEE Spectrum, AI Image Watermarking Faces New Threat From UnMarker](https://spectrum.ieee.org/ai-watermark-remover), dopuna 15. avgusta 2025, prenosi da Google DeepMind osporava prijavljenu stopu i navodi niži rezultat svog ispitivanja. Zato je na slajdu 16 ta brojka autorski navod sa vidljivim osporavanjem.

[J. Cao i dr., MarkNull, USENIX Security 2026, odeljak 7.3 i tabela 4](https://arxiv.org/html/2608.10166v1#S7.SS3) izvor je kasnijeg testa više napada na 20 Imagen-3 slika, sa proverom kroz Gemini fast mode. Red UnMarker ima ASR 100% i CQS 2,86. Ovaj rad se koristi samo kao izvor rezultata za UnMarker. MarkNull nije treći metod u prezentaciji.

Autori u ta dva testa koriste različite postavke. Broj 100% opisuje svih 20 slika tog uzorka i nije univerzalna garancija, niti direktan dokaz poboljšanja sa 79% na 100%. Podaci o kvalitetu takođe su deo ocene napada.

## Ilustracije i procena uspeha

Brojevi 50, 60 i 200 sa težinama 0,6, 0,3 i 0,1 daju 68. Brojevi 50, 52 i 200 daju običan prosek oko 100,7, a težine 0,45, 0,50 i 0,05 daju 58,5. To su didaktičke ilustracije, bez tvrdnje da pokazuju stvarne SynthID piksele.

Primer 16/20 = 80% objašnjava stopu uspeha. Početnih 20 slika ima potvrđen žig, a posle napada 16 dobija negativan nalaz. Kvalitet i neodređeni nalazi beleže se posebno. Protokol koji zahteva i dobru parafrazu nije identičan protokolu koji samo prebrojava negativne nalaze slika.

[S. Gowal i dr., SynthID-Image: Image watermarking at internet scale, 2025](https://arxiv.org/abs/2510.09263), odeljci 6 i 7, koristi se za granice otpornosti i tumačenje rezultata u Vidiku. Negativan nalaz žiga ne potvrđuje ljudsko poreklo ni istinitost događaja.
