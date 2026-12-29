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
- **Vreća sa kockama**: 100 izmešanih kocki, od toga 10 plavih, nameštenih, i 90 crvenih, poštenih. Služi za primere u kojima je važno koliki je udeo nameštenih kocki.
- **Spisak ovlašćenih sudija**: vodi ga Savez sudija, udruženje koje organizuje i takmičenja. Sudija S je na spisku, a sudija X nije.
- **Fakultetski program**: program koji iz zapisnika računa da li je kocka nameštena; sudiji je ustupljen samo za nastavu.
- **Zapečaćena koverta**: u njoj se predaje zapisnik sa takmičenja Saveza sudija; svako ko je otvori na nju upisuje ime, vreme i razlog.
- **Zaglavlje zapisnika**: zapis iznad zapisnika o tome kojom kockom, kada i pred kojim sudijom je bacano; sudija ga digitalno potpisuje zajedno sa hešom zapisnika.
- **Naučeni par programa**: program za ugradnju, koji u gotov zapisnik od 100 bacanja ugrađuje žig izmenom nekoliko brojeva, i program za proveru, koji u zapisniku prepoznaje žig. Oba su neuronske mreže trenirane zajedno, uz oštećivanje zapisnika između njih (brisanje deset nasumičnih bacanja ili zamena pet brojeva).
