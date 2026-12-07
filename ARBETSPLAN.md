# 🗓️ Examensarbete: arbetsplan (6 veckor)

Detta är arbetsplanen för mitt examensarbete, ett **infrastrukturdashboard för Docker-containrar**. Den ligger i [ARBETSPLAN.md](ARBETSPLAN.md) i repot. Projektbeskrivningen som PDF: [work/teacher/projektbeskrivning.pdf](work/teacher/projektbeskrivning.pdf).

> **Senast uppdaterad:** 2026-12-07 · **Gren:** `pre-alpha` · **Fas:** planering (före vecka 1)
> **Kurs:** Examensarbete, 30 YH-poäng · **Utbildning:** Systemutvecklare .NET · **Repo:** https://github.com/CodTanium/examensArbete2
> **Status:** ✅ klart · 🟡 pågår · ⬜ ej påbörjat

> [!IMPORTANT]
> **Denna plan är inte slutgiltig.** Verktyg, språk och annat kan ändras beroende på omständigheterna!

---

## 🎯 Mål
Bygga ett webbaserat dashboard där en utvecklare kan **hantera och övervaka sina Docker-containrar** på en egen server: se resursanvändning, hälsa och loggar, och starta, stoppa eller starta om tjänster, med säker inloggning och behörigheter.

## ❓ Frågeställningar
1. Hur kan ett webbaserat dashboard ge överblick och styrning av Docker-containrar utan att användaren behöver direkt åtkomst till servern?
2. Vilken metod för att samla in och visa mätvärden (regelbunden hämtning eller realtid med SignalR) ger bäst balans mellan aktualitet och resursanvändning?
3. Hur kan åtkomsten till Docker begränsas så att bara behöriga användare kan styra containrar?

**Avgränsningar:** en server (ingen Kubernetes eller flera värdar), inga larm via e-post eller SMS, ingen betalning.

## 📋 Översikt
| Vecka | Utveckling | Rapport och kursmoment | Status |
|---|---|---|---|
| 1 | Förstudie, krav, arkitektur, lösningsskelett, Docker Compose, CI | Informationsinsamling, **projektbeskrivning lämnas in**, inledning | ⬜ |
| 2 | Inloggning, roller, databasmodell i PostgreSQL | Metodkapitel, databasvalet prövas | ⬜ |
| 3 | Containerhantering: lista, registrera, starta, stoppa, starta om | Docker-kopplingen prövas, resultat skrivs löpande | ⬜ |
| 4 | Övervakning: CPU, RAM, disk, hälsa, upptid, grafer | Polling mot SignalR mäts och jämförs | ⬜ |
| 5 | Loggar, tester, driftsättning på Ubuntu | Analys och diskussion, **abstract på engelska** | ⬜ |
| 6 | Slutfinish, demo | **Rapport lämnas in, muntlig presentation, opponering** | ⬜ |

```mermaid
timeline
    title examensArbete2 – 6 veckor
    Vecka 1 : Förstudie och grund : Projektbeskrivning
    Vecka 2 : Inloggning och databas : Metodkapitel
    Vecka 3 : Containerhantering : Prova Docker-koppling
    Vecka 4 : Övervakning : Polling mot SignalR
    Vecka 5 : Loggar, tester, Ubuntu : Abstract på engelska
    Vecka 6 : Rapport och presentation : Opponering
```

## 🧱 Vecka för vecka

### Vecka 1: förstudie och grund
- [ ] Informationsinsamling: Microsoft Learn, Docker Engine API, PostgreSQL, befintliga verktyg
- [ ] Kravlista (funktionella och icke-funktionella krav)
- [ ] Arkitekturskiss och databasmodell (ER-diagram)
- [ ] Lösningsskelett: ASP.NET Core Web API, React + TypeScript (Vite), testprojekt
- [ ] `docker-compose.yml` med API, webb och PostgreSQL · CI i GitHub Actions
- [ ] 📄 Projektbeskrivning lämnas in · rapport: inledning, syfte, frågeställningar

