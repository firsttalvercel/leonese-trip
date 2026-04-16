const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
<style>
  .pilgrimage-container {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    max-width: 1100px;
    margin: auto;
    padding: 20px;
    line-height: 1.8;
    color: #333;
    background-color: #fcfcfc;
  }
  
  .mission-header {
    text-align: center;
    background: white;
    border: 1px solid #eee;
    border-radius: 30px;
    padding: 60px 20px;
    margin-bottom: 40px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.02);
  }
  .alpha-logo {
    width: 100px;
    height: 100px;
    margin: 0 auto 20px;
    background: #1a1a1a;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    border: 3px solid #8B0000;
  }
  .group-title {
    font-size: 1.1rem;
    color: #8B0000;
    text-transform: uppercase;
    letter-spacing: 12px;
    font-weight: 800;
    margin-bottom: 10px;
    display: block;
  }

  .master-map-container {
    width: 100%;
    height: 550px;
    border-radius: 30px;
    overflow: hidden;
    margin-bottom: 40px;
    position: relative;
    border: 8px solid #1a1a1a;
    outline: 2px solid #8B0000;
    box-shadow: inset 0 0 20px rgba(0,0,0,0.5), 0 15px 45px rgba(0,0,0,0.15);
  }

  .readiness-summary {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 50px;
    background: white;
    border: 1px solid #eee;
    border-radius: 24px;
    padding: 30px;
  }
  .summary-item { text-align: center; }
  .summary-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; color: #999; font-weight: bold; }
  .summary-value { font-size: 1.1rem; color: #3A4750; font-weight: bold; margin-top: 5px; }

  .intel-alert {
    background: #fffafa;
    border: 1px solid #ffeded;
    border-radius: 20px;
    padding: 25px;
    margin-bottom: 60px;
    display: flex;
    align-items: center;
    gap: 25px;
  }
  .intel-alert h4 { margin: 0; color: #8B0000; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }

  .stop-container { 
    margin-bottom: 80px; 
    background: white;
    border: 1px solid #eee;
    padding: 40px;
    border-radius: 30px;
    position: relative;
  }

  .time-badge {
    background: #8B0000; 
    color: #fff; 
    padding: 12px 20px;
    border-radius: 12px; 
    font-weight: 800;
    font-size: 1rem; 
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
  }

  .map-wrapper {
    width: 100%;
    height: 380px;
    border-radius: 20px;
    margin-top: 30px;
    overflow: hidden;
    border: 1px solid #eee;
  }
  .map-wrapper iframe { width: 100%; height: 100%; border: 0; }

  .logistics-footer { 
    background: #1a1a1a; 
    color: #fff; 
    padding: 60px 40px; 
    border-radius: 40px 40px 0 0; 
    margin-top: 100px;
    border-top: 8px solid #8B0000;
  }
  .logistics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 25px; margin-top: 40px; }
  .billeting-card { 
    background: rgba(255,255,255,0.05); 
    padding: 25px; 
    border-radius: 18px; 
    border-bottom: 3px solid #8B0000; 
  }
  
  .links-archive {
    margin-top: 50px;
    padding-top: 30px;
    border-top: 1px solid rgba(255,255,255,0.1);
  }
  .intel-link {
    display: inline-block;
    color: #ffcc00;
    text-decoration: none;
    font-size: 0.85rem;
    margin-right: 25px;
    margin-bottom: 15px;
    padding: 10px 15px;
    background: rgba(0,0,0,0.2);
    border-radius: 8px;
    transition: 0.3s;
  }
  .intel-link:hover { background: #ffcc00; color: #3A4750; }

  @media (max-width: 768px) {
    .stop-container { padding: 30px 20px; }
    .logistics-grid { grid-template-columns: 1fr; }
    .main-title { font-size: 2.5rem !important; }
  }
</style>

<div class="pilgrimage-container">

  <header class="mission-header">
    <div class="alpha-logo">
      <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10L10 90H90L50 10Z" stroke="#8B0000" stroke-width="4"/>
        <path d="M35 55C35 55 40 45 50 45C60 45 65 55 65 55" stroke="white" stroke-width="3" stroke-linecap="round"/>
        <path d="M45 65L50 70L55 65" stroke="#8B0000" stroke-width="3" stroke-linecap="round"/>
        <path d="M25 80L50 85L75 80" stroke="white" stroke-width="2"/>
      </svg>
    </div>
    <span class="group-title">Machos Alfa</span>
    <h1 style="margin: 0; color: #1a1a1a; font-size: 3.5rem; letter-spacing: -2px; font-weight: 900;">OX & EARTH PILGRIMAGE</h1>
    <p style="color: #888; font-size: 1.1rem; margin-top: 10px;">The definitive route to the Mecca of Meat</p>
  </header>

  <div class="master-map-container">
    <iframe style="width:100%; height:100%; border:0;" 
      src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1544322.095208453!2d-5.86016668740523!3d41.44453538410034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0xd422eb29b3524b1%3A0x6e268685e135f257!2sAlcobendas%2C%20Madrid!3m2!1d40.5474581!2d-3.6420951!4m5!1s0xd39ec53b1ec91cd%3A0xf6f9766233a1052d!2sBodega%20El%20Capricho%2C%20Calle%20Carrobierzo%2C%20Jim%C3%A9nez%20de%20Jamuz!3m2!1d42.27419!2d-5.9188839!5e0!3m2!1sen!2ses!4v1713210000000!5m2!1sen!2ses">
    </iframe>
  </div>

  <div class="readiness-summary">
    <div class="summary-item">
      <div class="summary-label">Departure</div>
      <div class="summary-value">10:00 AM</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">Route Loop</div>
      <div class="summary-value">628 km Total</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">León Climate</div>
      <div class="summary-value">6°C - 18°C</div>
    </div>
    <div class="summary-item">
      <div class="summary-label">Core Target</div>
      <div class="summary-value">15yr Working Ox</div>
    </div>
  </div>

  <div class="intel-alert">
    <div style="font-size: 1.8rem;">📍</div>
    <div>
      <h4>Operational Intel: Traffic</h4>
      <p style="margin: 5px 0 0 0; font-size: 0.95rem; color: #666;">Leaving at 10:00 AM requires a direct A-6 sweep. Expect friction through Las Rozas; maintain focus until the Guadarrama pass clears.</p>
    </div>
  </div>

  <main>
    <h2 style="color: #1a1a1a; text-transform: uppercase; letter-spacing: 4px; font-size: 1.2rem; border-left: 6px solid #8B0000; padding-left: 20px; margin-bottom: 40px; font-weight: 800;">Day 1: The Ritual Ascent</h2>

    <div class="stop-container">
      <div class="time-badge"><span>14:00</span> <span>⛪</span></div>
      <h3 style="font-size: 2rem; margin: 0 0 10px 0; color: #3A4750; font-weight: 800;">Gothic Light & The Húmedo</h3>
      <p style="color: #666;">Culture check at the Cathedral, then immediate pivot to <b>Barrio Húmedo</b>. Secure your spot at <b>La Bicha</b> for the mandatory morcilla. Pace your drinks; the night is long.</p>
      <div class="map-wrapper">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2931.328325997424!2d-5.568864723385806!3d42.599120671171994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd379a94f6f7b3b3%3A0x6e2a225381f18544!2sCathedral%20of%20Le%C3%B3n!5e0!3m2!1sen!2ses!4v1713210100000!5m2!1sen!2ses"></iframe>
      </div>
    </div>

    <div class="stop-container" style="border: 2px solid #8B0000; background: #fffafa;">
      <div class="time-badge" style="background: #1a1a1a;"><span>18:30</span> <span>🥩</span></div>
      <h3 style="font-size: 2.2rem; margin: 0 0 10px 0; color: #8B0000; font-weight: 900;">Bodega El Capricho</h3>
      <p style="color: #333; font-weight: 600;">The Sanctuary of the Working Ox in Jiménez de Jamuz.</p>
      <p>Order the <b>Menú Homenaje</b>. You are here for meat aged to structural perfection in a subterranean clay cave. Eat the fat; it holds the history of the animal.</p>
      <div class="map-wrapper">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2946.068305018617!2d-5.921458823396826!3d42.27419397120008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd39ec53b1ec91cd%3A0xf6f9766233a1052d!2sBodega%20El%20Capricho!5e0!3m2!1sen!2ses!4v1713210200000!5m2!1sen!2ses"></iframe>
      </div>
    </div>

    <h2 style="color: #1a1a1a; text-transform: uppercase; letter-spacing: 4px; font-size: 1.2rem; border-left: 6px solid #8B0000; padding-left: 20px; margin-top: 100px; margin-bottom: 40px; font-weight: 800;">Day 2: Terroir Extraction</h2>

    <div class="stop-container">
      <div class="time-badge"><span>11:30</span> <span>🍷</span></div>
      <h3 style="font-size: 2rem; margin: 0 0 10px 0; color: #3A4750; font-weight: 800;">Fuentes del Silencio</h3>
      <p style="color: #666;">Post-feast recovery via high-altitude Mencía. The acidity of these slate-grown grapes is the mechanical requirement for systemic balance.</p>
      <div class="map-wrapper">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2950.551824888796!2d-5.992834523399451!3d42.20173597120593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd39e3f68449c259%3A0x6338f9069d2f392b!2sFuentes%20del%20Silencio!5e0!3m2!1sen!2ses!4v1713210300000!5m2!1sen!2ses"></iframe>
      </div>
    </div>

    <div class="stop-container">
      <div class="time-badge"><span>14:00</span> <span>🏘️</span></div>
      <h3 style="font-size: 2rem; margin: 0 0 10px 0; color: #3A4750; font-weight: 800;">Castrillo de los Polvazares</h3>
      <p style="color: #666;">The final test: <b>Cocido Maragato</b>. Preserved red-stone village. Remember the reverse order: Meats first, then chickpeas, finish with soup.</p>
      <div class="map-wrapper">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2938.8631551888257!2d-6.131948323391456!3d42.478648171181824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd309977a4931a21%3A0x88f58b88d363d64c!2sCastrillo%20de%20los%20Polvazares!5e0!3m2!1sen!2ses!4v1713210400000!5m2!1sen!2ses"></iframe>
      </div>
    </div>
  </main>

  <footer class="logistics-footer">
    <h2 style="color: #ffcc00; margin-top: 0; font-size: 1.8rem; text-transform: uppercase; letter-spacing: 3px;">Trip Essentials</h2>
    <div class="logistics-grid">
      <div class="billeting-card">
        <h4>🚙 Transport</h4>
        <p style="color: #cbd5e0;">A-6 Madrid-León corridor. 628km total loop. Check tire pressure for the mountain passes.</p>
      </div>
      <div class="billeting-card">
        <h4>🛌 Billeting</h4>
        <p style="color: #cbd5e0;"><b>Hospedaje Doña Elvira:</b> Tactical proximity to the Ox. Walking distance for extraction after dinner.</p>
      </div>
      <div class="billeting-card">
        <h4>❄️ Climate Gear</h4>
        <p style="color: #cbd5e0;">6°C-18°C. Mountain air is crisp. Rugged boots for stone village terrain. Layers mandatory.</p>
      </div>
      <div class="billeting-card">
        <h4>🍺 Tapas Rule</h4>
        <p style="color: #cbd5e0;">In León, every drink comes with a free tapa. Pace yourself or risk mission failure before dinner.</p>
      </div>
    </div>

    <div class="links-archive">
      <div style="margin-bottom: 20px; font-size: 0.8rem; color: #888; text-transform: uppercase; letter-spacing: 2px;">Verified Intelligence Archive</div>
      <a href="https://bodegaelcapricho.com/es/" target="_blank" class="intel-link">🔗 EL CAPRICHO SITE</a>
      <a href="https://www.guiarepsol.com/es/fichas/restaurante/el-capricho-9167/" target="_blank" class="intel-link">🔗 REPSOL GUIDE</a>
      <a href="https://5barricas.valenciaplaza.com/el-capricho-el-sueno-de-jose-gordon-hecho-realidad/" target="_blank" class="intel-link">🔗 THE OX DOSSIER</a>
      <a href="https://www.traveler.es/articulos/el-capricho-templo-de-la-carne-estara-dos-semanas-en-madrid" target="_blank" class="intel-link">🔗 TRAVELER REVIEW</a>
    </div>
  </footer>

</div>
`