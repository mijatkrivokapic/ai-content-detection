---
tip: pojam
aliases: [semantic similarity, semantic textual similarity, semantička sličnost teksta]
izvor: J. Wieting i dr., Paraphrastic Representations at Scale, EMNLP 2022, odeljci 1 i 2; https://aclanthology.org/2022.emnlp-demos.38/
---
# Semantička sličnost (semantic similarity)

## Definicija
Semantička sličnost je stepen bliskosti značenja dva teksta. Može se procenjivati ljudskim ocenjivanjem ili automatskom merom, uključujući poređenje njihovih [[Vektor obeležja|vektora obeležja]].

## Jednostavan primer
Opisi „Plava kocka je dala šesticu“ i „Na plavoj kocki pala je šestica“ imaju blisko značenje i različitu formulaciju. Opis „Crvena kocka se nalazi u džepu“ govori o drugoj situaciji.

## Primer
Vidik poredi početni izveštaj o nevremenu i izlaz parafrazera. Rečenice o stablima oborenim u Čačku mogu ostati semantički slične i kada se većina formulacije promeni. ETH pri oceni kvaliteta tekstualnog napada koristi P-SP meru. To ne zamenjuje proveru pojedinačnih činjenica.

## Kontraprimer
**Agencija Vidik.** Rečenice „Tri stabla su pala“ i „Tri stabla nisu pala“ koriste skoro iste reči, ali tvrde suprotno. Brojanje zajedničkih reči samo po sebi nije procena značenja.

## Napomene
- Veća vrednost izabrane mere obično označava veću sličnost, ali skale različitih mera nisu nužno uporedive.
- Visoka automatska ocena može propustiti važnu promenu broja, imena ili negacije. Važne informacije proveravaju se i neposrednim poređenjem sa izvorom.
- Sličnost značenja ne potvrđuje istinitost opisanog događaja.
- P-SP poredi tekstualne vektore pomoću [[Kosinusna sličnost|kosinusne sličnosti]]. To je konkretna matematička mera, dok semantička sličnost opisuje bliskost značenja.
- P-SP u ETH ispitivanju vezan je za konkretno podešavanje procene parafraza, a ne za univerzalan prag za sve jezike i tekstove.
