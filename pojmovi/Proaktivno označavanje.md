---
tip: pojam
aliases: [proactive marking, proactive watermarking, označavanje pre objave]
izvor: R. San Roman i dr., „Proactive Detection of Voice Cloning with Localized Watermarking“, ICML 2024; NIST AI 100-4, Reducing Risks Posed by Synthetic Content, 2024, odeljak 3.1
---
# Proaktivno označavanje (proactive marking)

## Definicija
Proaktivno označavanje je mera u kojoj onaj ko pravi ili objavljuje sadržaj pre objave u njega ugrađuje [[Vodeni žig|vodeni žig]] ili mu dodaje potpisan [[Metapodatak o poreklu|metapodatak o poreklu]], da bi se poreklo kopija tog sadržaja kasnije moglo proveriti.

## Jednostavan primer
Savez sudija pre objave zapisnika sa svog turnira traži da ovlašćeni sudija potpiše zaglavlje. Kada se pojavi sporan zapisnik, Savez prvo gleda zaglavlje: ako potpis važi, zapisnik je sa njegovog turnira i nije menjan. Da zapisnici nisu označeni pre objave, Savez bi mogao samo da broji šestice i nagađa.

## Primer
Agencija Vidik svaku audio vest pre objave označava žigom alata AudioSeal, a fotografije potpisuje po standardu C2PA. Na društvenoj mreži pojavi se snimak vesti agencije sa rečenicom koju ona nije objavila. Provera po kratkim odsečcima nalazi žig svuda osim u toj rečenici, pa se vidi šta je ubačeno. Sadržaj ovde nije generisan, a žig znači „objavio Vidik“.

## Kontraprimer
**Kocka.** Brojanje šestica u tuđem zapisniku nije proaktivno označavanje: zapisnik niko nije pripremio za proveru, pa se zaključuje iz samih brojeva.

**Agencija Vidik.** Provera primljene glasovne poruke alatom AudioSeal nije proaktivno označavanje i retko nešto kaže. Nalaz je pozitivan samo ako je generator te poruke ugradio isti žig.

## Napomene
- Proizvođači generativnih modela rade isto sa svojim izlazom: SynthID je proaktivno označavanje [[Generisani sadržaj|generisanog sadržaja]]. Evropska uredba o veštačkoj inteligenciji (član 50) takvo označavanje traži od 2. avgusta 2026, a od sistema koji su već bili na tržištu od 2. decembra 2026.
- Potpis i žig razlikuju se po mestu i po tome šta govore. Potpis stoji u metapodacima uz sadržaj, kaže ko je potpisao i da li je sadržaj posle toga menjan, a gubi se kada se metapodaci obrišu. Žig je u samom sadržaju, pa ostaje i bez metapodataka, dok ga obrada ne ošteti.
- AudioSeal, Watermark Anything i Video Seal imaju javno dostupne modele i za ugradnju i za proveru. Zato isti žig može da ugradi bilo ko ([[Falsifikovanje žiga]]), pa žig sam nije dokaz porekla. Dokaz je potpis, a žig pomaže da se potpisani zapis pronađe kada je izbrisan iz fajla.
- Agencija AFP je na izborima u SAD 2024. isprobala oba načina zajedno: prototip Nikonovog fotoaparata potpisao je fotografiju po standardu C2PA, a pre objave je u nju ugrađen žig firme IMATAG.
- Pre izbora žiga proverava se njegova [[Robusnost detekcije|robusnost]] na obradu koju sadržaj prolazi posle objave.
- Odsustvo sopstvenog žiga ne dokazuje da kopija nije iz agencije, jer je žig mogao da nestane pri obradi.
