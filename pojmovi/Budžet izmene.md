---
tip: pojam
aliases: [perturbation budget, distortion budget, budžet izobličenja]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljak 5, jednačine 1, 3 i 5; https://arxiv.org/html/2405.08363v2
---
# Budžet izmene (perturbation budget)

## Definicija
Budžet izmene je unapred zadato ograničenje koliko izmenjeni sadržaj sme da odstupi od početnog sadržaja, prema jednoj ili više izabranih mera razlike. Kod slika ograničenje može biti postavljeno preko [[Perceptivno rastojanje|perceptivnog rastojanja]].

## Jednostavan primer
U ogledu sa fotografijom crvene kocke sudija postavi dozvoljenu razliku izgleda na 0,05 po izabranoj meri. Kopija sa razlikom 0,04 zadovoljava ograničenje. Kopija sa razlikom 0,08 prelazi budžet. Brojevi su ilustrativni i ne određuju univerzalnu granicu ljudskog opažanja.

## Primer
Vidik ispituje UnMarker na referentnoj fotografiji drveća i automobila. Postupak traži promene koje oslabljuju žig, uz ograničenja odstupanja od početne fotografije. U optimizaciji prekoračenje granice izaziva kaznu koja usmerava dalje izmene. Redakcija proverava i izlazne slike, jer prolazak brojčane granice ne garantuje očuvanje svih važnih detalja.

## Kontraprimer
**Agencija Vidik.** [[Prag odluke]] kojim provera iz ocene određuje nalaz žiga ima drugu ulogu. Budžet izmene ograničava promenu sadržaja u odnosu na početnu verziju.

## Napomene
- Budžet izmene pripada ograničenjima [[Model pretnje|modela pretnje]] i konkretnog eksperimenta. Broj mora biti naveden zajedno sa merom, njenom verzijom i načinom računanja.
- Veći budžet proširuje skup dozvoljenih izmena, ali ne garantuje uspešan [[Napad uklanjanjem|napad uklanjanjem]] niti neprimetne promene.
- UnMarker kombinuje perceptivna ograničenja i dodatna ograničenja razlike piksela, prema fazi i rezoluciji slike. Primer na slajdu izdvaja samo jednu granicu radi razumevanja.
- Budžet ovde označava dozvoljenu promenu sadržaja. Broj poziva detektoru i vreme računanja zasebna su ograničenja.
