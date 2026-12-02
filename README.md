# Mini-Abstimmung

Kleine Web-App für Abstimmungen: Frage mit 2 bis 5 Antworten anlegen, per Link abstimmen
(jede Person nur einmal), Ergebnis mit Stimmen und Prozent ansehen.

Technik: Next.js (App Router) mit TypeScript, Server Actions mit normalen Formularen,
schlichtes CSS, keine weiteren Bibliotheken. Daten liegen nur im Arbeitsspeicher.

## Starten

Voraussetzung: Node.js 20.9 oder neuer.

```powershell
npm install
npm run dev
```

Dann http://localhost:3000 öffnen.

Produktionsbuild: `npm run build` und danach `npm start`.

Hinweis: Nach einem Neustart des Servers sind alle Abstimmungen weg.

## Seiten

- `/` – Abstimmung anlegen, danach wird der Abstimm-Link angezeigt
- `/poll/[id]` – abstimmen; wer schon abgestimmt hat, sieht einen Hinweis
- `/poll/[id]/results` – Stimmen pro Option und Prozent (Reload für neue Zahlen)

## Aufbau

- `lib/store.ts` – Map auf `globalThis` mit `createPoll`, `getPoll`, `addVote`
- `app/actions.ts` – Server Actions `createPollAction` und `voteAction`
- `app/page.tsx`, `app/poll/[id]/page.tsx`, `app/poll/[id]/results/page.tsx` – die drei Seiten

„Nur einmal abstimmen“: Beim ersten Abstimmen bekommt der Browser ein httpOnly-Cookie mit einer
zufälligen Voter-ID. Der Server speichert pro Abstimmung, welche IDs schon abgestimmt haben, und
prüft das in der Server Action.

## Reflexion

Ich habe eine kleine Abstimmungs-App mit Next.js und TypeScript gebaut: Frage mit 2 bis 5 Antworten anlegen, per Link abstimmen, Ergebnis mit Stimmen und Prozent ansehen.
Mit Claude Code habe ich zuerst im Plan Mode einen Plan in kleinen Schritten erstellt und ihn von einem zweiten KI-Chat gegenlesen lassen. Dabei kamen z. B. die Prüfung ungültiger Antwort-Indizes und der Hinweis auf async params dazu.
Danach hat der Agent Schritt für Schritt gebaut. Nach jedem Schritt habe ich mir den Code erklären lassen und erst dann committet.
Der Agent hat dabei selbst einen Fehler gefunden: Number("") ergibt in JavaScript 0, eine leere Auswahl wäre sonst als Stimme für die erste Antwort gezählt worden. Ich habe mir erklären lassen, warum.
Am Ende haben wir den Ablauf im Browser getestet: Anlegen, leere Felder, Abstimmen, zweiter Versuch, unbekannte ID.
Offen ist, dass die Sperre nur über ein Cookie läuft. Wer es löscht oder ein Inkognito-Fenster nutzt, kann nochmal abstimmen. Außerdem sind die Daten nach einem Neustart weg, und es gibt keine automatisierten Tests.
Mit mehr Zeit würde ich eine Datenbank (z. B. SQLite) anbinden, Tests für lib/store.ts schreiben, den vollen Teilen-Link mit Kopier-Button anzeigen und die Ergebnisse live aktualisieren.
Für echte Wahlen bräuchte man pro Wähler einen einmaligen Abstimm-Link, und Wähler und Stimme müssten getrennt gespeichert werden, damit die Wahl geheim bleibt.
