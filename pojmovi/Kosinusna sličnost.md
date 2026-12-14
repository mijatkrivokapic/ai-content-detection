---
tip: pojam
aliases: [cosine similarity]
izvor: J. Wieting i dr., Paraphrastic Representations at Scale, EMNLP 2022, odeljci 3 i 4, jednačina 2; https://aclanthology.org/2022.emnlp-demos.38.pdf
---
# Kosinusna sličnost (cosine similarity)

## Definicija
Kosinusna sličnost je broj jednak kosinusu ugla između dva nenulta vektora. Pri poređenju teksta može se primeniti na njihove [[Vektor obeležja|vektore obeležja]]. Vrednosti su u rasponu od −1 do 1.

## Jednostavan primer
Sudija dva opisa bacanja plave kocke predstavlja ilustrativnim vektorima (1; 0) i (2; 0). Strelice pokazuju u istom smeru, pa je kosinusna sličnost 1 iako su različite dužine. Brojevi objašnjavaju geometriju mere i nisu stvarni izlazi modela za obradu opisa.

## Primer
Vidik poredi početni izveštaj o nevremenu i preformulisanu verziju. Oba teksta pretvara u vektore istim modelom i posmatra ugao između njih. P-SP koristi kosinusno poređenje prikaza teksta za procenu [[Semantička sličnost|semantičke sličnosti]]. U didaktičkom primeru sa vektorima (1; 0) i (0,8; 0,6), oba dužine 1, rezultat je 0,8. To nije izmerena ocena srpskog izveštaja.

## Kontraprimer
**Agencija Vidik.** Ocena detektora „80% verovatnoće da je tekst generisan“ nije kosinusna sličnost. Ona se odnosi na procenu klase, dok kosinusna sličnost poredi dva vektora.

## Napomene
- Isti smer daje 1, prav ugao 0, a suprotni smerovi −1. Za nulti vektor mera nije definisana.
- Veća kosinusna sličnost tekstualnih vektora može podržati procenu bliskosti značenja kada model proizvodi korisne prikaze. Sama mera ne razume jezik i nije univerzalna garancija jednakog značenja.
- Negativna vrednost ne znači automatski da rečenice tvrde logičke suprotnosti. Visok rezultat može nedovoljno registrovati promenu broja, imena ili negacije.
- P-SP izračunava prosek naučenih vektora delova reči, a zatim kosinusnu sličnost prikaza. U ETH-ovom tekstualnom eksperimentu takva ocena kvaliteta koristi se uz nalaz žiga: https://www.sri.inf.ethz.ch/blog/probingsynthid
- Prikaze za poređenje treba dobiti u istom, ili posebno usklađenom, vektorskom prostoru. Ocene različitih modela nisu nužno uporedive.
