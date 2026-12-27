---
tip: kontekst
uloga: primarni
---
# Novinska agencija Vidik

Vidik je izmišljena novinska agencija koja prikuplja fotografije, video snimke, audio zapise i tekstove od dopisnika, građana i sa društvenih mreža, proverava ih i objavljuje na svom portalu i prosleđuje medijima pretplatnicima. Pogodna je za ilustraciju teme jer prima sadržaj svih modaliteta iz izvora različite pouzdanosti, a objava generisanog sadržaja kao autentičnog direktno šteti njenom ugledu.

## Elementi

### Ljudi i uloge
- **Redakcija**: urednici i novinari koji odlučuju o objavi.
- **Dopisnici**: saradnici na terenu koji šalju materijal.
- **Građani očevici**: spoljni pošiljaoci materijala, identifikovani samo nalogom.
- **Nalog „očevidac“**: lažni nalog na prijemnom portalu, sa generisanom profilnom fotografijom; šalje redakciji snimak navodnog incidenta i opis događaja generisan jezičkim modelom, kao i fotografiju navodne poplave u centru Kraljeva generisanu iz prompta.
- **Nalog „očevidac“, drugi pokušaj**: istu generisanu fotografiju poplave prikazuje na monitoru i fotografiše telefonom koji potpisuje po standardu C2PA, pa nova fotografija ima ispravan potpis. Ponovno snimanje je oslabilo tragove generatora, pa joj detektor fotografija A daje ocenu ispod praga. Redakcija nema ranije poznat broj telefona za ovaj nalog.
- **Lažni poziv „dopisnika“**: poziv redakciji glasom kloniranim iz ranijih priloga dopisnika, sa zahtevom da se vest odmah objavi.
- **Nalog „meštanin“**: nalog na prijemnom portalu koji šalje izveštaj o nevremenu u Čačku, od 200 tokena, i fotografiju drveća palog na automobile. Oba je napravio javnim četbotom. Izveštaj je poslao bez izmena, a fotografiju je snimio ekranom i smanjio, pa je metapodatak o poreklu izgubljen.

### Modeli kojima se služi nalog „očevidac“
- **Jezički model**: piše opis događaja; eksplicitni model sa rečnikom od oko 100 000 tokena. Pri uzorkovanju ugrađuje vodeni žig čiji ključ drži proizvođač modela, koji primaocima sadržaja nudi uslugu provere žiga. Doteran je uz model nagrade koji je od dva opisa događaja birao uverljiviji.
- **Model lica (StyleGAN)**: pravi profilnu fotografiju; treniran na skupu FFHQ (oko 70 000 portreta sa Flickra). Fotografiju pravi iz vektora od 512 brojeva uzorkovanih iz standardne normalne raspodele; implicitni model.
- **Model slika iz teksta**: pravi fotografiju poplave iz prompta; radi u latentnom prostoru, sa enkoderom i dekoderom koji prevode između piksela i latentnog prostora. Ugrađuje vodeni žig u početni šum. To je latentni difuzioni model: sliku dobija postepenim uklanjanjem šuma u latentnom prostoru.

### Javni četbot i provera porekla
- **Javni četbot**: besplatan četbot velikog proizvođača, po uzoru na Gemini i SynthID. Njime se služi nalog „meštanin“. Jezički model četbota ugrađuje vodeni žig turnirskim uzorkovanjem: g-vrednosti određuju ključ proizvođača i četiri prethodna tokena, turnir ima 30 slojeva, a posle ponovljenog konteksta token se bira bez turnira. Model za slike četbota svaku fotografiju, i generisanu i stvarnu koju je korisnik dao na izmenu, posle nastanka označava naučenim žigom sa porukom od 32 bita (identifikator modela i verzije) i dodaje joj digitalno potpisan metapodatak o poreklu po standardu C2PA.
- **Portal za proveru porekla**: usluga proizvođača javnog četbota, po uzoru na SynthID Detector, na kojoj agencija kao medij partner besplatno proverava tekst, fotografiju, video ili audio zapis. Daje jedan od tri nalaza: „žig otkriven“, „žig nije otkriven“ i „neodređeno“.

