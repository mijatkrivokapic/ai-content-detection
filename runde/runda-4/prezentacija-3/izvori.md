# Izvori i tumačenje dokaza

Pristupljeno 13. decembra 2026. Definicije su prilagođene bazi, a primeri sa Kockom i Vidikom napisani su radi objašnjenja. Nisu sprovedeni novi napadi na Google-ove usluge i ti primeri nisu predstavljeni kao stvarni eksperimenti.

## Osnovni postupak UnMarker-a

[A. Kassis i U. Hengartner, UnMarker: A Universal Attack on Defensive Image Watermarking, IEEE Symposium on Security and Privacy, 2025](https://arxiv.org/abs/2405.08363), DOI 10.1109/SP61157.2025.00005. Korišćena je autorska verzija arXiv:2405.08363v2.

- Odeljak 3: model pretnje i odsustvo upita ciljnom detektoru tokom pripreme napada.
- Odeljci 2.1 i 4.1.2: podela na semantičke i nesemantičke žigove i hipoteze o njihovom signalu. Te hipoteze nisu predstavljene kao dokaz o svakom mogućem ili budućem žigu.
- Odeljak 5.1: direktne promene piksela, Direct Fourier Loss i ograničenja promene izgleda.
- Odeljci 5.2.1–5.2.3: očuvanje ivica, optimizabilni filteri i podešavanje za konkretan ulaz.
- Odeljak 5.2.4: Mean Pool Loss, prozori 5×5 i dodatni cilj približavanja lokalnim medijanama. Niskofrekvencijska faza nije pojednostavljena na „samo maksimizuj DFL“.
- Odeljak 6.1 i tabela 2: po 100 slika za svaku od sedam šema. Sa slajda 15 može se proveriti sledeći prepis kolone Detect za konfiguraciju CHL: Yu1 31%, Yu2 0%, HiDDeN 0%, PTW 11%, Stable Signature 4%, StegaStamp 43%, Tree-Ring 40%. Pre napada sve imaju 100% detekcije. To nisu bit-tačnost ni ukupna klasifikaciona tačnost.
- Odeljak 6.1: autori pri evaluaciji koriste i LPIPS-VGG, različit od mera koje neposredno optimizuju. Sama jedna brojka sličnosti ne zamenjuje vizuelnu proveru.

## Poseban rezultat za SynthID

[Zvanični repozitorijum autora, odeljak Google SynthID](https://github.com/andrekassis/ai-watermark#news) navodi 79% uspeha i pad detekcije sa približno 100% na približno 21%, za eksperiment sa Imagen slikama i proverom preko Vertex AI SDK-a. Autori navode i moguće teškoće automatizovanog ponavljanja preko kasnije izmenjene dostupnosti verifikacije. Ovo je dodatna objava, a ne red u tabeli sedam šema iz rada.

[IEEE Spectrum, AI Watermark Remover Defeats Top Techniques](https://spectrum.ieee.org/ai-watermark-remover), dopuna od 15. avgusta 2025, prenosi da je Google DeepMind osporio prijavljenu stopu i naveo znatno niži rezultat u svojoj proveri. Članak služi kao izvor te javne izjave, dok objašnjenje algoritma potiče iz rada i autorskog koda.

Zato je formulacija u prezentaciji „autori prijavljuju“, uz vidljivo osporavanje. Iz kratke objave nije izmišljena veličina SynthID uzorka. Nisu izvedeni zaključci o današnjoj implementaciji, SynthID-Text-u, zvuku ili svim video verzijama.

[S. Gowal i dr., SynthID-Image: Image watermarking at internet scale, 2025](https://arxiv.org/abs/2510.09263), odeljak 6, koristi se za perspektivu odbrane: sposobnosti napadača, računarski resursi, robusno treniranje i granice otpornosti. Taj rad ne tretiramo kao nezavisno potvrđivanje UnMarker-ovih 79%.

## Izvori pojedinačnih pojmova

- [NIST AI 100-2e2025](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf), odeljak 2.2: namerne promene ulaza pri napadima izbegavanja, osnova za adverzarijalnu perturbaciju.
- [R. Zhang i dr., The Unreasonable Effectiveness of Deep Features as a Perceptual Metric, CVPR 2018](https://richzhang.github.io/PerceptualSimilarity/): naučene perceptivne mere, osnova za perceptivno rastojanje. LPIPS je primer mere, ne naziv svih takvih mera.
- [C. Tomasi i R. Manduchi, Bilateral Filtering for Gray and Color Images, ICCV 1998](https://users.cs.duke.edu/~tomasi/papers/tomasi/tomasiIccv98.pdf): uticaj prostorne blizine i sličnosti boja pri očuvanju ivica.
- [I. Goodfellow, Y. Bengio i A. Courville, Deep Learning, odeljak 9.3](https://www.deeplearningbook.org/contents/convnets.html): prostorno sažimanje prosekom. MPL u UnMarker-u poredi rezultate te operacije.

## Terminologija i ilustracije

Izrazi „semantički žig“, „optimizabilni filter“ i „spektralni gubitak“ imaju izvorne engleske termine uz naslov, jer prevodi nisu potpuno ustaljeni. „Univerzalan“ u ovoj prezentaciji znači isti postupak za različite šeme, uz zasebno traženje promena za svaku sliku. To nije jedna univerzalna perturbacija.

Dijagrami piksela, filtera i frekvencijskih promena su izvorne didaktičke ilustracije. Primer 16/20 = 80% objašnjava računanje stope, a nije prikaz SynthID uzorka. Granica vizuelne sličnosti razlikuje se od praga provere žiga.
