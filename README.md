# Akureyri Sorphirða Card v2.0.0

Sjálfstætt HACS **Dashboard** kort. Classic og Bubble útlit ásamt nýrri mánaðarsýn. Myndrænn stillingaritill með hverfum. Valfrjáls tenging við sérstaka `akureyri_sorphirda` backend integration v2.0.0; hún gefur calendar entities, sensors, tilkynningar og automations. Settu hana upp sem HACS Integration í sér repository.

## Uppfærsla

Skiptu út skrám í núverandi GitHub dashboard repository, gefðu út `v2.0.0`, sæktu í HACS og endurhladdu vafrann. `use_integration: false` er sjálfgefið fyrir eldri YAML svo eldri kort halda sömu svæðum. Nýtt kort í Visual Editor býður sjálfgefið integration; slökktu á því ef backend er ekki uppsett.

### Dagatal – mánaðarsýn (heimili)

```yaml
type: custom:akureyri-sorphirda-card
style: calendar
use_integration: true
calendar_scope: home
calendar_colors: waste
```

### Allur bærinn, eftir litasvæðum

```yaml
type: custom:akureyri-sorphirda-card
style: calendar
use_integration: true
calendar_scope: all
calendar_colors: zone
```

### Classic eða Bubble

```yaml
type: custom:akureyri-sorphirda-card
style: bubble
use_integration: true
show_countdown: true
show_images: true
show_area_names: true
columns: 2
```

Þegar `use_integration: true` er stillt eru svæðin valin í backend integration, ekki í kortinu. Annars geturðu valið bæði svæði eða hverfi í kortaritlinum. Dagatalskortið sýnir lituðu virku dagana, ekki helgarbil. Smelltu á dag til að sjá flokka, svæði og tímabil. Dagatalstímabil eru ekki staðfestur nákvæmur tæmingardagur. Ef backend vantar sýnir kortið skýr villuskilaboð. Dagatölin 2026 eru áfram fallback; ekki spáð fyrir 2027. Ný gögn þurfa release. Engin tilkynning eða automation keyrir í vafrakortinu sjálfu.

## Forsýningar og svæðaval

Óopinbert samfélagsverkefni.

![Mánaðarsýn – heimili](docs/preview-calendar.png)

![Mánaðarsýn – öll litasvæði](docs/preview-calendar-all-dark.png)

![Forsýning í ljósu þema, 4. desember 2026](docs/preview.png)

[Klassískt – dökkt þema](docs/preview-dark.png)

![Bubble-útlit](docs/preview-bubble.png)

[Bubble – dökkt þema](docs/preview-bubble-dark.png)

## Eiginleikar

- Fjórir flokkar: blandaður úrgangur, matarleifar, pappír og pappi, plastumbúðir.
- Sex svæði fyrir sorp/matarleifar og átta svæði fyrir pappír/plast.
- Næsta skráða tæming eða tæmingartímabil, niðurtalning og merking þegar tæming er í dag eða á morgun.
- Hverfaheiti birtast með litnum fyrir hvort dagatal.
- Innbyggður Visual Editor með hverfavali, litum, útlitsvali og sýnileikastillingum. YAML er einnig í boði. Engir helpers, sensors eða breytingar á configuration.yaml.
- Innbyggðar SVG-myndir, engin aukasöfn eða aðrar skrár í uppsetningu.
- Dagsetning miðast við íslenskan tíma; endurreiknast þegar dagur breytist.
- Ljóst/dökkt þema og aðlögun að breidd kortsins.
- Þrjú útlit: `classic`, `bubble` (án Bubble Card viðbótar) og `calendar`.

## Visual Editor

Í stillingaritli kortsins má velja eitt hverfi fyrir bæði dagatöl ef það er nefnt í þeim báðum. Ritillinn velur rétt litasvæði fyrir hvort dagatal (t.d. Naustahverfi: appelsínugult fyrir sorp og bleikt fyrir endurvinnslu). Einnig má velja hvert hverfi eða heilt litasvæði í tveimur aðskildum valmyndum. Ártún er aðeins nefnt í sorpdagatalinu og Hagahverfi aðeins í endurvinnsludagatalinu; veldu hitt svæðið samkvæmt korti Terra. Ekki er giskað á vantaða staðsetningu.

