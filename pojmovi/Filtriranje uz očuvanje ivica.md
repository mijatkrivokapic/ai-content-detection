---
tip: pojam
aliases: [edge-preserving filtering, edge-aware filtering]
izvor: C. Tomasi, R. Manduchi, „Bilateral Filtering for Gray and Color Images“, ICCV 1998; A. Kassis, U. Hengartner, UnMarker, odeljak 5.2; https://users.cs.duke.edu/~tomasi/papers/tomasi/tomasiIccv98.pdf
---
# Filtriranje uz očuvanje ivica (edge-preserving filtering)

## Definicija
Filtriranje uz očuvanje ivica je obrada koja ublažava promene unutar susedstva piksela, a ograničava mešanje vrednosti preko izraženih granica između delova slike. U bilateralnom pristupu uticaj suseda zavisi od prostorne blizine i sličnosti boje sa obrađivanim pikselom.

## Jednostavan primer
Na granici tamne kocke i svetlog stola susedni pikseli imaju vrednosti 50, 52 i 200. Običan prosek je oko 100,7 i pravi siv prelaz. Ako svetli sused dobije mali uticaj, tamni deo ostaje bliži 50 i obris kocke se bolje čuva.

## Primer
Vidik želi da u kopiji fotografije sačuva granicu automobila i stabla. U UnMarker-u dodatne težine umanjuju uticaj suseda čija boja mnogo odstupa od referentnog piksela. [[Optimizabilni filter|Optimizabilni filter]] bira prostorne težine uz taj dodatni uslov.

## Kontraprimer
**Agencija Vidik.** Ravnomerno zamućenje koje izmeša automobil i okolinu ne pokazuje očuvanje ivica samo zato što je uklonilo sitan šum.

## Napomene
- Očuvanje ivica opisuje ponašanje obrade, a optimizabilnost način određivanja težina. To su različita svojstva.
- Poznati filter sa očuvanjem ivica nije sam po sebi UnMarker. Obično podešavanje ne daje iste rezultate kao optimizacija usmerena na napad.
- Dodatni uticaj boje pomaže i kada perceptivna mera propusti neko lokalno oštećenje.
