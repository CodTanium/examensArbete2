<div align="center">

<img src="docs/images/banner.svg" width="100%" alt="examensArbete2">

**Ett dashboard där en utvecklare hanterar och övervakar sina Docker-containrar: starta, stoppa, se CPU/RAM/disk, hälsa och loggar.**

![version](https://img.shields.io/badge/version-0.0.1-22d3ee?style=for-the-badge)
![status](https://img.shields.io/badge/status-planering-f43f5e?style=for-the-badge)
![.NET](https://img.shields.io/badge/.NET-10-512BD4?style=for-the-badge&logo=dotnet)
![React](https://img.shields.io/badge/React-TypeScript-0b1020?style=for-the-badge&logo=react)

</div>

---

> 🎓 **Examensarbete**, 30 YH-poäng (6 veckor) · Systemutvecklare .NET
> 📄 Projektbeskrivning (PDF): [work/teacher/projektbeskrivning.pdf](work/teacher/projektbeskrivning.pdf) · 🗓️ Arbetsplan: [ARBETSPLAN.md](ARBETSPLAN.md)

> [!IMPORTANT]
> **Denna plan är inte slutgiltig.** Verktyg, språk och annat kan ändras beroende på omständigheterna!

## 💡 Vad är det?
Många utvecklare kör flera tjänster i Docker på en egen server, men saknar en enkel överblick. **examensArbete2** är ett webbaserat infrastrukturdashboard: en plats där man ser alla containrar, hur mycket resurser de använder, om de mår bra, och där man kan starta om dem och läsa loggar, med inloggning och behörigheter.

## ✨ Funktioner
| | Funktion | Vecka | Status |
|---|---|---|---|
| 🔐 | Inloggning, roller och behörigheter (Admin / Läsare) | 2 | ⬜ planerad |
| 🐳 | Registrera och lista Docker-containrar | 3 | ⬜ planerad |
| ▶️ | Starta, stoppa och starta om containrar | 3 | ⬜ planerad |
| 📊 | Övervaka CPU, RAM och disk | 4 | ⬜ planerad |
| 💚 | Hälsa och upptid för varje tjänst | 4 | ⬜ planerad |
| 📜 | Visa och söka i applikationsloggar | 5 | ⬜ planerad |

## 🧰 Teknik
![C#](https://img.shields.io/badge/C%23-0b1020?style=flat-square&logo=csharp)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-0b1020?style=flat-square&logo=dotnet)
![EF Core](https://img.shields.io/badge/EF%20Core-0b1020?style=flat-square&logo=dotnet)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-0b1020?style=flat-square&logo=postgresql)
![React](https://img.shields.io/badge/React-0b1020?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-0b1020?style=flat-square&logo=typescript)
![Docker](https://img.shields.io/badge/Docker-0b1020?style=flat-square&logo=docker)
![Ubuntu](https://img.shields.io/badge/Ubuntu-0b1020?style=flat-square&logo=ubuntu)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-0b1020?style=flat-square&logo=githubactions)

| Del | Val |
|---|---|
| Frontend | React + TypeScript (Vite) |
| Backend | ASP.NET Core Web API (.NET 10) |
| Databas | PostgreSQL (via EF Core) |
| Infrastruktur | Docker + Docker Compose |
| Driftsättning | Linux / Ubuntu |

## 🏗️ Arkitektur
```mermaid
flowchart LR
    User[Användare] --> Web[React + TypeScript]
    Web -->|REST + inloggning| Api[ASP.NET Core Web API]
    Api --> Db[(PostgreSQL)]
    Api -->|Docker Engine API| Docker[Docker på servern]
    Worker[Bakgrundsjobb] -->|mätvärden + hälsa| Db
    Worker --> Docker
```
Mer: [docs/design-overview.md](docs/design-overview.md).

## ❓ Frågeställningar
1. Hur kan ett webbaserat dashboard ge överblick och styrning av Docker-containrar utan direkt åtkomst till servern?
2. Vilken metod för mätvärden (polling eller realtid med SignalR) ger bäst balans mellan aktualitet och resursanvändning?
3. Hur kan åtkomsten till Docker begränsas så att bara behöriga användare kan styra containrar?

## 🎯 Vad projektet visar
Fullstack-utveckling, REST-API:er, databasdesign, autentisering och behörigheter, systemintegration med Docker, automatiska tester och driftsättning på Linux, plus prövning av alternativ med mätningar. Hur kursens läranderesultat uppfylls: [ARBETSPLAN.md](ARBETSPLAN.md#-koppling-till-kursens-läranderesultat).

## 🚀 Kom igång
Inte ännu: lösningen skapas vecka 1. Då startar `docker compose up` API, webb och databas.

## 📚 Dokumentation
| Jag vill... | Gå till |
|---|---|
| se arbetsplanen (6 veckor) | [ARBETSPLAN.md](ARBETSPLAN.md) |
| läsa projektbeskrivningen | [work/teacher/projektbeskrivning.pdf](work/teacher/projektbeskrivning.pdf) |
| förstå designen | [docs/design-overview.md](docs/design-overview.md) |
| se beslut | [docs/decision-log.md](docs/decision-log.md) |
| se vad som ändrats | [CHANGELOG.md](CHANGELOG.md) |

## 🗂️ Struktur
`src/` kod · `tests/` tester · `scripts/` återkommande uppgifter · `tools/` hjälpverktyg · `ci/` pipelines
`docs/` design, beslut, bilder · `reports/` en mapp per problem · `work/` plan, baseline, överlämning
