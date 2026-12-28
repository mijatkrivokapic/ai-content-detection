---
tip: pojam
aliases: [trust list, trust anchor list, lista pouzdanih izdavalaca]
izvor: C2PA Technical Specification 2.3, poglavlje o modelu poverenja (trust model); dokumentacija alata c2patool, odeljak „Configuring trust support“, https://github.com/contentauth/c2patool/blob/main/docs/usage.md
---
# Lista poverenja (trust list)

## Definicija
Lista poverenja je objavljen spisak sertifikata izdavalaca za koje onaj ko proverava prihvata da jemče za potpise na [[Metapodatak o poreklu|metapodacima o poreklu]]. Potpis je od poverenja ako njegov lanac sertifikata vodi do izdavaoca sa liste. Ispravan potpis čiji izdavalac nije na listi dokazuje samo da primerak i zapis nisu menjani posle potpisivanja, a ne i ko je potpisao.

## Jednostavan primer
Zaglavlje zapisnika potpisao je sudija X. Potpis je ispravan: posle potpisivanja nije promenjen nijedan broj. Savez sudija, međutim, vodi spisak ovlašćenih sudija, a sudije X na njemu nema, pa zaglavlje vredi koliko i tvrdnja nepoznatog čoveka. Isti zapisnik sa potpisom sudije S, koji je na spisku, Savez prihvata.

## Primer
Agencija Vidik je za probu fotografiju potpisala sertifikatom koji je sama napravila, u ime fotoaparata koji ne postoji. Alat za proveru vratio je stanje „Valid“ i upozorenje da potpisnik nije od poverenja. Stanje „Trusted“ vratio je tek kada je izdavalac tog sertifikata dodat na listu. Zato prijemni portal kao dokaz porekla prihvata samo „Trusted“, uz zvaničnu listu C2PA i izdavaoca sertifikata za službene telefone dopisnika.

## Kontraprimer
**Kocka.** Spisak svih sudija koji su ikada potpisali neki zapisnik nije lista poverenja, jer na njega dospeva svako ko potpiše.

**Agencija Vidik.** Spisak naloga dopisnika na prijemnom portalu nije lista poverenja: određuje ko sme da pošalje materijal, a ne čiji potpis u fajlu važi.

## Napomene
- Svaki sertifikat sa liste je jedno sidro poverenja (trust anchor), a niz sertifikata od potpisnika do njega je lanac poverenja (certification path). Lista poverenja je ceo spisak, koji neko sastavlja i menja.
- Sertifikat može da se opozove. Nikon je 2025. opozvao sve C2PA sertifikate izdate za fotoaparat Z6III, jer je greška dozvoljavala da fotoaparat potpiše i sliku koju nije snimio. Standard proveru opoziva ne zahteva, pa je alati često ne rade sami: biblioteka c2pa-rs, na kojoj radi c2patool, podrazumevano ne pita izdavaoca preko mreže (podešavanje `ocsp_fetch` je isključeno), a Adobe Inspect je potpis sa opozvanim Nikonovim sertifikatom prikazao kao ispravan (Golaszewski i dr., arXiv:2604.24890, 2026). Zato tu proveru treba uključiti.
- Pored zvanične liste postoji i starija, privremena lista, koja se više ne dopunjuje. Isti fajl zato može u dva alata da dobije različit ishod.
- Potpis od poverenja kaže ko je potpisao, a ne da je prizor istinit: potpisana fotografija može da prikazuje ekran sa generisanom slikom.
- Na zvaničnoj listi C2PA bilo je 24. 12. 2026. ukupno 38 sertifikata.
