---
tip: pojam
aliases: [encoder-only model, encoder model, BERT, transformer enkoder]
izvor: J. Devlin, M.-W. Chang, K. Lee, K. Toutanova, „BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding“, NAACL 2019
---
# Enkoderski model (encoder-only model)

## Definicija
Enkoderski model je transformer koji ceo ulaz čita odjednom, sa pažnjom u oba smera, i daje reprezentaciju ulaza umesto da generiše tekst. Sa [[Glava za odluku|glavom za odluku]] nad vektorom posebnog tokena [CLS] postaje klasifikator.

## Jednostavan primer
Da bi presudio, sudija pročita ceo zapisnik, i napred i nazad. Onaj ko zapisnik piše vidi samo bacanja koja su već pala.

## Primer
Filter neželjene pošte agencije Vidik može biti [[Fino podešavanje|fino podešen]] enkoderski model: čita celu poruku odjednom i za desetine milisekundi daje „neželjena: 0,97“.

## Kontraprimer
**Opšti slučaj.** [[Enkoder]] iz runde 1, koji sadržaj preslikava u [[Latentni prostor|latentni prostor]], nije isto što i enkoderski model. Koren reči je isti, ali značenje je drugo, kao što kaže i beleška Enkoder.

## Napomene
- Porodica: BERT, RoBERTa, DeBERTa, cross-encoder rerankeri.
- GPT piše, a BERT čita i ocenjuje. [[Veliki jezički model]] je dekoderski: svaki token vidi samo prethodne tokene. Za odluku je dovoljno pročitati.
- Enkoderski model sa glavom za odluku je najpoznatiji [[System 1 model]].
