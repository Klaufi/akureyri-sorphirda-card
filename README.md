# Akureyri Sorphirða Card

Óopinbert Home Assistant dashboard-kort fyrir sorphirðu á Akureyri. Útgáfa 1.0.0 inniheldur dagatöl ársins 2026 fyrir öll litasvæði.

![Forsýning í ljósu þema, 4. desember 2026](docs/preview.png)

[Forsýning í dökku þema](docs/preview-dark.png)

## Eiginleikar

- Fjórir flokkar: blandaður úrgangur, matarleifar, pappír og pappi, plastumbúðir.
- Sex svæði fyrir sorp/matarleifar og átta svæði fyrir pappír/plast.
- Næsta skráða tæming eða tæmingartímabil, niðurtalning og merking þegar tæming er í dag eða á morgun.
- Litasvæði stillt í YAML. Engir helpers, sensors eða breytingar á configuration.yaml.
- Innbyggðar SVG-myndir, engin aukasöfn eða aðrar skrár í uppsetningu.
- Dagsetning miðast við íslenskan tíma; endurreiknast þegar dagur breytist.
- Ljóst/dökkt þema og aðlögun að breidd kortsins.

## Uppsetning með HACS

1. Opnaðu HACS → ⋮ → Custom repositories.
2. Límdu GitHub-slóð þessa repository og veldu flokkinn **Dashboard** (á eldri útgáfum: Lovelace/Plugin).
3. Veldu Add og síðan Download á Akureyri Sorphirða Card.
4. Endurhladdu vafrann. HACS sér venjulega um að skrá JavaScript sem dashboard resource.
5. Opnaðu dashboard → Edit dashboard → Add card → Manual og límdu kóðann hér að neðan.

Ef þú notar nýrri Marketplace í Home Assistant skaltu bæta repository við þar í Dashboard flokknum, ef aðgerðin er í boði í þinni útgáfu.

```yaml
type: custom:akureyri-sorphirda-card
title: Sorphirða Akureyri
svaedi_sorp: gult
svaedi_endurvinnsla: gult
show_countdown: true
show_images: true
columns: 2
```

Eingöngu þarf `type` ef sjálfgefnar stillingar henta. Gula svæðið er sjálfgefið fyrir bæði dagatölin. Veldu svæðin sjálfstætt samkvæmt kortunum í dagatölunum, þar sem litaskipting þeirra er ekki alveg eins.

| Svæði | YAML-gildi | Sorp og matarleifar | Pappír og plast |
|---|---|---|---|
| 🟡 Gult | `gult` | Já | Já |
| 🟠 Appelsínugult | `appelsinugult` | Já | Já |
| 🔴 Rautt | `rautt` | Já | Já |
| 🩵 Ljósblátt | `ljosblatt` | Já | Já |
| 🔵 Dökkblátt | `dokkblatt` | Já | Já |
| 🟣 Fjólublátt | `fjolublatt` | Já | Já |
| 🟢 Grænt | `graent` | Nei | Já |
| 🩷 Bleikt | `bleikt` | Nei | Já |

| Stilling | Sjálfgefið | Lýsing |
|---|---|---|
| `title` | Sorphirða Akureyri | Fyrirsögn; tómt gildi `""` felur hana |
| `svaedi_sorp` | `gult` | Svæði fyrir blandaðan úrgang og matarleifar |
| `svaedi_endurvinnsla` | `gult` | Svæði fyrir pappír og plast |
| `show_countdown` | `true` | Sýna niðurtalningu |
| `show_images` | `true` | Sýna tunnuteikningar |
| `columns` | `2` | 1, 2 eða 4 dálkar; þrengra kort notar færri dálka |

## Handvirk uppsetning án HACS

Settu `akureyri-sorphirda-card.js` í `/config/www/community/akureyri-sorphirda-card/`. Bættu eftirfarandi resource við undir Settings → Dashboards → Resources (Advanced mode gæti þurft að vera virkt):

- URL: `/local/community/akureyri-sorphirda-card/akureyri-sorphirda-card.js`
- Type: JavaScript Module

Endurhladdu vafrann. Notaðu sama YAML og að ofan. Ekki skrá resource tvisvar ef HACS hefur þegar skráð það.

## Heimildir og gildistími

- [Blandaður úrgangur og matarleifar 2026](https://de.cdn-website.com/1e14b49574534d66bc529781acf4e896/files/uploaded/akureyri-blandadur-og-matarleifar-6-.pdf)
- [Plast og pappír 2026 – Terra](https://www.terra.is/static/files/Sorphirdudagatol_Terra/2026/akureyri-pappir-og-plast-2-.pdf)
- [Terra Akureyri – nýjustu dagatöl](https://www.terra.is/um-terra/mottokustodvar/akureyri)

Tímabil geta náð yfir helgar; þau gefa ekki upp nákvæman tæmingardag einstakra heimila. Dagatal getur breyst vegna veðurs og færðar. Kortið sækir ekki breytingar sjálfkrafa og gerir ekki ráð fyrir óstaðfestum dagsetningum. Þegar síðasta skráða tæming er liðin birtist viðvörun. Þetta er ekki opinbert viðmót Terra eða Akureyrarbæjar.

## Fyrir umsjónaraðila GitHub

Notaðu heitið `akureyri-sorphirda-card` á public repository. Settu innihald pakkans í rót repository (ekki ZIP-skrána sjálfa eða ytri möppu). Aðalskráin og hacs.json eru í rót. Engin build-aðgerð nauðsynleg. HACS getur sótt default branch án release; mælt er með að tagga fyrstu útgáfuna `v1.0.0` og birta GitHub Release. `content_in_root: true` tryggir að uppsetning noti JS-skrána í rót viðkomandi útgáfu.

Við árlega uppfærslu: bættu staðfestum nýjum dagsetningum við `SCHEDULE` efst í JavaScript-skránni, í tímaröð. Uppfærðu einnig ársmerkingu í kortinu, README, útgáfunúmer og viðeigandi próf. Keyrðu `node --test tests/calendar.test.cjs` áður en ný útgáfa er birt. Ekki áætla næsta ár út frá tíðni eingöngu. Notendur geta þá uppfært kortið án þess að breyta YAML.

## Prófanir

Node.js 22: próf á öllum 14 dagatölum, öllum dögum ársins 2026, 48 samsetningum og ógildum stillingum. Kortið var einnig prófað í Chromium utan Home Assistant með hermdu dagsetningarumhverfi, ljósu/dökku þema, minni breidd og útrunnu dagatali. Uppsetning í raunverulegu Home Assistant/HACS-umhverfi er óprófuð.

Hægt er að skoða forsýningu með því að keyra `python -m http.server 8000` í rót repository og opna `http://localhost:8000/docs/preview.html`.

MIT leyfi fyrir kóða og innbyggðar tunnuteikningar; sjá LICENSE. Heimildir sorphirðudagatala eru tilgreindar að ofan.
