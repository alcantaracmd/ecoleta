<h3 align="center">
	 NextLevelWeek 1.0 🚀
</h3>

# ♻️ Ecoleta

Ecoleta connects companies and entities that collect organic and inorganic waste with people who need to dispose of their waste in an ecological way.

Companies or entities register on the **web platform** by sending:

- An image of the collection point, the entity's name, e-mail, WhatsApp and the location on the map.
- One or more collection items:
  - Lamps
  - Batteries
  - Papers and cardboard
  - Electronic waste
  - Organic waste
  - Kitchen oil

People use the **mobile app** to:

- Browse the map and find collection points in their city.
- Contact the entity by e-mail or WhatsApp.

## 🛠 Technology

| Part | Stack |
| --- | --- |
| API (`server/`) | [Node.js][nodejs], [Express][express], [Knex][knex] + SQLite, [TypeScript][typescript] |
| Web (`web/`) | [React][reactjs], [Vite][vite], [Leaflet][leaflet], [TypeScript][typescript] |
| Mobile (`mobile/`) | [React Native][rn], [Expo][expo] SDK 58, [React Navigation][rnav], [TypeScript][typescript] |

## ▶️ Running locally

Requirements: **Node.js 20+** (tested on Node 26) and npm. For the mobile app, the [Expo Go][expogo] app on your phone.

```bash
git clone https://github.com/alcantaracmd/ecoleta
cd ecoleta
```

> **Windows (PowerShell):** if `npm` fails with *"running scripts is disabled on this system"*, use `npm.cmd` instead of `npm` in the commands below, or allow local scripts once with `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

### 1. API — port 3333

```bash
cd server
npm install
npm run knex:migrate   # creates the SQLite database
npm run knex:seed      # inserts the 6 collection items (run only once)
npm run dev
```

### 2. Web — port 3000

In another terminal:

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000. The web app expects the API at `http://localhost:3333`.

### 3. Mobile

In another terminal, with the API running:

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go. The phone must be on the same Wi-Fi network as the computer: the app finds the API on the computer's IP (port 3333) automatically. On Windows, allow Node.js through the firewall on private networks if the phone can't reach the API.

## 🔌 API endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/items` | Lists the collection items |
| `GET` | `/points?city=&uf=&items=1,2` | Lists the points of a city that collect any of the given items |
| `GET` | `/points/:id` | Shows a point and its items |
| `POST` | `/points` | Creates a point (`multipart/form-data` with an `image` file) |

---

Project developed during **NLW - Next Level Week** by [Rocketseat](https://rocketseat.com.br).

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

[nodejs]: https://nodejs.org/
[express]: https://expressjs.com/
[knex]: https://knexjs.org/
[typescript]: https://www.typescriptlang.org/
[reactjs]: https://react.dev/
[vite]: https://vite.dev/
[leaflet]: https://leafletjs.com/
[rn]: https://reactnative.dev/
[expo]: https://expo.dev/
[expogo]: https://expo.dev/go
[rnav]: https://reactnavigation.org/
