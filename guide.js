/* In-app user manual (Setup → User manual, and Home). Keep in step with the app — see CLAUDE.md. */
window.RL_GUIDE = [
  ['Start here — first steps', `
    <ol>
      <li><b>Install the app.</b> iPhone: open the link in Safari → Share → <b>Add to Home Screen</b>. Android: Chrome → ⋮ → <b>Install app</b>. It then works offline at the range.</li>
      <li><b>Add your rifle:</b> Setup → Rifles → <b>+ New rifle</b> (name, calibre, twist, barrel).</li>
      <li><b>Add your components:</b> Stock → Bullets / Propellants / Primers → <b>📷 Photo</b>, <b>▦ Scan</b> or <b>+ New</b>. One entry per lot number.</li>
      <li><b>Add your brass:</b> Stock → Brass lots → <b>+ New brass lot</b> (your own lot numbers, e.g. Lot 1, Lot 2).</li>
      <li><b>Create a load recipe:</b> Loads → <b>+ New load</b> (rifle, bullet, propellant, primer, charge, COAL/CBTO, and the maximum from your load manual).</li>
      <li><b>Load a batch:</b> Batches → <b>+ Load a batch</b>. Stock and brass firings update automatically.</li>
      <li><b>Shoot it:</b> Range → <b>+ New range session</b> → <b>Record string</b> (velocities, group size).</li>
      <li>Optional: <b>Sync</b> between phone and PC (Setup → ⟳ Sync) and the <b>AI key</b> for photo reading (Setup → Photo reading).</li>
    </ol>
    <p>Units (mm/inch, m/s/fps, °C/°F …) are set under Setup → Settings, units &amp; brass rules.</p>`],
  ['The tabs at the bottom', `
    <table>
      <tr><td><b>Home</b></td><td>Quick buttons, ⚠ Alerts (tap to open), loaded ammo ready, recent range sessions.</td></tr>
      <tr><td><b>Loads</b></td><td>Load recipes, ladder / test series, velocity tests, target photos, 📖 notebook import.</td></tr>
      <tr><td><b>Batches</b></td><td>Every loading session, rounds left, 📋 loading log sheet with totals.</td></tr>
      <tr><td><b>Range</b></td><td>Range sessions, strings, ES / SD, group size in MOA and mil.</td></tr>
      <tr><td><b>Stock</b></td><td>Bullets, propellants, primers and brass lots; scan and photo stock-in.</td></tr>
      <tr><td><b>Data</b></td><td>Links to the load data of every maker in your stock.</td></tr>
      <tr><td><b>Setup</b></td><td>Rifles, sync, settings &amp; units, AI key, backup, share, feedback, this manual.</td></tr>
    </table>`],
  ['Stock: lots, open and finished', `
    <p>Every bullet, propellant and primer entry is <b>one lot of one product</b>. Same product with a different lot number = a new entry.</p>
    <ul>
      <li><b>Status:</b> <i>In stock</i> (sealed), <i>Open</i> (the box or tub you're loading from — one per product), <i>Finished</i> (empty, kept for history).</li>
      <li><b>Stock left</b> is worked out for you: bought − used by batches − written off. Propellant used = charge (gr) × rounds × 0.0648 g.</li>
      <li><b>Which lot is used:</b> the Open lot; if none is open, the <b>oldest lot in stock</b> first. It becomes Open when you save a batch.</li>
      <li><b>Propellants</b> show one card per designation (e.g. Somchem S335) with the total grams and tub count — tap it to see each lot.</li>
      <li><b>Containers:</b> with a pack size set, cards show e.g. <i>2 tubs (1 open, 1 sealed)</i>.</li>
      <li><b>Identical entries</b> (same product and lot) show a yellow notice — tap <b>Combine</b>.</li>
      <li><b>Search and filter</b> at the top of each list (calibre, maker, weight …).</li>
    </ul>`],
  ['Adding stock: photo, barcode, manual', `
    <ul>
      <li><b>📷 Photo:</b> photograph the label; the form fills itself in. Tap <b>📷 Lot</b> to photograph the lot number. Needs the AI key and signal.</li>
      <li><b>▦ Scan:</b> the first scan of a product — fill it in once with the pack size. Later scans open <b>Stock in</b>: add to the same lot, or choose <b>+ New lot</b>. Works offline.</li>
      <li><b>+ New:</b> type it in. <i>Total bought</i> is for that lot only.</li>
    </ul>`],
  ['Finishing a tub or box', `
    <ol><li>Stock → tap the <b>OPEN</b> lot.</li><li>Status = <b>Finished (empty)</b> → Save.</li></ol>
    <p>Whatever was still shown as left is written off, and the next batch uses the next lot automatically. Finished by mistake? Set it back to In stock or Open.</p>`],
  ['Brass lots', `
    <ul>
      <li>Each lot has <b>your own lot number</b> (Lot 1, 2, 3 …) and the maker's lot number.</li>
      <li><b>Work in batches of</b> 50, 75, 100, 200 … — e.g. 100 cases in batches of 50 makes Lot 1 and Lot 2.</li>
      <li><b>Used brass:</b> enter times fired, neck sizes since full-length and firings since anneal as they are now.</li>
      <li><b>Rules</b> (full-length resize, anneal, retire, trim) per lot or as defaults in Settings. The app warns when work is due.</li>
      <li>Mark the case heads and boxes so lots don't get mixed; each loading counts as one firing for that lot.</li>
    </ul>`],
  ['Load recipes and development', `
    <ul>
      <li><b>Recipe:</b> rifle, bullet, propellant, primer, charge, COAL / CBTO, jump, and the <b>manual maximum</b> — the app won't save a charge above it.</li>
      <li><b>Ladder planner:</b> creates a charge or seating-depth test series (optionally with batches) and charts velocity and group per step.</li>
      <li><b>Velocity tests:</b> up to 5 per load in development — date, season, speed, ammo and air temperature, humidity.</li>
      <li><b>Proven load:</b> Edit → status <i>Proven</i>, and enter the <b>average velocity</b> and the temperature it was measured at.</li>
      <li><b>Target photos:</b> on the load page tap <b>📷 Add target photo</b>, photograph the shot target, then add the date, which velocity test it belongs to, distance, shots and group size (MOA is worked out). Tap a photo to view it full size, edit it or save the image. Photos sync and are in backups.</li>
      <li><b>📖 Import notebook:</b> photograph handwritten load pages; AI turns them into recipes and results (history only — no stock used).</li>
    </ul>`],
  ['Loading batches', `
    <ol>
      <li>Batches → <b>+ Load a batch</b> (or from the log sheet for one rifle).</li>
      <li>Pick the recipe and brass lot, enter rounds and date.</li>
      <li>Check the top of the form: lots used, brass work due, stock warnings.</li>
      <li>Tick the case prep done → Save.</li>
    </ol>
    <p>Each batch gets a number (e.g. 308WIN-261115-01) to write on the box. The <b>📋 Loading log sheet</b> shows totals per load and per bullet, and exports to CSV.</p>`],
  ['At the range', `
    <ul>
      <li>Range → <b>+ New range session</b>: rifle, distance, weather.</li>
      <li><b>Record string:</b> pick the batch, paste or type velocities, enter group size. Average, ES, SD, MOA and mil are worked out.</li>
      <li>Rounds fired come off the batch's "rounds left" and count toward the rifle's round count.</li>
    </ul>`],
  ['Load data links (Data tab)', `
    <p>Every maker in your stock gets an <b>Open load data ↗</b> button. Known makers (Somchem, Hodgdon/IMR, Hornady, Sierra, Vihtavuori, Peregrine, Reload Swiss) link to their official pages; new makers are looked up automatically (with the AI key) or by web search. <b>✎ Link</b> sets your own address.</p>
    <p><b>Always use the maker's published data, start low and work up.</b></p>`],
  ['Sync, backup and the AI key', `
    <ul>
      <li><b>Sync:</b> Setup → ⟳ Sync. First device: email + password, tick <i>first time</i>, then confirm the email. Other devices: same email and password. Data on each device is merged, not overwritten.</li>
      <li><b>iPhone:</b> the Home Screen icon and a Safari tab keep separate data — sign in on the one you use.</li>
      <li><b>Backup:</b> Setup → Export backup (a file you can keep or move to another device).</li>
      <li><b>AI key</b> (photo reading, notebook import, finding links): create a key at console.anthropic.com, set a small monthly spend limit, paste it under Setup → Photo reading. It stays on that device only.</li>
    </ul>`],
  ['Settings, units and sorting', `
    <ul>
      <li>Choose units per measurement: lengths, barrel, velocity, distance, group, temperature, pressure, altitude. Changing a unit converts existing data.</li>
      <li>Lists sort A→Z, numbers small to large; loads newest first; batches and sessions newest date first.</li>
      <li>The app updates itself when you open it; the version is at the bottom of Setup.</li>
    </ul>`],
  ['Safety', `<p>Reload Log records <b>your own</b> data and does not supply load data. Use published load manuals, start low, work up carefully and watch for pressure signs. You are responsible for every load you assemble and fire.</p>`]
];
