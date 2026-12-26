---
tip: pojam
aliases: [inconclusive result, abstention, selective prediction, uzdržavanje od odluke, neodređeno]
izvor: S. Gowal i dr., „SynthID-Image: Image watermarking at internet scale“, arXiv:2510.09263, 2025, odeljak 7; S. Dathathri i dr., Nature 634, 2024, Supplementary Information, odeljak C.8
---
# Neodređen nalaz (inconclusive result)

## Definicija
Neodređen nalaz je ishod provere u kome [[Detektor|detektor]] sa dva [[Prag odluke|praga odluke]] primerak ne proglašava ni generisanim ni negenerisanim, jer mu je ocena između donjeg i gornjeg praga.

## Jednostavan primer
Dvostruko pravilo provere proglašava kocku nameštenom ako u 10 bacanja padne bar 5 šestica, a poštenom ako padnu najviše 2; za 3 ili 4 šestice nalaz je neodređen. Crvena (poštena) kocka dobija neodređen nalaz u 21% slučajeva, a plava (nameštena) u 32%. Zauzvrat su obe greške manje nego kod Pravila provere sa jednim pragom od 4 šestice: crvena se proglašava nameštenom u 1,5% slučajeva umesto u 7%, a plava poštenom u 5,5% umesto u 17%.

## Primer
Portal za proveru porekla daje neodređen nalaz za dve fotografije. Prva je fotografija sivog neba u magli: na skoro jednoličnoj slici nema dovoljno detalja da bi se žig pouzdano ugradio i pročitao. Druga je fotografija građanina sa mesta nevremena, sa koje je javni četbot, na zahtev pošiljaoca, uklonio prolaznika: izmena je premala da bi pouzdano nosila žig. Redakcija obe šalje na ručnu proveru: od pošiljaoca traži izvornu fotografiju i poredi je sa drugim izvorima.

## Kontraprimer
**Kocka.** Nalaz „poštena“ za 2 šestice nije neodređen: odluka je doneta, iako može biti pogrešna.

**Agencija Vidik.** Nalaz „žig nije otkriven“ za fotografiju poplave naloga „očevidac“ nije neodređen nalaz: portal je odlučio da žiga javnog četbota nema. To ne znači da fotografija nije generisana, jer ju je napravio model slika iz teksta drugog proizvođača.

## Napomene
- Neodređen nalaz proširuje binarni detektor iz beleške [[Detektor]] trećim ishodom. Smanjuje obe vrste grešaka, a cena je deo primeraka o kojima se ne odlučuje.
- Uz [[Stopa lažno pozitivnih nalaza|stopu lažno pozitivnih nalaza]] i [[Stopa otkrivanja|stopu otkrivanja]] treba navesti i udeo neodređenih nalaza, jer stope izračunate samo na odlučenim primercima izgledaju bolje nego što jesu.
- SynthID-Image pragove određuje konformnim p-vrednostima na kalibracionom skupu, pa istovremeno ograničava obe stope grešaka, a udeo neodređenih nalaza se menja. SynthID-Text u istu svrhu koristi pragove zavisne od dužine teksta.
- Gemini kao česte razloge neodređenog nalaza navodi premalo detalja (jednostavan ili apstraktan sadržaj) i premalu izmenu.