### Vecka 2: inloggning och databas
- [ ] Registrering och inloggning (ASP.NET Core Identity + JWT)
- [ ] Roller: **Admin** (får styra containrar) och **Läsare** (får bara titta)
- [ ] Databasmodell i PostgreSQL med EF Core och migreringar
- [ ] Inloggningssidor i React, skyddade vyer
- [ ] ⚖️ Pröva: PostgreSQL mot SQL Server · rapport: metodkapitel

### Vecka 3: containerhantering
- [ ] Lista och registrera containrar (namn, image, status, portar)
- [ ] Starta, stoppa och starta om (endast Admin), aldrig direkt från webbläsaren
- [ ] Containervyer i React
- [ ] ⚖️ Pröva: Docker.DotNet (SDK) mot direkt HTTP mot Docker Engine API

### Vecka 4: övervakning
- [ ] Bakgrundsjobb som samlar CPU, RAM och disk per container
- [ ] Hälsokontroller och upptid per tjänst · grafer och statuskort
- [ ] ⚖️ Pröva och mät: regelbunden hämtning (polling) mot realtid (SignalR)

### Vecka 5: loggar, tester och driftsättning
- [ ] Visa applikationsloggar per container, med sök och filter
- [ ] Enhets-, integrations- och end-to-end-tester (Playwright)
- [ ] Behörighetstest: en Läsare kan aldrig stoppa en container
- [ ] Driftsättning på Linux / Ubuntu med Docker Compose
- [ ] 📝 Rapport: analys och diskussion · abstract på engelska

### Vecka 6: rapport och presentation
- [ ] README, arkitektur- och databasdiagram, API-dokumentation
- [ ] 📄 Rapport och abstract lämnas in
- [ ] 🎤 Muntlig presentation med livedemo · opponering

## ⚖️ Alternativ som prövas
| Val | Alternativ | Kriterier |
|---|---|---|
| Insamling av mätvärden | Polling / realtid med SignalR | Fördröjning, CPU-last, komplexitet |
| Koppling till Docker | Docker.DotNet (SDK) / direkt HTTP mot Docker Engine API | Säkerhet, underhåll, testbarhet |
| Databas | PostgreSQL / SQL Server | Resursbehov i Docker, licens, stöd i EF Core |

## 🎓 Koppling till kursens läranderesultat
| Läranderesultat | Hur det uppfylls | Bedöms genom |
|---|---|---|
| 1. Rapportskrivning, abstract på engelska | Rapport skrivs löpande, abstract vecka 5–6 | Projektbeskrivning (IG/G) |
| 2. Utrednings- och underlagsarbete | Förstudie, informationsinsamling, kravlista | Projektbeskrivning (IG/G) |
| 3. Pröva handlingsalternativ | Tre val prövas med mätningar och kriterier | Projektarbete, rapport, abstract (IG/G/VG) |
| 4. Muntlig presentation | Presentation med demo, slutsatser och argument | Muntlig redovisning (IG/G) |
| 5. Självständigt arbete med databas, webb, applikation | PostgreSQL, React, ASP.NET Core, bakgrundsjobb, tester | Projektarbete, rapport, abstract (IG/G/VG) |

## ✅ Klart när
- Man kan logga in, se alla containrar med CPU, RAM, disk, hälsa och loggar, och en Admin kan starta, stoppa och starta om dem.
- Varje funktion är bevisad med ett test eller ett demosteg, och de tre valen är prövade och motiverade i rapporten.
- Allt körs på en Ubuntu-server med `docker compose up`.

## 📦 Leverans
- [ ] Källkod på GitHub (detta repo)
- [ ] Arkitektur- och databasdiagram, API-dokumentation
- [ ] Testresultat
- [ ] Rapport med abstract på engelska
- [ ] Muntlig presentation med livedemo
- [ ] Opponering

## 🔗 Mer att läsa
| Dokument | Vad |
|---|---|
| [README.md](README.md) | Projektsidan |
| [work/teacher/projektbeskrivning.pdf](work/teacher/projektbeskrivning.pdf) | Projektbeskrivning (PDF) |
| [docs/design-overview.md](docs/design-overview.md) | Designöversikt |
