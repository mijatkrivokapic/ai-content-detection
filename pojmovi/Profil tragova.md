---
tip: pojam
aliases: [trace profile]
izvor: M. Sun i dr., „Idiosyncrasies in Large Language Models“, ICML 2025, PMLR 267; R. Durall, M. Keuper i J. Keuper, „Watch Your Up-Convolution“, CVPR 2020; C. Sun i dr., „AI-Synthesized Voice Detection Using Neural Vocoder Artifacts“, CVPRW 2023
---
# Profil tragova (trace profile)

## Definicija
Profil tragova je organizovan skup merljivih obeležja jednog primerka ili skupa primeraka, koji se koristi za poređenje sa referentnim sadržajem ili sadržajem poznatih [[Generativni model|generativnih modela]]. Profil može da obuhvati više vrsta obeležja, u zavisnosti od medija, na primer učestalost reči u tekstu, frekvencijske pravilnosti u slici ili artefakte vokodera u zvuku.

## Jednostavan primer
Sudija ima više zapisa i opisa bacanja kocke. Umesto da se osloni na jednu reč ili jedan neobičan ishod, beleži više osobina: učestalost pojedinih izraza, dužinu opisa i pravilnosti u zapisniku. Zajedno čine profil koji se može porediti sa drugim skupovima.

## Primer
Vidik formira profil tragova za fotografiju, tekst i glasovnu poruku koje je poslao dopisnik. Za tekst beleži leksička i strukturna obeležja; za sliku prostorne i frekvencijske artefakte; za zvuk obeležja spektrograma i tragove neuronskog vokodera. Profil se poredi sa odgovarajućim referencama, a ne sa jednim univerzalnim šablonom.

## Kontraprimer
**Agencija Vidik.** Jedna neobična reč u tekstu nije profil tragova. Profil podrazumeva skup obeležja i poređenje pod odgovarajućim uslovima.

## Napomene
- „Profil tragova“ se u ovoj bazi koristi kao radni naziv za objedinjeni skup obeležja; nije nužno jedinstven standardizovan termin u svim oblastima.
- Profil mora biti prilagođen mediju i zadatku. Tekstualna obeležja ne mogu se direktno porediti sa slikovnim ili audio obeležjima.
- Profil ne dokazuje poreklo sam po sebi. Njegova vrednost zavisi od kvaliteta referentnih podataka i robusnosti na temu, kompresiju, rezoluciju i druge promene.
- Pojam se povezuje sa [[Trag generatora|tragom generatora]], [[Spektralni artefakt|spektralnim artefaktom]], [[Šahovski artefakt|šahovskim artefaktom]] i [[Neuronski vokoder|neuronskim vokoderom]].
