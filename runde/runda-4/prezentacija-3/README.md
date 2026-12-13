# Runda 4, prezentacija 3: UnMarker i napad na SynthID

**Prezenter:** Stefan Oluic. **Obim:** 10 novih pojmova, 18 slajdova. **Plan izlaganja:** oko 17 minuta, sa prostorom za prelaze i pitanja do 20 minuta.

## Materijali

- [Prezentacija za PowerPoint](runda-4-prezentacija-3.pptx), sa izmenjivim dijagramima, tabelom, govornim beleškama i izvorima po slajdu.
- [PDF prezentacije](runda-4-prezentacija-3.pdf).
- [Vodič za izlaganje](vodic_za_izlaganje.md), objašnjenje svakog slajda i okvirna vremena.
- [Izvori i granice rezultata](izvori.md).
- Izvorni sadržaj: [sadrzaj.mjs](sadrzaj.mjs). Generisanje slajdova: [build_presentation.mjs](build_presentation.mjs).

## Nastavak prethodnih prezentacija

Prezentacija se nadovezuje na [SynthID prezentaciju Danila Drobnjaka, PR #11](https://github.com/mijatkrivokapic/ai-content-detection/pull/11), posebno na naučeni žig i kratak pomen UnMarker-a na slajdu 12. Preuzima njen pregledan plavo-beli stil, definicije sa dijagramima i izvore uz slajdove.

Vodeni žig, ključ, detektor, prag odluke, frekvencijski domen, regeneracija i naučeni žig služe kao predznanje. G-vrednosti, turnirsko uzorkovanje, poruka žiga, metapodaci i ostali pojmovi kolega ne uvode se ponovo. Prva prezentacija o System 1 modelima i kaskadi koristi se u završnoj primeni na Vidik.

## Novi pojmovi

| # | Pojam | Slajd |
|---|---|---|
| 1 | [[Univerzalni napad na žig]] | 4 |
| 2 | [[Napad bez upita]] | 5 |
| 3 | [[Semantički žig]] | 6 |
| 4 | [[Adverzarijalna perturbacija]] | 7 |
| 5 | [[Perceptivno rastojanje]] | 8 |
| 6 | [[Spektralni gubitak]] | 9 |
| 7 | [[Optimizabilni filter]] | 10 |
| 8 | [[Filtriranje uz očuvanje ivica]] | 11 |
| 9 | [[Usrednjavanje po blokovima]] | 12 |
| 10 | [[Stopa uspeha napada]] | 14 |

Nazivi i aliasi provereni su prema 84 pojma na `main` i 19 novih pojmova kolega u rundi 4. Beleške u ovoj grani imaju veze ka postojećoj bazi i ka međusobno potrebnim novim pojmovima. Kolegine beleške nisu kopirane na ovu granu.

## Značenje rezultata

Tabela na slajdu 15 prikazuje sedam javno opisanih šema iz rada UnMarker, po 100 slika za svaku šemu. SynthID rezultat na slajdu 16 je naknadna tvrdnja autora iz njihovog repozitorijuma, uz navedeno osporavanje Google DeepMind-a. Procenat se ne predstavlja kao opšta uspešnost na svim verzijama SynthID-a. Ilustrativni primeri iz Kocke i Vidika jasno su odvojeni od podataka autora.

## Ponovno generisanje

PPTX se može neposredno uređivati u PowerPoint-u. Za ponovno generisanje iz izvornog koda potreban je Codex paket `@oai/artifact-tool`, Node.js, Python i prezentacijski pomoćni alati. Putanje se zadaju kroz `CODEX_NODE_MODULES`, `CODEX_PRESENTATIONS_SKILL_DIR` i `CODEX_RUNTIME_PYTHON`. `CODEX_SLIDE_BUILD_DIR` određuje privremeni radni direktorijum, a `CODEX_SLIDE_BUILD_VERSION` novu oznaku izvoza. Potom se izvršava `node build_presentation.mjs`. Privremeni izvozi i izveštaji provere ostaju van materijala za predaju.

Za PDF izvoz koriste se lokalno instalirani Arial fontovi (`arial.ttf`, `arialbd.ttf`, `ariali.ttf`, `arialbi.ttf`). Na Windows-u se podrazumevano čitaju iz sistemskog foldera Fonts; `CODEX_PDF_FONT_DIR` može zadati drugu lokaciju. Fontovi nisu uključeni u repozitorijum.
