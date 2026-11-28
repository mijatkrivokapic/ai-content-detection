---
tip: pojam
aliases: [temporal inconsistency, vremenska nekonzistentnost]
izvor: D. Güera, E. J. Delp, „Deepfake Video Detection Using Recurrent Neural Networks“, IEEE AVSS 2018; L. Verdoliva, „Media Forensics and DeepFakes: An Overview“, IEEE Journal of Selected Topics in Signal Processing, 14(5), 2020
---
# Vremenska nedoslednost (temporal inconsistency)

## Definicija
Vremenska nedoslednost je neslaganje osobina ili odnosa između vremenski povezanih delova istog primerka sadržaja koje odstupa od očekivanog vremenskog kontinuiteta i ne može se objasniti prirodnim kretanjem, promenom scene ili legitimnom obradom sadržaja. U zapisu koji je nastao neprekidnim snimanjem susedni kadrovi videa i susedni odsečci zvuka menjaju se postepeno i u skladu sa kretanjem u sceni: isti predmet zadržava oblik, boju i položaj u odnosu na okolinu, a isti glas zadržava boju. Vremenska nedoslednost je odstupanje od tog kontinuiteta, kao što je predmet koji se pojavi, nestane ili promeni bez uzroka, lice koje treperi ili osvetljenje koje skače između kadrova.

## Jednostavan primer
U sceni filma glumac sedi za stolom sa punom čašom vode. U sledećem kadru čaša je napola prazna, a u kadru posle toga ponovo puna, iako glumac nijednom nije pio. Voda ne može sama da nestane i da se vrati, pa scena nije vremenski dosledna. Takve greške nastaju kada se jedna scena sastavlja od kadrova snimljenih u različitim ponavljanjima.

## Primer
Snimak navodnog incidenta koji nalog „očevidac“ šalje agenciji Vidik prikazuje automobil koji stoji pored puta. U prvih nekoliko sekundi registarska tablica ima jedan niz znakova, a nekoliko kadrova kasnije, bez reza i bez pomeranja kamere, drugi. Automobil koji stoji ne menja tablicu, pa redakcija snimak ne objavljuje bez dodatne provere.

## Kontraprimer
**Opšti slučaj.** Lopta koja se na snimku utakmice u svakom kadru nalazi na drugom mestu nije vremenski nedosledna: promena položaja je posledica prirodnog kretanja.

**Agencija Vidik.** Izveštaj dopisnika sa snimkom koji posle reza prelazi sa mesta nesreće na izjavu svedoka u drugoj ulici nije vremenski nedosledan: nagla promena je promena scene. Ni kratko zamućenje kadra pri kompresiji snimka za prenos nije nedoslednost, jer je posledica legitimne obrade.

## Napomene
- Vremenska nedoslednost je za video ono što je [[Prostorna nedoslednost|prostorna nedoslednost]] za sliku; snimak može imati obe.
- Kada model menja lice u videu kadar po kadar, svaki kadar nastaje odvojeno, pa se boja kože, osvetljenje i ivice lica blago razlikuju od kadra do kadra. Güera i Delp zato detekciju zasnivaju na nizu kadrova: neuronska mreža izdvaja osobine svakog kadra, a rekurentna mreža uči kako se one menjaju kroz vreme.
- Kod zvuka vremenska nedoslednost može biti nagla promena boje glasa ili šuma pozadine usred rečenice, vidljiva u [[Spektrogram|spektrogramu]].
- Vremenska nedoslednost pokazuje da snimak nije nastao jednim neprekidnim snimanjem; da li je u pitanju generisanje ili montaža utvrđuje se dodatnom proverom.
- Vremenska nedoslednost se uočava iz samog sadržaja, bez ključa i bez saradnje generatora, pa je osnova za [[Detekcija bez žiga|detekciju bez žiga]] kod videa i zvuka. Kada potiče od generisanja, jedan je od [[Trag generatora|tragova generatora]].
- Kadrovi ili odsečci u kojima se nedoslednost javlja pokazuju koji je deo snimka izmenjen, pa su polazna tačka [[Lokalizacija generisanog sadržaja|lokalizacije generisanog sadržaja]].
