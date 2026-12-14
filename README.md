# Hablemos 🇪🇸

Jednoduchá webová aplikace pro trénink španělské konverzace (pro Čechy). Bez instalace a bez serveru – čisté HTML/CSS/JS.

- **Ráno ☀️ / Večer 🌙** (aplikace nabídne aktuální) a témata **Restaurace, Cestování, Práce**.
- **Věty** – česky → řekni španělsky → ukaž řešení → označ „Umím / Zopakovat“. Neznámé věty se zobrazují dříve.
- **Mini-dialog** – aplikace nahlas „položí“ otázku, odpovíte nahlas a porovnáte se vzorem.
- Přehrávání výslovnosti (Web Speech API) a volitelné rozpoznávání řeči (Chrome).
- Série dnů a pokrok se ukládají v prohlížeči (`localStorage`).

## Spuštění
Otevřete `index.html`, nebo `python3 -m http.server` a jděte na http://localhost:8000.
Na GitHubu: Settings → Pages → větev `main`, složka `/`.

## Přidání vět
Upravte `js/data.js` – každá věta je `{ es, cs }`, dialog `{ q, a, cs }`.
