---
tip: pojam
aliases: [spatial inconsistency, prostorna nekonzistentnost]
izvor: M. Huh, A. Liu, A. Owens, A. A. Efros, „Fighting Fake News: Image Splice Detection via Learned Self-Consistency“, ECCV 2018; L. Verdoliva, „Media Forensics and DeepFakes: An Overview“, IEEE Journal of Selected Topics in Signal Processing, 14(5), 2020
---
# Prostorna nedoslednost (spatial inconsistency)

## Definicija
Prostorna nedoslednost je neslaganje osobina različitih prostornih delova istog primerka sadržaja, poput šuma, teksture, oštrine, osvetljenja ili geometrije, koje se ne može objasniti prirodnim karakteristikama sadržaja ili očekivanim načinom njegovog nastanka. Delovi primerka koji su nastali na isti način, na primer jednim snimanjem, istim uređajem i istom obradom, dele te osobine, pa se osobine jednog dela mogu predvideti iz osobina ostalih. Prostorna nedoslednost postoji kada neki deo od tog predviđanja odstupa, i ukazuje na to da taj deo nije nastao na isti način kao ostatak primerka.

## Jednostavan primer
Na grupnoj fotografiji u školskom almanahu glava jednog učenika preuzeta je sa druge fotografije. Svetlo u sali dolazi sleva, pa senke na licima i telima svih učenika padaju udesno. Na licu tog učenika senka pada ulevo, iako mu telo ima senku udesno kao i ostali. Jedan izvor svetla ne može da baci senke u suprotnim smerovima na istoj osobi, pa je lice nedosledno sa ostatkom fotografije.

## Primer
Fotografija navodne poplave u centru Kraljeva, koju nalog „očevidac“ šalje agenciji Vidik, prikazuje noćnu scenu. Zgrade i nebo imaju zrnast šum kakav imaju noćni snimci telefonom iz arhive primljenih fotografija, a površina vode na ulici je potpuno glatka, bez šuma. Senzor telefona isti je za ceo kadar, pa bi šum na noćnom snimku morao da bude sličan u svim delovima slike. Razlika u šumu je prostorna nedoslednost.

## Kontraprimer
**Opšti slučaj.** Na portretu je lice oštro, a pozadina mutna, jer je fotoaparat izoštren na lice. To nije prostorna nedoslednost: mutna pozadina je očekivana posledica snimanja sa malom dubinom polja.

**Agencija Vidik.** Na noćnoj fotografiji saobraćajne nesreće farovi su presvetljeni, a ulica tamna. Razlika u osvetljenju potiče od samih izvora svetla u sceni, pa nije nedoslednost.

## Napomene
- Prostorna nedoslednost se traži poređenjem delova istog primerka, na primer [[Isečak slike|isečaka slike]], a ne poređenjem primerka sa drugim primercima. Huh i dr. zato uče model samo na stvarnim fotografijama, bez ijedne montirane fotografije, i on ipak pronalazi ubačene delove.
- Nedoslednost može da potiče od ubacivanja dela iz drugog izvora ili od generisanja, kada generativni model različite delove slike ne uskladi; u drugom slučaju ona je jedan od [[Trag generatora|tragova generatora]].
- Kod videa se, pored prostorne, posmatra i [[Vremenska nedoslednost|vremenska nedoslednost]].
- Neka neslaganja, na primer različit šum u dva dela slike, jasnije se vide kada se svaki deo posebno prikaže u [[Frekvencijski domen|frekvencijskom domenu]]: [[Spektralni artefakt]] koji postoji samo u jednom delu slike je prostorna nedoslednost.
- Delovi koji odstupaju od ostatka primerka polazna su tačka [[Lokalizacija generisanog sadržaja|lokalizacije generisanog sadržaja]].
