---
tip: pojam
aliases: [lexical overrepresentation, lexical overuse, leksički višak]
izvor: "T. S. Juzek i Z. B. Ward, „Why Does ChatGPT ‘Delve’ So Much? Exploring the Sources of Lexical Overrepresentation in Large Language Models“, COLING 2025, 6397–6411; T. S. Juzek i Z. B. Ward, „Word Overuse and Alignment in Large Language Models: The Influence of Learning from Human Feedback“, ECML PKDD 2025, Springer CCIS 2839, 2026"
---
# Leksička nadzastupljenost (lexical overrepresentation)

## Definicija
Leksička nadzastupljenost je pojava da se određene reči ili leme pojavljuju češće u jednom skupu tekstova nego u odgovarajućem referentnom skupu. Poređenje se često pravi između izlaza [[Veliki jezički model|jezičkog modela]] i ljudski pisanih tekstova ili između različitih verzija istog modela.

## Jednostavan primer
Sudija sastavlja više opisa istih bacanja kocke. U jednom skupu opisa reč „šestica“ pojavljuje se mnogo češće nego u drugom, iako oba skupa opisuju sličan broj bacanja. Ta razlika predstavlja leksičku nadzastupljenost u odnosu na izabranu referencu.

## Primer
Vidik poredi veliki broj tekstova dopisnika sa tekstovima koje generiše četbot na slične teme. Ako se određene reči ili fraze pojavljuju znatno češće u generisanim tekstovima nego u odgovarajućim ljudskim tekstovima, redakcija beleži leksičku nadzastupljenost. Nalaz se koristi kao jedno od obeležja, a ne kao samostalan dokaz da je pojedinačni tekst generisan.

## Kontraprimer
**Agencija Vidik.** Česta upotreba reči „poplava“ u izveštajima o poplavi nije leksička nadzastupljenost u odnosu na model ako se ne poredi sa referentnim skupom slične teme.

## Napomene
- Pojava zavisi od referentnog korpusa, teme, jezika i vremenskog perioda.
- „Leksička nadzastupljenost“ je precizniji naziv od „leksičkog viška“, jer naglašava relativnu učestalost u odnosu na referencu.
- Juzek i Ward (COLING 2025) ne nalaze dokaz da arhitektura, algoritamski izbori ili podaci za treniranje uzrokuju posmatranu pojavu, ali to ne isključuju.
- U radu iz 2026. autori koriste LHF kao krovni termin koji obuhvata RLHF i DPO. Porede osnovni i Instruct model Llama 3.2 (3B), a zatim u eksperimentu sa 400 učesnika (4.039 zadržanih ocena) pokazuju da učesnici češće biraju varijantu sa više takvih reči: 52,4% prema 47,6% (p < 0,01). Nalaz podržava doprinos ljudskih preferencija, ali ne dokazuje da su one jedini uzrok.
- Pojam se povezuje sa [[Jezička obeležja|jezičkim obeležjima]] i [[Profil tragova|profilom tragova]].
