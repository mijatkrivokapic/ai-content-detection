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

### Modeli kojima se služi nalog „očevidac“
- **Jezički model**: piše opis događaja; eksplicitni model sa rečnikom od oko 100 000 tokena. Pri uzorkovanju ugrađuje vodeni žig čiji ključ drži proizvođač modela, koji primaocima sadržaja nudi uslugu provere žiga.
- **Model lica (StyleGAN)**: pravi profilnu fotografiju; treniran na skupu FFHQ (oko 70 000 portreta sa Flickra). Fotografiju pravi iz vektora od 512 brojeva uzorkovanih iz standardne normalne raspodele; implicitni model.
- **Model slika iz teksta**: pravi fotografiju poplave iz prompta; radi u latentnom prostoru, sa enkoderom i dekoderom koji prevode između piksela i latentnog prostora. Ugrađuje vodeni žig u početni šum. To je latentni difuzioni model: sliku dobija postepenim uklanjanjem šuma u latentnom prostoru.

### Sistemi
- **Prijemni portal**: aplikacija preko koje dopisnici i građani šalju materijal redakciji; pošiljalac ima nalog sa imenom i profilnom fotografijom.
- **Filter neželjene pošte**: klasifikator koji ocenjuje da li je poruka pristigla u redakciju neželjena.
- **Detektori generisanog sadržaja**: zaseban detektor za tekst i za fotografije; svaki primerku pristiglom preko prijemnog portala dodeljuje ocenu i odlučuje da li je generisan. Detektor za tekst kao ocenu daje perpleksnost teksta iz ugla jezičkog modela. Detektor fotografija daje ocenu od 0 do 1; to je naučeni detektor, treniran na arhivi primljenih fotografija, označenih kao negenerisane, i na 40 000 fotografija generisanih modelom lica i modelom slika iz teksta. Sastoji se od ekstraktora obeležja (konvoluciona mreža ResNet-50, prethodno trenirana na skupu ImageNet), koji fotografiji dodeljuje vektor od 2048 brojeva, i linearnog klasifikatora; pri treniranju je svaka fotografija sa verovatnoćom 1/2 zamućena i sa verovatnoćom 1/2 kompresovana JPEG-om. Ova prva verzija je fino podešena: ResNet-50 je ceo dotreniran za detekciju. Agencija ispituje i drugu verziju detektora fotografija: deo modela CLIP koji obrađuje slike (ViT-L/14, 768 obeležja) ostaje nepromenjen, a samo linearni klasifikator trenira se na arhivi primljenih fotografija i na fotografijama generisanim modelom lica, bez ijedne fotografije iz modela slika iz teksta. Za fotografije za koje se sumnja da potiču od difuzionog modela agencija ispituje i dva detektora zasnovana na rekonstrukciji: AEROBLADE, koji meri grešku rekonstrukcije autoenkodera modela slika iz teksta, i DIRE, koji fotografiju inverzijom vraća u šum i iz njega je ponovo generiše.

### Podaci
- **Izveštaji dopisnika**: tekstovi koje dopisnici pišu sa terena, najčešće o saobraćajnim nesrećama na putevima i nevremenu; imaju prepoznatljiv rečnik (npr. „u krivini“).
- **Arhiva primljenih fotografija**: oko 40 000 fotografija koje su građani poslali preko prijemnog portala; pretežno noćni i mutni snimci telefonom sa mesta saobraćajnih nesreća i nevremena.

### Procesi
- **Prijem i provera materijala**: materijal pristigao preko prijemnog portala proverava se pre objave.
