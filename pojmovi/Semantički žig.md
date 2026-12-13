---
tip: pojam
aliases: [semantic watermark, semantic watermarking]
izvor: A. Kassis, U. Hengartner, „UnMarker: A Universal Attack on Defensive Image Watermarking“, IEEE S&P 2025, odeljci 2.1 i 4.1.2; https://arxiv.org/abs/2405.08363
---
# Semantički žig (semantic watermark)

## Definicija
Semantički žig je [[Vodeni žig|vodeni žig]] čiji signal može biti povezan sa strukturom i teksturom prikazanog sadržaja, uz dozvoljene promene tih osobina pri ugradnji, kako bi opstao i kada obrada ukloni sitne detalje primerka. Naziv prati podelu žigova slika u radu UnMarker.

## Jednostavan primer
Na fotografiji crvene kocke žig je raspoređen kroz blage, postepene promene površine kocke i stola. Smanjivanje fotografije izgubi pojedinačne sitne tačkice, ali šire promene mogu ostati. Primer pokazuje vezu žiga sa strukturom fotografije.

## Primer
Redakcija agencije Vidik ispituje referentnu fotografiju drveća palog na automobile. Ako proveravani žig opstaje jer je povezan sa krupnijim osobinama slike, uklanjanje sitnog šuma možda neće biti dovoljno. Zato se proveravaju i izmene grupa susednih piksela, uz očuvanje prepoznatljivosti scene.

## Kontraprimer
**Agencija Vidik.** Žig koji samo nosi opis „nevreme u Čačku“ nije zbog značenja te poruke semantički žig. Podela opisuje vezu signala žiga sa slikom, a ne značenje njegove poruke.

## Napomene
- U radu su semantički primeri StegaStamp i Tree-Ring. Autori njihovu otpornost povezuju sa nižim frekvencijama. To je deo njihovog obrazloženja i eksperimenata, a ne opšti dokaz o svakoj šemi.
- Naučeni žig iz prezentacije 2 opisuje kako je dobijen postupak ugradnje. Semantički žig opisuje osobine signala. Pojmovi nisu sinonimi.
- Tačan unutrašnji signal zatvorenog SynthID sistema ne zaključujemo samo iz naziva proizvoda.
