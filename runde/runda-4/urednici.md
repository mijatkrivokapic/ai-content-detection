---
tip: urednicki-pregled
runda: 4
urednici: Marko Joknić, Nikola Mitrović
---
# Urednički pregled, runda 4

Runda 4 se oslanja na prethodne runde u tri dela: brzi modeli sa jednom odlukom i njihovo kombinovanje sa sporijim (prezentacija 1), konkretan sistem žiga SynthID za tekst i slike (prezentacija 2) i zaobilaženje tog žiga preformulisanjem teksta i obradom slike (prezentacija 3).

## Veze sa postojećom bazom

| Osnova iz ranijih rundi | Nadogradnja u rundi 4 |
|---|---|
| [[Detektor]], [[Prag odluke]] | [[Kaskada]], [[Kalibracija]] (1); [[Neodređen nalaz]] (2) |
| [[Veliki jezički model]], [[Fino podešavanje]], [[Prednaučeni model]] | [[Teorija dualnog procesa]], [[System 1 model]], [[Jednoprolazno zaključivanje]], [[Glava za odluku]], [[Enkoderski model]], [[Kontrastivni model]], [[Model nagrade]], [[Destilacija znanja]] (1) |
| [[Vodeni žig]], [[Ključ žiga]], [[Detekcija sa žigom]], [[Mesto ugradnje žiga]] | [[G-vrednost]], [[Turnirsko uzorkovanje]], [[Funkcija ocene žiga]], [[Preskakanje ponovljenog konteksta]], [[Žig bez izobličenja]], [[Naučeni žig]], [[Poruka žiga]], [[Metapodatak o poreklu]] (2) |
| [[Napad uklanjanjem]], [[Model pretnje]], [[Robusnost detekcije]] | [[Napad bez upita]], [[Parafraziranje]], [[Budžet izmene]], [[Stopa uspeha napada]] (3) |
| [[Frekvencijski domen]], [[Vektor obeležja]] | [[Spektralni gubitak]], [[Optimizabilni filter]], [[Filtriranje uz očuvanje ivica]], [[Perceptivno rastojanje]], [[Semantička sličnost]], [[Kosinusna sličnost]] (3) |

Prezentacija 3 se nadovezuje na prezentaciju 2: [[G-vrednost|g-vrednosti]], [[Turnirsko uzorkovanje|turnirsko uzorkovanje]] i [[Naučeni žig|naučeni žig]] koristi kao predznanje, a [[Stopa uspeha napada]] linkuje [[Neodređen nalaz]].

## Usvojeno

1. Svaka beleška je u skladu sa šablonom (definicija, jednostavan primer, primer, napomene) i ima izvor.
2. Termin „System 1 model“ koristi se u značenju iz rada Roitman (arXiv:2610.33775) i ne prevodi se. [[Enkoderski model]] je zaseban pojam od pojma [[Enkoder]] iz runde 1.
3. Alias je samo drugo ime za isti pojam. Konkretan primerak, metod treniranja ili širi pojam ne upisuju se kao alias, kao kod „zero-shot“ aliasa u rundi 3.
4. Kontekst [[Kocka]] dopunjen je elementima Turnirski program, Dvostruko pravilo provere, Zaglavlje zapisnika, Naučeni par programa, Fotografija kocke i Opis bacanja; kontekst [[Novinska agencija Vidik]] dopunjen je modelom nagrade, javnim četbotom, portalom za proveru porekla, nalogom „meštanin“, ručnom proverom i lokalnim ispitivanjem otpornosti.
5. Pretpostavljeni pojmovi u `_meta/odluke.md` dopunjeni su stavkama sve tri prezentacije (sigmoida; digitalni potpis, heš, metapodaci, pseudoslučajna vrednost; matrica i ponderisani prosek, gradijent, lokalna medijana, kosinus). Konflikti pri spajanju rešeni su zadržavanjem svih stavki.

## Izmene posle runde

- Spojeni su PR-ovi prezentacija 1, 2 i 3.
- Uklonjeni su aliasi koji nisu sinonimi pojma: „BERT“ ([[Enkoderski model]]), „contrastive learning“ i „kontrastivno učenje“ ([[Kontrastivni model]]), „routing“ i „rutiranje“ ([[Kaskada]]), „perceptual loss“ ([[Perceptivno rastojanje]]).
- Rečenica o upotrebi u UnMarker-u premeštena je iz definicije [[Spektralni gubitak|spektralnog gubitka]] u napomene.
- Beleške [[Stopa uspeha napada]], [[Parafraziranje]] i [[Semantička sličnost]] prevedene su iz prvog lica množine u bezličan stil; Stopa uspeha napada linkuje [[Neodređen nalaz]].
- Dodat `README.md` runde 4 i ovaj pregled.
