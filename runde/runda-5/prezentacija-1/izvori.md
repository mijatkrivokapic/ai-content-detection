# Izvori i provera brojeva

Svaki broj sa slajdova proveren je u izvoru. Za svaki broj naveden je rad i mesto u radu. Gde rad ima više verzija, navedena je verzija iz koje je broj uzet.

| Slajd | Tvrdnja ili broj | Izvor i mesto u radu |
|---|---|---|
| 6 | 97,1% tačnost razlikovanja ChatGPT, Claude, Grok, Gemini i DeepSeek; slučajno 20% | [1] Sun i dr., ICML 2025, tabela 1 (gornji deo); rezultati na izdvojenom validacionom skupu |
| 6 | 59,8% za četiri veličine Qwen 2.5 Instruct (7B, 14B, 32B, 72B); slučajno 25% | [1] tabela 2, red sa sve četiri veličine |
| 7 | Original 97,1%, izmešane reči 88,9%, izmešana slova 39,1% | [1] arXiv:2502.12150v2, tabela 8, kolona za četbotove |
| 7 | Samo Markdown 73,1% | [1] tabela 9 |
| 7 | Original 97,8%, parafraza 91,4%, prevod 91,8%, sažetak 58,1% | [1] tabela 10 (poseban eksperiment sa prepisanim tekstom, isti pet četbotova) |
| 8 | ChatGPT (GPT-4o) prema Claude-u (3.5 Sonnet): 99,3%; slučajno 50% | [1] tabela 1, red ChatGPT i Claude |
| 8 | Verzije: GPT-4o-2024-08-06, Claude-3.5-Sonnet-20241022; promptovi iz UltraChat; pristup od 28. 11. 2024. do 6. 2. 2025. | [1] dodatak A.1 |
| 8 | Izrazi: ChatGPT „such as“, „certainly“, „overall“; Claude „here“, „according to“, „based on“; po 10 izraza po modelu iz logističke regresije nad TF-IDF unigramima i bigramima | [1] odeljak o karakterističnim frazama i slika 6 |
| 8 | ChatGPT podebljava ključne tačke u nabrajanjima i koristi Markdown naslove; Claude koristi jednostavna nabrajanja, a mnogi odgovori nemaju podebljanje ni naslove | [1] odeljak o Markdown formatiranju |
| 8 | Iz prvog tokena oko 50% (pet četbotova); tačnost raste do oko 256 tokena | [1] slika 2 i analiza dužine teksta |
| 9 | Fino podešavanje Llama 3.1 8B i Gemma 2 9B na istim podacima (UltraChat): tačnost razlikovanja pada sa 96,5% na 59,8% | [1] odeljak o sintetičkim podacima (arXiv v2) |
| 9 | Qwen 2.5 7B podešen na odgovorima Llama 3.1 8B Instruct, odnosno Gemma 2 9B Instruct: dobijeni modeli se razlikuju sa 98,9% | [1] isti odeljak |
| 10 | 400 učesnika, 4.039 zadržanih ocena, 30 parova tekstova | [3] Juzek i Ward, ECML PKDD 2025 (arXiv:2508.01930) |
| 10 | 52,4% prema 47,6%, p < 0,01 | [3] isti eksperiment (hi-kvadrat test) |
| 10 | LHF obuhvata RLHF i DPO; poređenje osnovnog i Instruct modela Llama 3.2 3B; engleski naučni apstrakti | [3] |
| 10 | Nema dokaza da arhitektura, algoritamski izbori ili podaci za treniranje uzrokuju nadzastupljenost | [2] Juzek i Ward, COLING 2025, sažetak (autori to ne isključuju) |
| 10 | Najmanje 13,5% PubMed apstrakata iz 2024. obrađeno jezičkim modelom (donja granica) | [4] Kobak i dr., Science Advances 11(27), 2025 |
| 11 | Kernel 3 i korak 2: broj doprinosa 1, 2, 1, 2…; promena veličine pa konvolucija: isti broj doprinosa (3) | [5] Odena i dr., Distill 2016; brojevi su izračunati za kernel 3 i korak 2 |
| 12 | Vrh na periodu od 2 piksela, više od 25 dB iznad okolnih frekvencija | Vlastita simulacija, `sim/spektar.py` (ispisuje 27,3 dB) |
| 12 | Konvolucioni generatori sa takvim povećavanjem ne reprodukuju spektar prirodnih slika | [6] Durall i dr., CVPR 2020 |
| 13 | Tri vrste završne komponente: VAE dekoder, VQ detokenizator, difuzioni denoizer; 21 generator razvrstan po završnoj komponenti (rad ima i četvrtu kategoriju, jednostepene generatore, iz koje se ne uzimaju primeri za treniranje) | [7] Liu i dr., arXiv:2601.20461v2 |
| 13 | 98,83% prosečna tačnost na 22 test-skupa generatora koji nisu viđeni tokom treniranja | [7] sažetak |
| 13 | Rezultat 98,83% dobijen je treniranjem sa po 100 primera za svaku od tri vrste komponente | [7] odeljak 5.2 |
| 14 | Corvi2023 94,2% → 55,4%; Hive 91,4% → 54,8%; Sightengine 92,6% → 55,5% | [8] Nebioglu i dr., arXiv:2602.00192, najnovija verzija, tabela 1 (u verziji v1 Sightengine INP-X je 55,0%) |
| 14 | VAE rekonstrukcija sama objašnjava 97,3% spektralnog pomaka pozadine | [8] odeljak 3.2 i dodatak D.1, tabela S11 |
| 15 | Osam latentnih difuzionih modela; 25,5% bolja tačnost pripisivanja od postojećih metoda zasnovanih na rekonstrukciji; oko 1% vremena računanja | [9] Wang i dr., AAAI 2026, sažetak |
| 15 | Odnos grešaka blizu 1 za slike kandidata, veći od 1 za ostale | [9] slika 2 i odeljak o metodi |
| 16 | EER 0,13% (LibriSeVoc), 0,19% (WaveFake), 4,54% (ASVspoof 2019) | [10] Sun i dr., CVPR Workshops 2023, tabela 3 |
| 16 | Treniranje na LibriSeVoc, test na WaveFake: EER 26,95% | [10] tabela 4 |
| 4, 20 | Otvoreni skup: sistem mora moći da odbije sve poznate klase | [11] Bendale i Boult, CVPR 2016 |

