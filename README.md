# Akureyri Sorphirða Card

Sjáðu hvenær sorp, matarleifar, pappír og plast eru sótt í þínu hverfi. Veldu klassískt útlit, Bubble, Mushroom eða mánaðardagatal.

**Tengt verkefni:** [Akureyri Sorphirða fyrir Home Assistant](https://github.com/Klaufi/akureyri-sorphirda-integration) bætir við dagatölum og valfrjálsum tilkynningum.

## Settu kortið upp með HACS

1. Opnaðu **HACS → ⋮ → Custom repositories**.
2. Límdu inn `https://github.com/Klaufi/akureyri-sorphirda-card`, veldu **Dashboard** og smelltu á **Add**.
3. Finndu **Akureyri Sorphirða Card** í HACS, veldu **Download** og endurhladdu vafrann.
4. Opnaðu mælaborðið, veldu **Edit dashboard → Add card** og leitaðu að **Akureyri Sorphirða Card**.

## Veldu svæði og útlit

- **Sjálfstætt kort.** Slökktu á **Nota integration** og veldu hverfi eða litasvæði. Liturinn getur verið ólíkur fyrir sorp og matarleifar annars vegar og pappír og plast hins vegar.
- **Með samþættingu.** Kveiktu á **Nota integration** til að nota svæðin sem þú valdir í Home Assistant.
- **Classic, Bubble og Mushroom.** Stilltu fyrirsögn, dálka, tunnuteikningar, niðurtalningu og hverfaheiti í stillingum kortsins.
- **Mánaðarsýn.** Sýndu heimilið eða öll litasvæði bæjarins. Veldu liti eftir úrgangsflokki eða litasvæði og smelltu á dag til að sjá nánari upplýsingar.

![Mánaðarsýn kortsins](docs/preview-calendar.png)

Innbyggða dagatal Akureyrar gildir til **31. desember 2026**. Í janúar 2027 sýnir kortið óstaðfest viðmið fyrir Akureyri, Hörgársveit og Eyjafjarðarsveit. Í Hörgársveit og Eyjafjarðarsveit gilda sömu viðmið innan sveitarfélagsins og upphafsvikan er áætluð. Viðmiðin birtast eingöngu í kortinu. Classic, Bubble og Mushroom merkja dagsetningarnar **Óstaðfest viðmið**. Í mánaðarsýn eru viðmiðin daufir, holir hringir. Í birtu tæmingartímabili fær fyrsti dagurinn fylltan punkt í fullum lit og síðari merktir dagar daufari fyllta punkta. Tímabil fyrir pappír og plast eru áætluð. Nákvæmur tæmingardagur heimilis innan tímabils getur verið breytilegur. [Sorphirðudagatöl Terra](https://www.terra.is/um-terra/mottokustodvar/akureyri)
