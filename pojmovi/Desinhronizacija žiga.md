---
tip: pojam
aliases: [watermark desynchronization, desynchronization attack, desinhronizacija, gubitak sinhronizacije]
izvor: V. Licks, R. Jordan, „Geometric Attacks on Image Watermarking Systems“, IEEE MultiMedia, 12(3), 2005
---
# Desinhronizacija žiga (watermark desynchronization)

## Definicija
Desinhronizacija žiga je gubitak usklađenosti između položaja, redosleda ili međusobnih odnosa elemenata sadržaja koji nose informaciju o [[Vodeni žig|vodenom žigu]] i elemenata na kojima [[Detektor|detektor]] očekuje tu informaciju, usled čega detekcija može biti neuspešna čak i kada žig nije uklonjen. Žig je u primerku i dalje prisutan, ali ga provera traži na pogrešnim mestima ili u pogrešnom redosledu. Nastaje izmenama koje pomeraju ili preuređuju elemente sadržaja, kao što su rotacija, isecanje i promena razmere slike, ubrzanje ili usporenje zvuka, ili umetanje i brisanje reči, a ne izmenama koje brišu sam obrazac žiga.

## Jednostavan primer
Tajna poruka je skrivena u običnom pismu, a čita se kroz karton sa prorezima koji se položi preko lista. Ako se karton pomeri za jedan red naniže, kroz proreze se vide pogrešna slova i poruka izgleda kao besmislica. Nijedno slovo pisma nije promenjeno i poruka je i dalje u njemu: izgubljeno je samo poklapanje proreza i slova.

## Primer
Model slika iz teksta ugrađuje žig u početni šum fotografije poplave, a provera očekuje obrazac na tačno određenim položajima. Ako nalog „očevidac“ fotografiju zarotira za nekoliko stepeni i blago je iseče na ivicama, scena ostaje ista, ali elementi koji nose obrazac više nisu na položajima na kojima ih provera traži. Ako provera ne vrati sliku u prvobitni položaj, agencija Vidik dobija odgovor da žiga nema.

## Kontraprimer
**Opšti slučaj.** Ako se slova u pismu koja čine tajnu poruku izbrišu i zamene drugim, poruka je uništena, a ne desinhronizovana: nijedno pomeranje kartona je ne vraća.

**Agencija Vidik.** Kompresija fotografije menja vrednosti piksela, a ne njihov položaj. Ona može da oslabi žig, ali nije desinhronizacija.

## Napomene
- Desinhronizacija se može poništiti ako provera pronađe izmenu i vrati sadržaj u prvobitni raspored, na primer okretanjem slike nazad. Uklonjen žig se ne može vratiti.
- Licks i Jordan svrstavaju geometrijske izmene slike (rotacija, promena razmere, isecanje, lokalna izobličenja) u napade koji ne uklanjaju žig, nego narušavaju sinhronizaciju između žiga i detektora.
- Kod teksta je žig čija zelena lista zavisi od prethodnog tokena osetljiv na umetanje i brisanje reči, jer se menja par susednih tokena na kom se proverava.
- Kod [[Žig raširenog spektra|žiga raširenog spektra]] provera zbira komponente na poznatim položajima, pa pomeranje za samo jedan element može da poništi slaganje sa obrascem.
- Namerna desinhronizacija ima isti cilj kao [[Napad uklanjanjem|napad uklanjanjem]], da detektor primerak ne označi kao generisan, ali to postiže pomeranjem elemenata, a ne njihovim brisanjem. [[Robusnost detekcije|Robusnost]] na takve izmene zahteva proveru koja ume ponovo da uspostavi sinhronizaciju.
- [[Redundantnost žiga|Redundantnost]] štiti od gubitka delova primerka, a ne od pomeranja: ako su svi primerci obrasca pomereni istom izmenom, nijedan se ne nalazi na očekivanom mestu.
