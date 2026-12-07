# Designöversikt
**Röd tråd:** webbläsaren pratar bara med API:t; API:t och bakgrundsjobbet pratar med Docker och databasen.

| Del | Uppgift | Pratar med |
|---|---|---|
| React + TypeScript (webb) | Dashboard, containervyer, grafer, loggar, inloggning | API (REST) |
| ASP.NET Core Web API | Inloggning, roller, containerstyrning, data till webben | PostgreSQL, Docker Engine API |
| Bakgrundsjobb (worker) | Samlar CPU/RAM/disk, hälsa och upptid med jämna mellanrum | Docker Engine API, PostgreSQL |
| PostgreSQL | Användare, roller, registrerade containrar, mätvärden, händelser | API, worker |
| Docker Compose | Startar allt med ett kommando | alla delar |

## Säkerhet
- Docker styrs bara från backend, aldrig direkt från webbläsaren.
- Bara rollen Admin får starta, stoppa och starta om. Läsare får bara titta.
- Hemligheter (databaslösenord, JWT-nyckel) ligger aldrig i git: `.env.example` med platshållare.

Källa: projektidé 1 i [work/source/guide.txt](../work/source/guide.txt).
