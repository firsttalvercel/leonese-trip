const app = document.querySelector('#app') as HTMLDivElement

app.innerHTML = `
  <div style="font-family: Arial; padding: 20px; max-width: 1000px; margin: auto; line-height: 1.6;">
    
    <h1>Leonese Plateau Journey</h1>
    <p><b>Madrid → Jiménez de Jamuz</b> | 2-Day Slow Travel Itinerary</p>

    <iframe
      width="100%"
      height="420"
      style="border:0; border-radius:12px; margin:20px 0;"
      loading="lazy"
      src="https://www.google.com/maps?q=Madrid%20to%20Jimenez%20de%20Jamuz&output=embed"
    ></iframe>

    <h2>🌿 Atmosphere</h2>
    <p>
      The Leonese plateau is austere, dry, and incredibly clean. Expect vast open land,
      sharp light, and almost no pollution — a complete contrast to Madrid.
    </p>

    <h2>🌡 Weather</h2>
    <p>~14°C daytime, dropping to ~4°C at night. Bring layers.</p>

    <h2>🚗 Day 1 — The Ritual of the Ox</h2>

    <h3>09:30 — Departure from Madrid</h3>
    <p>Drive via A-6 into the Meseta. Empty Spain begins here.</p>

    <h3>12:15 — Puente de la Vizana</h3>
    <p>Ancient Roman bridge over the Órbigo River. Quiet, non-touristy reset stop.</p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Puente%20de%20la%20Vizana&output=embed"></iframe>

    <h3>13:45 — León (Barrio Húmedo + Cathedral)</h3>
    <p>
      Tapas in the old town + visit the gothic cathedral with legendary stained glass.
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Leon%20Cathedral&output=embed"></iframe>

    <h3>18:15 — Bodega El Capricho</h3>
    <p>
      The centerpiece. A world-renowned ox-focused restaurant. 
      Tour the farm + caves, then go all-in with the tasting menu.
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=El%20Capricho%20Jimenez%20de%20Jamuz&output=embed"></iframe>

    <h2>🍷 Day 2 — Terroir & Culture</h2>

    <h3>11:30 — Fuentes del Silencio</h3>
    <p>
      Boutique winery recovering ancient vines like Prieto Picudo. 
      Authentic, non-commercial, high-quality tasting.
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Fuentes%20del%20Silencio&output=embed"></iframe>

    <h3>13:00 — Castrillo de los Polvazares</h3>
    <p>
      Red-stone Maragato village. Try Cocido Maragato (meat first, soup last).
    </p>
    <iframe width="100%" height="250" style="border:0;border-radius:10px;"
      src="https://www.google.com/maps?q=Castrillo%20de%20los%20Polvazares&output=embed"></iframe>

    <h2>🏁 Return</h2>
    <p>16:30 — Drive back to Madrid with optional food stops.</p>

  </div>
`