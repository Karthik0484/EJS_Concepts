# EJS Examples 📚

Collection of small Express + EJS example projects used for learning EJS templating and passing data from routes to views.

## 🔎 Overview
This workspace contains multiple example projects demonstrating basic EJS usage with Express. Each example is self-contained in its own folder with its own `package.json` and `index.js` server file.

## 📁 Projects
- `intro/` — Minimal example showing EJS rendering and basic route setup.
- `4.1 EJS Tags/` — Examples of different EJS tags and usage patterns.
- `4.2 Passing Data/` — Demonstrates handling a POST form and passing computed data to an EJS view. (Has its own `README.md` and `.gitignore`.)

## ⚙️ Prerequisites
- Node.js v14+ installed

## ▶️ Quick start (per-project)
1. Open a terminal and change into the example folder you want to run, e.g. `cd "4.2 Passing Data"`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the app:

   ```bash
   node index.js
   ```

4. Open your browser at `http://localhost:3000` (or the port shown in the server output).

> Tip: Add a `start` script to a project's `package.json` like `"start": "node index.js"` to run with `npm start`.

## 🧰 Notes
- Many examples use ES module syntax (`"type": "module"` in `package.json`). Use `node index.js` (Node will respect ESM when `type: module` is set).
- Root `.gitignore` is present to ignore `node_modules/`, logs, and editor files.

## ✍️ Contributing
- Feel free to add more examples or improve existing examples. Submit a PR with changes and a brief description of the improvement.

---

If you'd like, I can add `npm start` scripts to each example's `package.json` and add run/test badges to this README. Would you like me to do that? ✅