Útlit (Classic/Bubble/Calendar), dálkar, fyrirsögn, tunnur, niðurtalning og hverfaheiti eru stillanleg. Forskoðun uppfærist þegar stillingum er breytt. Ljóst/dökkt þema fylgir Home Assistant. Engin þörf á öðrum viðbótum.

Valin hverfaheiti eru geymd í valfrjálsum `hverfi_sorp` og `hverfi_endurvinnsla` stillingum svo ritillinn muni valið. `svaedi_sorp` og `svaedi_endurvinnsla` stýra áfram dagsetningunum; eldri YAML virkar óbreytt. Ef litnum er breytt handvirkt tekur liturinn forgang.

## Uppsetning með HACS

1. Opnaðu HACS → ⋮ → Custom repositories.
2. Límdu GitHub-slóð þessa repository og veldu flokkinn **Dashboard** (á eldri útgáfum: Lovelace/Plugin).
3. Veldu Add og síðan Download á Akureyri Sorphirða Card.
4. Endurhladdu vafrann. HACS sér venjulega um að skrá JavaScript sem dashboard resource.
5. Opnaðu dashboard → Edit dashboard → Add card → leitaðu að **Akureyri Sorphirða Card**. Veldu hverfi og útlit í Visual Editor og vistaðu. Einnig má nota Manual/YAML eins og áður.

Ef þú notar nýrri Marketplace í Home Assistant skaltu bæta repository við þar í Dashboard flokknum, ef aðgerðin er í boði í þinni útgáfu.

```yaml
type: custom:akureyri-sorphirda-card
title: Sorphirða Akureyri
svaedi_sorp: gult
svaedi_endurvinnsla: gult
show_countdown: true
show_images: true
show_area_names: true
columns: 2
style: classic
```

Eingöngu þarf `type` ef sjálfgefnar stillingar henta. Gula svæðið er sjálfgefið fyrir bæði dagatölin. Veldu svæðin sjálfstætt samkvæmt kortunum í dagatölunum, þar sem litaskipting þeirra er ekki alveg eins.

| Litasvæði | YAML-gildi | Sorp og matarleifar | Pappír og plast |
|---|---|---|---|
| 🟡 Gult | `gult` | Byggðir, Lundir, Teigar og Ártún | Byggðir, Lundir og Teigar |
| 🟠 Appelsínugult | `appelsinugult` | Miðbær, Innbær og Naustahverfi | Miðbær, Innbær og Syðri brekka neðan við Þórunnarstræti |
| 🔴 Rautt | `rautt` | Oddeyrin og Hlíðar | Hlíðar og Holtin |
| 🩵 Ljósblátt | `ljosblatt` | Syðri brekka neðan við Þórunnarstræti og Nyrðri brekka ofan við Þórunnarstræti | Nyrðri brekka ofan við Þórunnarstræti |
| 🔵 Dökkblátt | `dokkblatt` | Nyrðri brekka neðan við Þórunnarstræti, Holtin og Síður norðan við Teigarsíðu | Síður norðan við Teigarsíðu |
| 🟣 Fjólublátt | `fjolublatt` | Restin af Síðum og Giljahverfi | Restin af Síðum og Giljahverfi |
| 🟢 Grænt | `graent` | — | Oddeyrin og Nyrðri brekka neðan við Þórunnarstræti |
| 🩷 Bleikt | `bleikt` | — | Naustahverfi og Hagahverfi |

Heitin eru lesin af kortum Terra fyrir 2026. Athugaðu mörk svæðanna á kortunum ef þú býrð við jaðar þeirra. Sama litasvæði getur verið ólíkt á milli dagatala.

| Stilling | Sjálfgefið | Lýsing |
|---|---|---|
| `title` | Sorphirða Akureyri | Fyrirsögn; tómt gildi `""` felur hana |
| `svaedi_sorp` | `gult` | Svæði fyrir blandaðan úrgang og matarleifar |
| `svaedi_endurvinnsla` | `gult` | Svæði fyrir pappír og plast |
| `show_countdown` | `true` | Sýna niðurtalningu |
| `show_area_names` | `true` | Sýna hverfaheiti undir lit; `false` sýnir aðeins litinn |
| `show_images` | `true` | Sýna tunnuteikningar |
| `columns` | `2` | 1, 2 eða 4 dálkar; þrengra kort notar færri dálka |
| `style` | `classic` | `classic` eða `bubble` |

