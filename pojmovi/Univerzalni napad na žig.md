---
tip: pojam
aliases: [universal watermark attack, scheme-agnostic watermark attack]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljci 1, 3 i 6.2.2; https://arxiv.org/abs/2405.08363
---
# Univerzalni napad na žig (universal watermark attack)

## Definicija
Univerzalni napad na žig je [[Napad uklanjanjem|napad uklanjanjem]] projektovan da isti postupak obrade primenjuje na različite šeme [[Vodeni žig|vodenog žiga]], bez oslanjanja na njihove interne parametre ili [[Ključ žiga|ključeve]]. Univerzalnost se proverava nad više šema, a ne samo nad više primeraka jedne šeme.

## Jednostavan primer
Sudija označava fotografije kocke pomoću nekoliko različitih programa. Varalica na sve fotografije primenjuje isti postupak, ne birajući posebno pravilo za svaki program. Uspeh nad više takvih programa pokazuje širi obuhvat nego uspeh nad jednom fotografijom jednog programa.

## Primer
Vidik isti lokalni postupak ispitivanja primenjuje na fotografije sa različitim žigovima. UnMarker kombinuje isecanje i dve vrste izmene slike. Promene se određuju za konkretnu fotografiju, ali postupak ne zahteva poznavanje arhitekture proveravanog sistema.

## Kontraprimer
**Agencija Vidik.** Postupak koji zahteva interne težine jednog SynthID modela nije univerzalan u ovom značenju, čak i ako radi na mnogo njegovih fotografija.

## Napomene
- „Univerzalna perturbacija“ može značiti jedan isti niz promena za mnoge slike. UnMarker ne koristi to značenje: optimizuje promene posebno za svaki ulaz.
- Uspeh na testiranim šemama ne garantuje uspeh na svim budućim žigovima i verzijama proizvoda.
- Univerzalnost opisuje obuhvaćene šeme, a [[Napad bez upita|odsustvo upita]] pristup detektoru.
