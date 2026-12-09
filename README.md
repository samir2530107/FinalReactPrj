# FinalReactPrj — React Final Portfolio

A React/Vite portfolio organized to match the class structure in the screenshot. The NIGHTSHIFT design uses deep navy surfaces, bright lime accents, readable text, and responsive layouts.

## Folder structure

```text
src/
├── comp/                 # Portfolio pages and menu components
│   ├── Home.jsx
│   ├── Profile.jsx
│   ├── Projects.jsx
│   └── NotFound.jsx
└── projects/             # Three interactive project pages
    ├── CampusMarket.jsx
    ├── PlayersList.jsx
    ├── PlayersCard.jsx
    ├── PlayerList.css
    └── StudyPlanner.jsx
public/
└── playersimg/           # Add player photos here
```

## Five pages
1. Home — portfolio introduction, Samir’s name/ID, and links to the three apps.
2. Profile — one reusable member profile component with props, showing Samir’s IT major, Nepal/South Korea details, hobbies, and interests.
3. Study Planner — add, complete, delete, and filter tasks (All / Active / Completed); `useEffect` saves/restores tasks with `localStorage`.
4. Player Profiles — maps player data to reusable cards; practices props, style objects, search, and country filtering. Selecting a card reveals a short introduction; star buttons mark favorites and the Favorites filter shows saved picks.
5. Campus Market — campus-supply catalog, product search, quantity controls, and cart total. It fetches a no-token quote from DummyJSON using `fetch` and `async/await` to meet the API practice requirement.

The top navigation stays visible across pages. `Projects.jsx` renders the Link-based project menu on Home, leaving the five main pages as Home, Profile, and the three apps.

## Run

```bash
npm install
npm run dev
```

Run checks before submission:

```bash
npm run build
npm run lint
```

Campus Market’s inspiration quote needs an internet connection, but the catalog and cart still work if the quote service is unavailable. No API token is needed.

## Before submitting
- This draft shows one profile for Samir as requested. The professor’s sheet requires both team members’ names and student IDs; add a teammate profile/details if this is a team submission.
- Confirm the three application topics match what the instructor covered.
- Capture screenshots of all five pages for the separate PPTX/PDF report.
- Rename your submission ZIP with both real student IDs and do not include `node_modules`.
