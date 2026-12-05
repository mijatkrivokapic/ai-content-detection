---
tip: pojam
aliases: [spectral artifact, frequency artifact, frekvencijski artefakt]
izvor: J. Frank, T. Eisenhofer, L. Schönherr, A. Fischer, D. Kolossa, T. Holz, „Leveraging Frequency Analysis for Deep Fake Image Recognition“, ICML 2020; R. Durall, M. Keuper, J. Keuper, „Watch your Up-Convolution: CNN Based Generative Deep Neural Networks are Failing to Reproduce Spectral Distributions“, CVPR 2020
---
# Spektralni artefakt (spectral artifact)

## Definicija
Spektralni artefakt je nepravilnost u [[Frekvencijski domen|frekvencijskom prikazu]] sadržaja, poput neočekivanih vrhova, traka ili odstupanja u raspodeli energije frekvencijskih komponenti, koja nastaje kao posledica generisanja, snimanja ili obrade signala, a ne prirodnih osobina predstavljenog sadržaja. Prirodni sadržaj ima karakterističnu raspodelu energije po frekvencijama; kod fotografija, na primer, energija glatko opada od niskih ka visokim frekvencijama. Spektralni artefakt je odstupanje od te raspodele koje unosi uređaj ili postupak kojim je signal nastao ili obrađen, i koje se u frekvencijskom domenu vidi jasnije nego u samom sadržaju.

## Jednostavan primer
Snimak razgovora napravljen je diktafonom priključenim na neispravan punjač. U pozadini se jedva čuje tiho brujanje. U frekvencijskom prikazu snimka, pored širokog opsega frekvencija koje daje govor, vidi se uzak i jak vrh na 50 Hz, frekvenciji električne mreže. Vrh ne potiče od govornika, nego od uređaja, pa je spektralni artefakt.

## Primer
Model slika iz teksta pravi fotografiju poplave tako što [[Dekoder|dekoder]] povećava rezoluciju iz latentnog prostora u piksele. Povećavanje ostavlja pravilno ponavljanje sitnih obrazaca, pa frekvencijski prikaz fotografije ima izdvojene vrhove na visokim frekvencijama, kakve noćni snimci telefonom iz arhive primljenih fotografija agencije Vidik nemaju. Ti vrhovi su spektralni artefakt generisanja.

## Kontraprimer
**Opšti slučaj.** Snimak flaute koja svira jedan ton ima izražen vrh na frekvenciji tog tona. Vrh potiče od samog zvuka koji je snimljen, pa nije artefakt.

**Agencija Vidik.** Fotografija ograde od pravilno raspoređenih šipki ima izražene vrhove u frekvencijskom prikazu. Oni potiču od same scene, pa nisu spektralni artefakt.

## Napomene
- Spektralni artefakt je širi pojam od [[Trag generatora|traga generatora]] u frekvencijskom domenu: može da nastane i pri snimanju ili obradi. Kompresija koja sliku deli na blokove od 8×8 piksela ostavlja vrhove na frekvencijama koje odgovaraju tom koraku i kod ljudskih fotografija. Spektralni artefakt koji potiče od generisanja jeste trag generatora.
- Frank i dr. pokazuju da slike generativnih suparničkih mreža imaju u frekvencijskom domenu izražene artefakte koji potiču od povećavanja rezolucije, i da su ti artefakti prisutni kod različitih arhitektura, skupova podataka i rezolucija.
- Durall i dr. pokazuju da generativni modeli sa povećavanjem rezolucije ne reprodukuju raspodelu energije na visokim frekvencijama, pa se generisane slike razlikuju od stvarnih već po prosečnom spektru.
- Kod zvuka spektralni artefakti se traže u [[Spektrogram|spektrogramu]].
- [[Napad regeneracijom]] uklanja spektralne artefakte prvobitnog generatora, ali unosi artefakte modela kojim je primerak regenerisan.
