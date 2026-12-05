---
tip: pojam
aliases: [evidence aggregation, score aggregation, agregacija ocena]
izvor: J. Kirchenbauer i dr., „On the Reliability of Watermarks for Large Language Models“, ICLR 2024
---
# Agregacija dokaza (evidence aggregation)

## Definicija
Agregacija dokaza je postupak kombinovanja pojedinačnih rezultata analize ili provere različitih delova primerka sadržaja u jedinstveni rezultat, na osnovu kojeg se donosi odluka o poreklu sadržaja ili prisustvu [[Vodeni žig|vodenog žiga]], uz uvažavanje statističkih osobina i međusobne zavisnosti pojedinačnih dokaza. Pojedinačni rezultati, na primer ishod provere jednog tokena ili ocena jednog isečka slike, obično su preslabi za odluku. Agregacija ih sažima u jednu vrednost, na primer zbir, prosek ili najveću ocenu, i za tu vrednost određuje raspodelu pod [[Nulta hipoteza|nultom hipotezom]], da bi [[Prag odluke|prag odluke]] zadržao očekivanu [[Stopa lažno pozitivnih nalaza|stopu lažno pozitivnih nalaza]]. Rezultati koji zavise jedan od drugog, kao što su ocene delova koji se preklapaju, ne računaju se kao nezavisni dokazi.

## Jednostavan primer
Treba proveriti da li je novčić namešten na glavu, iz 100 bacanja podeljenih u 10 blokova po 10. Pravilo „namešten je ako bar jedan blok ima 9 ili 10 glava“ izgleda strogo, jer jedan blok poštenog novčića to postiže u samo oko 1,1% slučajeva. Blokova je ipak deset, pa pravilo pošten novčić pogrešno označi u oko 10% slučajeva. Pravilo „namešten je ako je u svih 100 bacanja palo bar 65 glava“ pogrešno označi pošten novčić u oko 0,18% slučajeva, a novčić na koji glava pada sa verovatnoćom 0,7 otkrije u oko 88% slučajeva, češće od prvog pravila, koje ga otkrije u oko 80%. Zbir koristi ukupan broj glava, a pravilo po blokovima najveći broj glava u jednom bloku. Oba su agregacije, ali imaju različite raspodele rezultata i pragove.

## Primer
Usluga provere proizvođača jezičkog modela za svaki token opisa događaja proverava da li je na zelenoj listi. Svaka takva provera je pojedinačni dokaz, preslab za odluku. Usluga ih sabira u broj zelenih tokena, 123 od 300, i iz zbira računa [[Z-skor|z-skor]] 6,4, koji poredi sa pragom z > 4. Ako se u opisu isti par susednih tokena javi dva puta, oba puta daje isti ishod, jer zelenu listu određuju ključ i prethodni token, pa se takvi ponovljeni dokazi ne računaju kao nezavisni.

## Kontraprimer
**Opšti slučaj.** Odluka o novčiću doneta samo na osnovu prvog bacanja nije agregacija dokaza, jer ne kombinuje rezultate više opažanja.

**Agencija Vidik.** Kada urednik za fotografiju poplave dobije ocenu detektora fotografija i odvojeno odgovor provere žiga, pa odluči na osnovu oba, to nije agregacija dokaza u smislu ove beleške: oba dokaza odnose se na ceo primerak, a ne na njegove različite delove.

## Napomene
- Način agregacije određuje stopu lažno pozitivnih nalaza: pravilo „bar jedan deo je sumnjiv“ podiže je sa brojem delova, kao u jednostavnom primeru, pa se prag za takvo pravilo postavlja strože.
- Kirchenbauer i dr. proveravaju žig i u tekstu u kome je samo deo generisan, tako što z-skor računaju u prozorima različite dužine i uzimaju najveći; prag se tada određuje za najveću vrednost, a ne za jedan prozor.
- [[Lokalizacija generisanog sadržaja]] i agregacija idu u suprotnim smerovima: lokalizacija daje rezultat po delovima, a agregacija od rezultata po delovima pravi jedan.
- Provera [[Redundantnost žiga|redundantnog žiga]] iz dela primerka je agregacija nad manjim brojem dokaza: z-skor polovine opisa događaja, 4,62, manji je od z-skora celog opisa, 6,4, ali i dalje prelazi prag.
