class AulasComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.hoje = "ter";
  }

  connectedCallback() {
    this.loadData();
  }

  // cor do chip de CR (verde >=8, laranja 6–7.9, vermelho <6)
  getNotaColor(nota) {
    const n = parseFloat(nota);
    if (Number.isNaN(n)) return "#126ae2";
    if (n < 6) return "#dc3545";
    if (n < 8) return "#fd7e14";
    return "#28a745";
  }

  async loadData() {
    try {
      const resp = await fetch("aulas.json");
      const aulas = await resp.json();
      this.render(aulas);
    } catch (e) {
      console.error("Erro ao carregar aulas:", e);
    }
  }

  render(aulas) {
    const aulasDia = aulas.filter((a) => a.data === this.hoje);

    // Injeta o CSS e HTML diretamente
    this.shadowRoot.innerHTML = `
      <style>
        /* Reset básico */
        * { box-sizing: border-box; margin: 0; padding: 0; }

        :root{
          --brand:#1976d2;
          --bg:#f5f7fb;
          --card:#ffffff;
          --text:#0e1525;
          --muted:#6b7280;
          --radius:14px;
          --shadow:0 6px 20px rgba(17, 24, 39, 0.08);
        }

        .page{
          background: var(--bg);
          min-height: 100vh;
          padding: 14px 12px 24px;
          font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Inter,system-ui,Arial,sans-serif;
          color:var(--text);
        }
        
        .card{
          background:var(--card);
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          overflow:hidden;
          margin-bottom:16px;
        }
        
        .card-flat{
          background:transparent;
          box-shadow:none;
        }
        
        .card-pad{
          padding:14px;
        }
        
        .topbar{
          display:flex;
          align-items:center;
          justify-content:space-between;
          margin-bottom:8px;
        }
        
        .icon-btn{
          border:0;
          background:var(--card);
          width:36px; height:36px;
          border-radius:10px;
          display:grid; place-items:center;
          box-shadow:var(--shadow);
          cursor:pointer;
        }
        
        .icon{ font-size:16px; }
        
        .brand{
          font-size:24px;
          font-weight:800;
          color:var(--brand) !important;
          letter-spacing:0.3px;
        }
        
        .hello{
          font-size:20px;
          font-weight:800;
          margin-bottom:10px;
        }
        
        .alert{
          display:flex;
          gap:10px;
          align-items:flex-start;
          font-size:14px;
          color:#334155;
          padding:10px 0;
          border-top:1px solid #eef2f7;
        }
        .alert:first-of-type{ border-top:0; }
        .alert-ico{ font-size:16px; line-height:1.2; }
        
        .aula{ padding-top:12px; padding-bottom:14px; }
        
        .prova-pill{
          background:var(--brand);
          color:#fff;
          font-weight:800;
          font-size:12px;
          padding:8px 18px;
          border-radius:999px;
          display:inline-block;
          align-self:center;
          margin:4px auto 12px;
          text-align:center;
        }
        
        .disciplina{
          font-size:14px;
          font-weight:800;
          margin-bottom:6px;
        }
        
        .lh{
          font-size:13px;
          color:#111827;
          margin-bottom:10px;
        }
        
        .chips{
          display:flex;
          gap:10px;
        }
        
        .chip{
          border-radius:999px;
          padding:8px 12px;
          font-size:12px;
          font-weight:800;
          line-height:1;
          display:inline-flex;
          align-items:center;
          justify-content:center;
        }
        
        .chip-solid{
          background:var(--brand);
          color:#fff;
        }
        
        .chip-outline{
          background:#fff;
          border:2px solid var(--chip-outline, var(--brand));
          color:var(--chip-outline, var(--brand));
        }
        
        .event{ overflow:hidden; }
        
        .event-banner{
          position:relative;
          height:180px;
          background:#000;
        }
        
        .banner-img{
          position:absolute; inset:0;
          background-image:linear-gradient(to bottom, rgba(0,0,0,.1), rgba(0,0,0,.35)), url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop');
          background-size:cover;
          background-position:center;
        }
        
        .nav{
          position:absolute;
          top:50%; transform:translateY(-50%);
          width:30px; height:30px;
          border-radius:999px;
          border:0; cursor:pointer;
          background:rgba(255,255,255,.85);
          box-shadow: var(--shadow);
          font-size:18px;
          line-height:1;
        }
        .nav-left{ left:10px; }
        .nav-right{ right:10px; }
        
        .event-body{ background:#fff; }
        
        .event-title-emoji{
          font-size:14px;
          color:#1f2937;
          margin-bottom:6px;
        }
        
        .event-title{
          font-size:14px;
          font-weight:800;
          margin-bottom:6px;
        }
        
        .event-desc{
          font-size:13px;
          color:#374151;
          margin-bottom:10px;
        }
        
        .event-infos{
          display:flex;
          gap:12px;
          flex-wrap:wrap;
        }
        
        .info{
          font-size:13px;
          color:#111827;
          display:flex;
          align-items:center;
          gap:6px;
        }
        .info-ico{ font-size:14px; }
      </style>

      <div class="page">
        <!-- header -->
        <header class="topbar card-flat">
          <button class="icon-btn" aria-label="menu">
            <span class="icon">☰</span>
          </button>
          <div class="brand"><i>Inatel</i></div>
          <button class="icon-btn" aria-label="perfil">
            <span class="icon">👤</span>
          </button>
        </header>

        <!-- welcome -->
        <section class="card card-pad">
          <h1 class="hello">Olá Raphael!</h1>

          <div class="alert">
            <span class="alert-ico">🔔</span>
            <span class="alert-txt">Você possui um armário reservado com entrega para hoje...</span>
          </div>

          <div class="alert">
            <span class="alert-ico">☐</span>
            <span class="alert-txt">Você possui uma pendência no financeiro...</span>
          </div>
        </section>

        <!-- aulas -->
        ${aulasDia
          .map((a) => {
            const provaVis = a.prova_alert ? "" : "style='display:none'";
            const crColor = this.getNotaColor(a.nota);
            return `
            <section class="card card-pad aula">
              <div class="prova-pill" ${provaVis}>PROVA: ${a.prova}</div>

              <h2 class="disciplina">${a.disciplina}</h2>
              <p class="lh">Local e Horário: <b>${a.local} - ${a.horario}</b></p>

              <div class="chips">
                <div class="chip chip-solid">FALTAS: ${a.frequencia}</div>
                <div class="chip chip-outline" style="--chip-outline:${crColor}">CR: ${a.nota}</div>
              </div>
            </section>
          `;
          })
          .join("")}

        <!-- evento -->
        <section class="card event">
          <div class="event-banner">
            <!-- use qualquer imagem 16:9 sua aqui -->
            <div class="banner-img"></div>
            <button class="nav nav-left" aria-label="anterior">‹</button>
            <button class="nav nav-right" aria-label="próximo">›</button>
          </div>

          <div class="event-body card-pad">
            <div class="event-title-emoji">🎉 Festa dos Alunos 2025 🎉</div>
            <h3 class="event-title">Festa dos Alunos 2025</h3>
            <p class="event-desc">Venha comemorar a melhor Festa dos Alunos de todos os tempos!</p>

            <div class="event-infos">
              <div class="info"><span class="info-ico">📅</span>18/05 às 19:00</div>
              <div class="info"><span class="info-ico">📍</span>Área Esportiva</div>
            </div>
          </div>
        </section>
      </div>
    `;
  }
}

customElements.define("aulas-component", AulasComponent);
