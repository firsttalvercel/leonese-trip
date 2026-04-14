const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <div style="font-family: Arial; padding: 20px; max-width: 1000px; margin: auto; line-height: 1.6;">
    
    <h1>🐂 The Ox & Stone Route</h1>
    <p><b>Madrid → Jiménez de Jamuz</b> | 2-Day Slow Travel Through the Leonese Plateau</p>

    <iframe
      width="100%"
      height="420"
      style="border:0; border-radius:12px; margin:20px 0;"
      loading="lazy"
      src="https://www.google.com/maps?q=Madrid%20to%20Jimenez%20de%20Jamuz&output=embed"
    ></iframe>

    <h2>🌿 Atmosphere</h2>
    <p>
      The Leonese plateau is raw, silent, and expansive. You leave Madrid’s density behind and enter a landscape shaped by wind, stone, and distance. This is slow Spain.
    </p>

    <h2>🌡 Conditions</h2>
    <p>
      Weather: 4°C–14°C depending on altitude and time of day.<br>
      Air Quality: Excellent (rural plateau, minimal pollution)<br>
      Light: Strong contrast, golden afternoon tones
    </p>

    <h2>🚗 Day 1 — Departure into the Plateau</h2>

    <h3>09:30 — Madrid Exit</h3>
    <p>Northbound via A-6. Urban density dissolves within 40 minutes.</p>

    <h3>12:15 — Puente de la Vizana</h3>
    <p>Roman stone bridge over the Órbigo River. First silence stop.</p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Puente%20de%20la%20Vizana&output=embed"></iframe>

    <h3>13:45 — León (Old Town + Cathedral)</h3>
    <p>
      Tapas culture in Barrio Húmedo followed by the gothic Cathedral of León — one of Europe’s purest stained glass structures.
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Leon%20Cathedral&output=embed"></iframe>

    <h3>18:15 — Bodega El Capricho</h3>
    <p>
      Arrival at the ox temple of Spain. Underground caves, aged beef, and slow-fire tradition.
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=El%20Capricho%20Jimenez%20de%20Jamuz&output=embed"></iframe>

    <h2>🍷 Day 2 — Stone Villages & Rural Memory</h2>

    <h3>11:30 — Fuentes del Silencio</h3>
    <p>Minimal intervention winery focused on old vines and terroir purity.</p>

    <h3>13:00 — Castrillo de los Polvazares</h3>
    <p>
      A fully preserved Maragato village built from red stone. Try Cocido Maragato (meat first, soup last).
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Castrillo%20de%20los%20Polvazares&output=embed"></iframe>

    <h2>🏁 Return to Madrid</h2>
    <p>
      16:30 — Return via A-6. Gradual re-entry into urban Spain.
    </p>

  </div>
`