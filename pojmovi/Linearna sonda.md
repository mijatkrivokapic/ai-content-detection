---
tip: pojam
aliases: [linear probe, linear probing, linearni probni klasifikator, sonda]
izvor: G. Alain, Y. Bengio, „Understanding intermediate layers using linear classifier probes“, arXiv:1610.01644, 2016; U. Ojha, Y. Li, Y. J. Lee, „Towards Universal Fake Image Detectors that Generalize Across Generative Models“, CVPR 2023
---
# Linearna sonda (linear probe)

## Definicija
Linearna sonda je linearni klasifikator treniran nad [[Vektor obeležja|vektorima obeležja]] koje daje [[Ekstraktor obeležja|ekstraktor obeležja]] [[Prednaučeni model|prednaučenog modela]], pri čemu se parametri ekstraktora tokom treniranja ne menjaju.

## Jednostavan primer
Procenjivač θ iz beleške [[Prednaučeni model]] ostaje kakav jeste. Na označenim zapisnicima trenira se samo pravilo „zapisnik je generisan ako je procena θ veća od praga“, odnosno samo jedna težina i jedan pomeraj.

## Primer
Druga verzija detektora fotografija agencije Vidik koristi deo modela CLIP koji obrađuje slike ([[Vizuelno-jezički model]]) kao ekstraktor sa 768 obeležja. Ekstraktor se ne menja. Trenira se samo 768 težina i jedan pomeraj, na arhivi primljenih fotografija i na licima iz modela lica. Prema Ojha i dr. (2023), takav detektor fotografije iz difuzionih modela prepoznaje znatno bolje od detektora čiji je ceo ekstraktor treniran na licima iz GAN-a, iako nijedan primerak difuzionog modela nije video.

## Kontraprimer
**Agencija Vidik.** Prva verzija detektora fotografija, ResNet-50 iz beleške [[Ekstraktor obeležja]], nije linearna sonda, iako se završava linearnim klasifikatorom: tokom treniranja menjao se i ekstraktor ([[Fino podešavanje]]).

## Napomene
- Sonda ima malo parametara, pa se trenira brzo i na malom trening skupu.
- Pošto se ekstraktor ne menja, sonda može da koristi samo svojstva koja ekstraktor već meri. Ako ih ekstraktor ne meri, sonda ih ne može naučiti.
- Ojha i dr. umesto sonde koriste i klasifikator najbližeg suseda: fotografija dobija oznaku trenirajućeg primerka čiji joj je vektor obeležja najbliži. I on ne menja ekstraktor.
- Prevod „sonda“ nije ustaljen; doslovan je prevod engleskog „probe“.