## Literatura

1. M. Sun, Y. Yin, Z. Xu, J. Z. Kolter i Z. Liu, „Idiosyncrasies in Large Language Models“, ICML 2025, PMLR 267, 57854–57885. arXiv:2502.12150.
2. T. S. Juzek i Z. B. Ward, „Why Does ChatGPT ‘Delve’ So Much? Exploring the Sources of Lexical Overrepresentation in Large Language Models“, COLING 2025, 6397–6411.
3. T. S. Juzek i Z. B. Ward, „Word Overuse and Alignment in Large Language Models: The Influence of Learning from Human Feedback“, ECML PKDD 2025 (radionica BIAS), Springer CCIS 2839, 2026. DOI: 10.1007/978-3-032-19096-3_16. arXiv:2508.01930.
4. D. Kobak, R. González-Márquez, E.-Á. Horvát i J. Lause, „Delving into LLM-assisted writing in biomedical publications through excess vocabulary“, Science Advances 11(27), eadt3813, 2025.
5. A. Odena, V. Dumoulin i C. Olah, „Deconvolution and Checkerboard Artifacts“, Distill, 2016. DOI: 10.23915/distill.00003.
6. R. Durall, M. Keuper i J. Keuper, „Watch Your Up-Convolution: CNN Based Generative Deep Neural Networks Are Failing to Reproduce Spectral Distributions“, CVPR 2020, 7890–7899. arXiv:2003.01826.
7. Y. Liu, X. Liu, Y. Wang i S. Mondal, „Exploiting the Final Component of Generator Architectures for AI-Generated Image Detection“, arXiv:2601.20461v2, 2026.
8. E. Nebioglu, E. Bilgiç i A. Popescu, „AI-Generated Image Detectors Exploit Global Artifacts: Evidence from Inpainting Exchange“, arXiv:2602.00192, 2026 (prva verzija nosi naslov „…Overrely on Global Artifacts…“).
9. C. Wang, Z. Yang, Y. Wang, W. Zhang i K. Chen, „AEDR: Training-Free AI-Generated Image Attribution via Autoencoder Double-Reconstruction“, AAAI 2026, 40(12), 9675–9683. DOI: 10.1609/aaai.v40i12.37930.
10. C. Sun, S. Jia, S. Hou i S. Lyu, „AI-Synthesized Voice Detection Using Neural Vocoder Artifacts“, CVPR Workshops 2023, 904–912. DOI: 10.1109/CVPRW59228.2023.00097.
11. A. Bendale i T. E. Boult, „Towards Open Set Deep Networks“, CVPR 2016, 1563–1572. DOI: 10.1109/CVPR.2016.173.

Izvor beleške [[Ablacija]]: R. Meyes, M. Lu, C. W. de Puiseau i T. Meisen, „Ablation Studies in Artificial Neural Networks“, arXiv:1901.08644, 2019.
