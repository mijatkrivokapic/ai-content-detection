---
tip: kontekst
uloga: sekundarni
---
# Kocka

Bacanje kocke za igru. Služi za jednostavne primere koji pokazuju suštinu pojma pre primene u primarnom kontekstu: ishoda je samo šest, pa se verovatnoće mogu izračunati napamet.

## Elementi
- **Poštena kocka**: svaki broj pada sa verovatnoćom 1/6.
- **Nameštena kocka**: šestica pada sa verovatnoćom 1/2, a svaki od ostalih brojeva sa 1/10.
- **Parametar θ**: verovatnoća šestice u modelu kocke; ostalih pet brojeva podjednako deli preostalu verovatnoću.
- **Nepoznata kocka**: kocka čija se raspodela ne zna; zapisano je 600 njenih bacanja.
- **Crvena i plava kocka**: u džepu su crvena poštena i plava nameštena kocka.
- **Fotografija kocke**: sudija fotografiše crvenu kocku na svetlom stolu. Radne kopije služe za primere filtriranja, vizuelne sličnosti i žiga; nisu stvarni eksperimenti sa SynthID-om.
- **Aparat za bacanje**: uređaj koji baca kocku nepravilnog oblika i daje ishode, bez zapisanih verovatnoća.
- **Opis bacanja**: sudija opisuje ishod rečenicom, npr. „Plava kocka je pri prvom bacanju dala šesticu“. Preformulisane verzije treba da čuvaju ishod i ostale podatke, dok numerički zapisnik ostaje nepromenjen.
- **Ilustrativni vektori opisa bacanja**: sudija za geometrijski primer koristi vektore (1; 0) i (2; 0), koji pokazuju u istom smeru. To nisu stvarni izlazi embedding modela.
- **Zapisnik**: bacanja zapisana kao niz brojeva razdvojenih zarezom, npr. „6,1,6“.
- **Program sa žigom**: program koji „baca“ virtuelnu poštenu kocku, ali posle svake trojke češće bira peticu nego što bi to poštena kocka radila; par (3, 5) je ključ žiga, poznat samo autoru programa.
- **Zelena kocka**: nameštena na jedinicu; jedinica pada sa verovatnoćom 1/2, a svaki od ostalih brojeva sa 1/10.
- **Pravilo provere**: kocka se proglašava nameštenom ako u 10 bacanja padne bar k šestica; podrazumevano k = 4.
- **Varalica**: igrač koji pokušava da nameštenu kocku provuče kroz proveru, na primer prepravljanjem zapisnika.
- **Virtuelna kocka sa semenom**: program koji iz semena, broja od 1 do 1000, deterministički pravi zapisnik bacanja virtuelne poštene kocke; isto seme uvek daje isti zapisnik.
- **Turnirski program**: program koji „baca“ virtuelnu poštenu ili nameštenu kocku i ugrađuje žig. Za svako bacanje baci kocku dva puta i zapiše broj sa većom g-vrednošću, a pri jednakim g-vrednostima jedan od dva broja nasumično. G-vrednosti daje tablica ključa, koja za svaki prethodni broj navodi tri broja sa g-vrednošću 1 (npr. posle petice 1, 4 i 6); tablica je ključ žiga, poznat samo autoru programa. Podrazumevano ne preskače ponovljene prethodne brojeve; u režimu sa preskakanjem, posle prethodnog broja koji se u zapisniku već javio kao prethodni, baca bez turnira. Postoji u četiri verzije, označene brojevima od 0 do 3, i svaka ima svoju tablicu ključa.
- **Dvostruko pravilo provere**: kocka se proglašava nameštenom ako u 10 bacanja padne bar 5 šestica, a poštenom ako padnu najviše 2; za 3 ili 4 šestice nalaz je neodređen.
- **Zaglavlje zapisnika**: zapis iznad zapisnika o tome kojom kockom, kada i pred kojim sudijom je bacano; sudija ga digitalno potpisuje zajedno sa hešom zapisnika.
- **Savez sudija**: udruženje koje overava pečate sudija (pečat je oznaka kojom sudija potpisuje zaglavlje zapisnika), vodi imenik sa njihovim brojevima telefona i spisak opozvanih pečata. Igrači unapred imaju zvanični otisak pečata Saveza. Svakom igraču može da izda jedan žeton, na kome se vidi da je ispravan, a ne i kome je izdat.
- **Sudija S**: sudija koji vodi i potpisuje zapisnike za ovim stolom; pečat mu je overio Savez sudija.
- **Snimak bacanja**: video zapis bacanja za stolom. Jedan pokazuje nameštena bacanja koja varalica pušta sa ekrana, a drugi varalicu kako crvenu kocku zamenjuje plavom.
- **Skoro poštena kocka**: šestica pada sa verovatnoćom 1/5, a svaki od ostalih brojeva sa 4/25; pri pravilu „bar 5 šestica u 10 bacanja“ proglašava se nameštenom u oko 3% slučajeva.
- **Javljanje ishoda telefonom**: igrači koji nisu za stolom ishod bacanja saznaju kada im sudija S javi telefonom.
- **Naučeni par programa**: program za ugradnju, koji u gotov zapisnik od 100 bacanja ugrađuje žig izmenom nekoliko brojeva, i program za proveru, koji u zapisniku prepoznaje žig. Oba su neuronske mreže trenirane zajedno, uz oštećivanje zapisnika između njih (brisanje deset nasumičnih bacanja ili zamena pet brojeva).