### Bubble-útlit

```yaml
type: custom:akureyri-sorphirda-card
style: bubble
columns: 1
svaedi_sorp: gult
svaedi_endurvinnsla: gult
```

Bubble notar einn dálk við minni breidd (640 px eða minna) og allt að tvo við miðlungs breidd. Kortið nýtir Home Assistant þemaliti og, ef skilgreint, `--bubble-button-background-color` og `--bubble-button-border-radius`. Klassíska útlitið er sjálfgefið og eldri YAML-stillingar virka óbreyttar. Þetta er sjálfstætt kort, ekki Bubble Card viðbót.

## Handvirk uppsetning án HACS

Settu `akureyri-sorphirda-card.js` í `/config/www/community/akureyri-sorphirda-card/`. Bættu eftirfarandi resource við undir Settings → Dashboards → Resources (Advanced mode gæti þurft að vera virkt):

- URL: `/local/community/akureyri-sorphirda-card/akureyri-sorphirda-card.js`
- Type: JavaScript Module

Endurhladdu vafrann. Notaðu sama YAML og að ofan. Ekki skrá resource tvisvar ef HACS hefur þegar skráð það.

## Heimildir og gildistími

- [Blandaður úrgangur og matarleifar 2026](https://de.cdn-website.com/1e14b49574534d66bc529781acf4e896/files/uploaded/akureyri-blandadur-og-matarleifar-6-.pdf)
- [Plast og pappír 2026 – Terra](https://de.cdn-website.com/1e14b49574534d66bc529781acf4e896/files/uploaded/akureyri-pappir-og-plast-2-.pdf)
- [Terra Akureyri – nýjustu dagatöl](https://www.terra.is/um-terra/mottokustodvar/akureyri)

Tímabil geta náð yfir helgar; þau gefa ekki upp nákvæman tæmingardag einstakra heimila. Dagatal getur breyst vegna veðurs og færðar. Kortið sækir ekki breytingar sjálfkrafa og gerir ekki ráð fyrir óstaðfestum dagsetningum. Þegar síðasta skráða tæming er liðin birtist viðvörun. Þetta er ekki opinbert viðmót Terra eða Akureyrarbæjar.

## Fyrir umsjónaraðila GitHub

Notaðu heitið `akureyri-sorphirda-card` á public repository. Settu innihald pakkans í rót repository (ekki ZIP-skrána sjálfa eða ytri möppu). Aðalskráin og hacs.json eru í rót. Engin build-aðgerð nauðsynleg. HACS getur sótt default branch án release; mælt er með að tagga fyrstu útgáfuna `v1.0.0` og birta GitHub Release. `content_in_root: true` tryggir að uppsetning noti JS-skrána í rót viðkomandi útgáfu.

Við árlega uppfærslu: bættu staðfestum nýjum dagsetningum við `SCHEDULE` efst í JavaScript-skránni, í tímaröð. Uppfærðu einnig ársmerkingu í kortinu, README, útgáfunúmer og viðeigandi próf. Keyrðu `node --test tests/calendar.test.cjs` áður en ný útgáfa er birt. Ekki áætla næsta ár út frá tíðni eingöngu. Notendur geta þá uppfært kortið án þess að breyta YAML.

## Prófanir

Node.js 22: hverfaval og litasvæðavörpun, hverfaheiti, útlitsstillingar og próf á öllum 14 dagatölum, öllum dögum ársins 2026, 48 samsetningum og ógildum stillingum. Kortið var einnig prófað í Chromium utan Home Assistant með hermdu dagsetningarumhverfi, báðum útlitum, ljósu/dökku þema, minni breidd og útrunnu dagatali. Visual Editor er prófaður í Chromium með hermdu Home Assistant config-changed viðmóti. Uppsetning í raunverulegu Home Assistant/HACS-umhverfi er óprófuð.

Hægt er að skoða forsýningu með því að keyra `python -m http.server 8000` í rót repository og opna `http://localhost:8000/docs/preview.html` eða `http://localhost:8000/docs/preview-editor.html` fyrir gagnvirkan ritil.

MIT leyfi fyrir kóða og innbyggðar tunnuteikningar; sjá LICENSE. Heimildir sorphirðudagatala eru tilgreindar að ofan.
