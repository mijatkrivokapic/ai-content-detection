# Runda 4, prezentacija 3: zaobilaženje SynthID žiga u tekstu i slikama

**Prezenter:** Stefan Oluic. **Obim:** 10 novih pojmova, 18 slajdova. **Plan izlaganja:** 16 minuta i 50 sekundi, sa prostorom za prelaze i pitanja do 20 minuta.

## Materijali

- [Prezentacija za PowerPoint](runda-4-prezentacija-3.pptx), sa izmenjivim dijagramima, tabelom, govornim beleškama i izvorima po slajdu.
- [PDF prezentacije](runda-4-prezentacija-3.pdf).
- [Vodič za izlaganje](vodic_za_izlaganje.md), objašnjenje svakog slajda i okvirna vremena.
- [Izvori i granice rezultata](izvori.md).
- Izvorni sadržaj: [sadrzaj.mjs](sadrzaj.mjs). Generisanje slajdova: [build_presentation.mjs](build_presentation.mjs).

## Nastavak kolegine prezentacije

Prezentacija nastavlja [SynthID prezentaciju Danila Drobnjaka, PR #11](https://github.com/mijatkrivokapic/ai-content-detection/pull/11). Zadržava njen plavo-beli stil i izvore uz slajdove. G-vrednosti, turnirsko uzorkovanje, žig bez izobličenja, preskakanje ponovljenog konteksta, funkcija ocene žiga, naučeni žig, poruka žiga, neodređen nalaz i metapodatak o poreklu služe kao predznanje.

Obrađuje dva napada: preformulisanje teksta pomoću DIPPER-a i UnMarker za slike. Tekstualni deo pokazuje kako nove reči i konteksti mogu oslabiti obrazac žiga, uz procenu značenja poređenjem vektora. Slikovni deo pokazuje ciljane promene piksela i filtriranje, uz ograničavanje promene izgleda.

## Deset novih pojmova

| # | Pojam | Slajd | Uloga |
|---|---|---|---|
| 1 | [[Napad bez upita]] | 3 | Zajedničko ograničenje napada |
| 2 | [[Parafraziranje]] | 4 | Preformulisanje teksta i uloga DIPPER-a |
| 3 | [[Semantička sličnost]] | 6 | Bliskost značenja |
| 4 | [[Kosinusna sličnost]] | 7 | Konkretna mera poređenja tekstualnih vektora |
| 5 | [[Perceptivno rastojanje]] | 10 | Mera razlike izgleda dve slike |
| 6 | [[Budžet izmene]] | 11 | Dozvoljeni obim promene sadržaja |
| 7 | [[Spektralni gubitak]] | 12 | Cilj lokalne pretrage izmene slike |
| 8 | [[Optimizabilni filter]] | 13 | Podešavanje težina susednih piksela |
| 9 | [[Filtriranje uz očuvanje ivica]] | 14 | Ograničavanje razmazivanja granica |
| 10 | [[Stopa uspeha napada]] | 15 | Tumačenje rezultata oba napada |

Nazivi i aliasi provereni su prema 84 pojma sa `main` i 19 novih pojmova prezentacija 1 i 2 runde 4. Parafraziranje obuhvata i kratko objašnjenje parafrazera i konkretnog alata DIPPER, bez zasebne beleške o sistemu. Budžet izmene određuje dozvoljeni obim promene, dok perceptivno rastojanje meri razliku slika. Postojeći napad uklanjanjem imenuje cilj napada. Kolegine beleške nisu kopirane na ovu granu.

Izbor pojmova preuređen je za dva medijuma. Objašnjenje parafrazera spojeno je sa parafraziranjem, a slobodno mesto koristi budžet izmene. Kosinusna sličnost zamenila je zasebni pojam vernosti izvornom tekstu i objašnjava poređenje vektora u P-SP modelu. Stara verzija ostaje u istoriji Gita. Raniji PR #12 zatvoren je bez spajanja na zahtev prezentera.

## Tok izlaganja

| Deo | Slajdovi | Plan |
|---|---|---|
| Uvod i zajedničko ograničenje | 1–3 | 1 min 45 s |
| Preformulisanje teksta i njegov rezultat | 4–8 | 5 min 30 s |
| UnMarker i pet slikovnih pojmova | 9–14 | 5 min 55 s |
| Uspeh, slikovni rezultati, poređenje i završetak | 15–18 | 3 min 40 s |
| Ukupno | 18 | 16 min 50 s |

Ne uvodi se treći napad. MarkNull se pominje samo kao izvor kasnijeg eksperimenta u kojem je testiran i UnMarker.

## Obuhvat dokaza

Tekstualni rezultat potiče iz ETH-ovog lokalnog ispitivanja Llama2-7B modela sa SynthID-Text-om i DIPPER-11B parafrazera. Nije predstavljen kao izmeren rezultat na trenutnoj Googleovoj internoj proveri tekstova iz Geminija. DIPPER je alat iz rada iz 2023, a konkretno SynthID ispitivanje potiče iz 2024.

Za slike su razdvojeni prijavljenih 79% uspeha iz naknadne autorske objave, uz Googleovo osporavanje, i 100% za UnMarker na 20 Imagen-3 slika u kasnijem radu MarkNull. Procenti različitih medijuma i eksperimenata ne služe kao direktno rangiranje metoda. Srpski tekstovi i numerički primeri su ilustracije.

## Ponovno generisanje

PPTX može neposredno da se uređuje u PowerPoint-u. Za izvoz iz izvornog koda potrebni su Codex paket `@oai/artifact-tool`, Node.js, Python i prezentacijski pomoćni alati. Putanje se zadaju kroz `CODEX_NODE_MODULES`, `CODEX_PRESENTATIONS_SKILL_DIR` i `CODEX_RUNTIME_PYTHON`. `CODEX_SLIDE_BUILD_DIR` određuje privremeni direktorijum, a `CODEX_SLIDE_BUILD_VERSION` novu oznaku izvoza. Izvršava se `node build_presentation.mjs`.

Za PDF se koriste lokalni Arial fontovi `arial.ttf`, `arialbd.ttf`, `ariali.ttf` i `arialbi.ttf`. Na Windows-u se čitaju iz sistemskog foldera Fonts. `CODEX_PDF_FONT_DIR` može zadati drugu lokaciju. Fontovi nisu uključeni u repozitorijum, a privremeni izveštaji ostaju van materijala za predaju.
