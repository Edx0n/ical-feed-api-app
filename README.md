# iCal Feed API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

### Overview
A lightweight API for managing calendar events that automatically generates RFC5545 compliant .ics feeds for subscriptions.

### Features
- JSON REST API for CRUD operations
- Automatic iCal feed generation
- Schema validation via Zod
- In-memory persistence

### Tech Stack
- Node.js, Express, TypeScript, Zod, ical-generator

### Getting Started
1. `npm install`
2. `npm run dev`

### API Reference
| Method | Path | Description |
| --- | --- | --- |
| GET | /events | List all events |
| POST | /events | Create a new event |
| GET | /events/feed.ics | Download .ics calendar feed |

### Project Structure
- src/routes/ (Endpoints)
- src/services/ (Logic)
- src/store/ (Data)
- src/schemas/ (Validation)

### Available Scripts
- `npm run dev`: Start dev server
- `npm run build`: Compile to JS
- `npm run start`: Start production build

### License
MIT

### Author
Built by [@Edx0n](https://github.com/Edx0n)