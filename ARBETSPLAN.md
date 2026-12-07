# 🗓️ Examensarbete 2: arbetsplan (6 veckor)

Detta är arbetsplanen för mitt examensarbete, ett **infrastrukturdashboard för Docker-containrar**. Den ligger i [ARBETSPLAN.md](ARBETSPLAN.md) i repot. Projektbeskrivningen som PDF: [work/teacher/projektbeskrivning.pdf](work/teacher/projektbeskrivning.pdf).

> **Senast uppdaterad:** 2026-12-07 · **Gren:** `pre-alpha` · **Fas:** planering (före vecka 1)
> **Utbildning:** Mjukvaruutvecklare .NET (fullstack) · **Repo:** https://github.com/CodTanium/examensArbete2
> **Status:** ✅ klart · 🟡 pågår · ⬜ ej påbörjat

> [!IMPORTANT]
> **Denna plan är inte slutgiltig.** Verktyg, språk och annat kan ändras beroende på omständigheterna!

---

## 🎯 Mål
Bygga ett webbaserat dashboard där en utvecklare kan **hantera och övervaka sina Docker-containrar** på en egen server: se resursanvändning, hälsa och loggar, och starta, stoppa eller starta om tjänster, med säker inloggning och behörigheter.

## 📋 Översikt
| Vecka | Fas | Resultat | Status |
|---|---|---|---|
| 1 | Förstudie och grund | Krav, arkitektur, lösningsskelett, Docker Compose, CI | ⬜ |
| 2 | Inloggning och databas | Autentisering, roller, databasmodell i PostgreSQL | ⬜ |
| 3 | Containerhantering | Lista, registrera, starta, stoppa, starta om | ⬜ |
| 4 | Övervakning | CPU, RAM, disk, hälsa och upptid med grafer | ⬜ |
| 5 | Loggar och tester | Loggvy med sök, integrations- och end-to-end-tester | ⬜ |
| 6 | Driftsättning och presentation | Körs på Ubuntu, dokumentation, demo, rapport | ⬜ |

```mermaid
timeline
    title examensArbete2 – 6 veckor
    Vecka 1 : Förstudie och grund
    Vecka 2 : Inloggning och databas
    Vecka 3 : Containerhantering
    Vecka 4 : Övervakning
    Vecka 5 : Loggar och tester
    Vecka 6 : Driftsättning och presentation
```

## 🧱 Vecka för vecka

### Vecka 1: förstudie och grund
- [ ] Kravlista (funktionella och icke-funktionella krav)
- [ ] Arkitekturskiss och databasmodell (ER-diagram)
- [ ] Lösningsskelett: ASP.NET Core Web API, React + TypeScript (Vite), testprojekt
- [ ] `docker-compose.yml` med API, webb och PostgreSQL
- [ ] CI i GitHub Actions: bygg och test vid varje push

### Vecka 2: inloggning och databas
- [ ] Registrering och inloggning (ASP.NET Core Identity + JWT)
- [ ] Roller: **Admin** (får styra containrar) och **Läsare** (får bara titta)
- [ ] Databasmodell i PostgreSQL med EF Core och migreringar
- [ ] Inloggningssidor i React, skyddade vyer

### Vecka 3: containerhantering
- [ ] Koppling till Docker Engine API från backend
- [ ] Lista och registrera containrar (namn, image, status, portar)
- [ ] Starta, stoppa och starta om (endast Admin)
- [ ] Säker åtkomst till Docker (aldrig direkt från webbläsaren)
- [ ] Containervyer i React

### Vecka 4: övervakning
- [ ] Bakgrundsjobb som samlar CPU, RAM och disk per container
- [ ] Hälsokontroller och upptid per tjänst
- [ ] Grafer och statuskort i dashboardet
- [ ] Liveuppdatering i webbläsaren

### Vecka 5: loggar och tester
- [ ] Visa applikationsloggar per container, med sök och filter
- [ ] Enhetstester och integrationstester (API + databas)
- [ ] End-to-end-test (Playwright) för huvudflödet: logga in → se container → starta om
- [ ] Behörighetstest: en Läsare kan aldrig stoppa en container

### Vecka 6: driftsättning och presentation
- [ ] Driftsättning på Linux / Ubuntu med Docker Compose
- [ ] README, arkitektur- och databasdiagram, API-dokumentation
- [ ] Demo, rapport och presentation

## ✅ Klart när
- Man kan logga in, se alla containrar med CPU, RAM, disk, hälsa och loggar, och en Admin kan starta, stoppa och starta om dem.
- Varje funktion är bevisad med ett test eller ett demosteg.
- Allt körs på en Ubuntu-server med `docker compose up`.

## 📦 Leverans
- [ ] Källkod på GitHub (detta repo)
- [ ] Arkitektur- och databasdiagram
- [ ] API-dokumentation
- [ ] Testresultat
- [ ] Livedemo
- [ ] Rapport och presentation

## 🔗 Mer att läsa
| Dokument | Vad |
|---|---|
| [README.md](README.md) | Projektsidan |
| [work/teacher/projektbeskrivning.pdf](work/teacher/projektbeskrivning.pdf) | Projektbeskrivning (PDF) |
| [docs/design-overview.md](docs/design-overview.md) | Designöversikt |
