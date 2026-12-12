---
tip: pojam
aliases: [contrastive model, contrastive learning, kontrastivno učenje, bi-encoder, bi-enkoder, dual encoder]
izvor: A. Radford i dr., „Learning Transferable Visual Models From Natural Language Supervision“ (CLIP), ICML 2021; N. Reimers, I. Gurevych, „Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks“, EMNLP 2019
---
# Kontrastivni model (contrastive model)

## Definicija
Kontrastivni model je model sa dva enkodera, ili jednim, primenjenim na oba člana para, treniran tako da parovi koji idu zajedno dobiju bliske vektore, a ostali udaljene. Odluka je izbor kandidata čiji je vektor najbliži vektoru ulaza.

## Jednostavan primer
Zapisnici i opisi „poštena“ i „nameštena“ preslikaju se u isti prostor. Novi zapisnik dobija opis čiji mu je vektor najbliži.

## Primer
CLIP ([[Vizuelno-jezički model]]) je kontrastivni model. Fotografija poplave poslata agenciji Vidik poredi se sa dva unapred izračunata vektora teksta, „fotografija telefonom“ i „slika koju je napravila veštačka inteligencija“, bez treniranja detektora. Ovo je primer mehanizma, a ne preporuka: agencija u detektoru fotografija B koristi [[Linearna sonda|linearnu sondu]].

## Kontraprimer
**Agencija Vidik.** Detektor fotografija B, linearna sonda nad CLIP-om, nije kontrastivni model odluke: koristi samo enkoder slike i odlučuje [[Glava za odluku|glavom za odluku]], a ne poređenjem sa kandidatima.

## Napomene
- Vektori kandidata računaju se jednom i čuvaju. Odluka je tada samo poređenje vektora, pa je ova porodica [[System 1 model|System 1 modela]] najbrža.
- Primeri: Sentence-BERT i E5 za tekst, sa jednim enkoderom za oba teksta; CLIP za sliku i tekst, sa posebnim enkoderom slike i enkoderom teksta.
- [[Vizuelno-jezički model]] je kontrastivni model za sliku i tekst. Kada se koristi samo njegov enkoder slike, kao u detektoru fotografija B, ne odlučuje kao kontrastivni model.