### Sistemi
- **Službeni telefoni dopisnika**: fotoaparat telefona svaku fotografiju digitalno potpisuje metapodatkom o poreklu po standardu C2PA, sa podacima o uređaju i vremenu snimanja.
- **Program za proveru potpisa**: u metapodatku o poreklu proverava potpis, lanac poverenja i opoziv sertifikata; ima ugrađenu listu poverenja C2PA. Sertifikat službenog telefona potpisuje proizvođač telefona, a sertifikat proizvođača izdavalac sa liste.
- **Prijemni portal**: aplikacija preko koje dopisnici i građani šalju materijal redakciji; pošiljalac ima nalog sa imenom i profilnom fotografijom.
- **Filter neželjene pošte**: klasifikator koji ocenjuje da li je poruka pristigla u redakciju neželjena.
- **Detektor za tekst**: tekstu pristiglom preko prijemnog portala dodeljuje perpleksnost iz ugla jezičkog modela. Tekst sa perpleksnošću ispod izabranog praga označava kao generisan.
- **Detektor fotografija A (prva verzija)**: naučeni detektor koji fotografiji dodeljuje ocenu od 0 do 1; viša ocena znači da je fotografija verovatnije generisana. Treniran je na arhivi od oko 40 000 primljenih fotografija, označenih kao negenerisane, i na 40 000 fotografija generisanih modelom lica i modelom slika iz teksta. Sastoji se od ekstraktora obeležja (konvoluciona mreža ResNet-50, prethodno trenirana na skupu ImageNet), koji fotografiji dodeljuje vektor od 2048 brojeva, i linearnog klasifikatora. Pri treniranju je svaka fotografija sa verovatnoćom 1/2 zamućena i sa verovatnoćom 1/2 kompresovana JPEG-om. ResNet-50 je ceo fino podešen za detekciju. U primerima u kojima verzija detektora fotografija nije posebno navedena podrazumeva se A.
- **Detektor fotografija B (druga, eksperimentalna verzija)**: koristi deo modela CLIP koji obrađuje slike (ViT-L/14, 768 obeležja). Ekstraktor ostaje nepromenjen, a samo linearni klasifikator trenira se na stvarnim fotografijama iz arhive i na fotografijama generisanim modelom lica, bez ijedne fotografije iz modela slika iz teksta. Model slika iz teksta zato je neviđeni generator za B, ali ne i za A. To ne određuje unapred ishod provere svake njegove fotografije.
- **Eksperimentalni detektori zasnovani na rekonstrukciji**: za fotografije za koje se sumnja da potiču od difuzionog modela agencija ispituje AEROBLADE, koji meri grešku rekonstrukcije autoenkodera modela slika iz teksta, i DIRE, koji fotografiju inverzijom vraća u šum i iz njega je ponovo generiše.

### Podaci
- **Referentni tekst za ispitivanje žiga**: izveštaj naloga „meštanin“ o nevremenu, kao u prezentaciji 2 runde 4. U didaktičkom primeru navodi tri stabla oborena u Čačku. Redakcija čuva početnu i preformulisanu verziju, poredi značenje i podatke i ispituje nalaz žiga. Za procenu sličnosti može porediti vektore početnog i preformulisanog teksta kosinusnom sličnošću, koristeći isti model za oba prikaza. Lokalni eksperiment SynthID-Text-a u prezentaciji nije predstavljen kao provera trenutnog Geminija.
- **Alat za preformulisanje u kontrolisanom ogledu**: zaseban sistem koji dobija gotov tekst i preformuliše ga. Referentno ispitivanje ETH-a koristi DIPPER-11B uz izvorni Llama2-7B sa SynthID-Text-om. Generator, parafrazer i detektor imaju odvojene uloge. Primeri na srpskom su ilustrativni.
- **Referentna fotografija za ispitivanje žiga**: fotografija drveća palog na automobile koju je napravio javni četbot, kao u prezentaciji 2 runde 4. Portal proizvođača pre obrade potvrđuje žig. Redakcija čuva početnu kopiju i poredi je sa radnim kopijama iz ispitivanja otpornosti.
- **Lokalno ispitivanje otpornosti**: redakcija u kontrolisanom ogledu preformuliše tekstove ili obrađuje radne kopije referentnih fotografija, bez ključa ili internih težina provere. Tokom obrade ne poziva portal. Pre obrade zadaje dozvoljeni obim izmene prema izabranoj meri, a po završetku meri rezultate i vizuelni kvalitet. Brojevi ovih primera su ilustrativni, a objavljeni rezultati UnMarker-a navode se odvojeno.
- **Izveštaji dopisnika**: tekstovi koje dopisnici pišu sa terena, najčešće o saobraćajnim nesrećama na putevima i nevremenu; imaju prepoznatljiv rečnik (npr. „u krivini“).
- **Evidencija saradnika**: brojevi telefona dopisnika, uneti pri početku saradnje; služi za proveru drugim kanalom.
- **Snimak direktora fabrike**: stvaran snimak na kome direktor naređuje ispuštanje otpada u reku; direktor tvrdi da je generisan.
- **Arhiva primljenih fotografija**: oko 40 000 fotografija koje su građani poslali preko prijemnog portala; pretežno noćni i mutni snimci telefonom sa mesta saobraćajnih nesreća i nevremena.

### Procesi
- **Prijem i provera materijala**: materijal pristigao preko prijemnog portala proverava se pre objave.
- **Ručna provera**: materijal za koji provera ne daje odluku redakcija proverava sama: od pošiljaoca traži izvorni fajl i poredi materijal sa drugim izvorima.
- **Obim provere prema šteti**: program uvek pokreće detektor i, ako potpis postoji, proverava potpis, lanac poverenja i opoziv; za materijal srednje moguće štete traže se i drugi, nezavisni izvori, a za veliku, na primer optužbu, i provera drugim kanalom, uz odluku urednika. Materijal bez potpisa se ne odbija samo zbog toga.
