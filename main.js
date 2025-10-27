// Conteúdo igual ao simulador.js aprimorado, já pronto para site
const state = {
  main: {
    status: false,
    ping: "--",
    fps: "--",
    hs: "+0%",
    mira_gruda: false,
    so_capa: false,
    fps_no_talo: false,
  },
  config: {
    icone_flutuante: false,
    notificacoes: false,
    opacidade: 60
  },
  mira: {
    mira_gruda: true,
    mira_travada: false,
    anti_pinada: 0,
    aim_fov: false,
    puxada_auto: false,
    so_capa: true
  },
  otimizacao: {
    otimizar_ping: false,
    limpar_cache: false,
    fps_no_talo: true,
    modo_perf: false,
    anti_aquec: false,
    economia: false
  },
  ia: {
    modelo: "",
    estilo: ""
  },
  tab: "main"
};

function $(q) { return document.querySelector(q); }
function $all(q) { return Array.from(document.querySelectorAll(q)); }

function render() {
  $all('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === state.tab);
  });

  const main = $('#simulador-main');
  main.innerHTML = ({
    main: renderMainPanel,
    config: renderConfigPanel,
    mira: renderMiraPanel,
    otimizacao: renderOtimizacaoPanel,
    ia: renderIAPanel
  })[state.tab]();
}

function showProgressBar(name, callback) {
  const barContainer = $('#progress-bar-container');
  const bar = $('#progress-bar');
  barContainer.style.display = "flex";
  bar.style.width = "0%";
  showToast(`Ativando "${name}"...`);
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 25 + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      bar.style.width = "100%";
      setTimeout(() => {
        barContainer.style.display = "none";
        showToast(`"${name}" ativado com sucesso!`);
        if (callback) callback();
      }, 600);
    }
    bar.style.width = progress + "%";
  }, 270);
}

function showToast(msg) {
  const toastContainer = $('#toast-container');
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = msg;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function openNewTab() {
  window.open("https://www.google.com", '_blank');
}

function renderMainPanel() {
  const s = state.main;
  return `
    <div class="simulador-status-block">
      <div class="simulador-status-btn ${s.status ? "on" : "off"}" onclick="toggleMainStatus()">${s.status ? "ON" : "OFF"}</div>
      <div class="simulador-status-row">
        <div class="simulador-status-item">
          <span class="simulador-status-value" style="color:${s.status ? '#00e76c' : '#73809a'}">${s.status ? "45ms" : "--"}</span>
          Ping
        </div>
        <div class="simulador-status-item">
          <span class="simulador-status-value" style="color:${s.status ? '#00e76c' : '#73809a'}">${s.status ? "75" : "--"}</span>
          FPS Estável
        </div>
        <div class="simulador-status-item">
          <span class="simulador-status-value percent" style="color:${s.status ? '#00e76c' : '#73809a'}">${s.status ? "+20%" : "+0%"}</span>
          Taxa de HS
        </div>
      </div>
    </div>
    <div class="simulador-section-title">Funções Rápidas</div>
      ${renderSwitchRow("Mira Gruda", "mira_gruda", s.mira_gruda, "🎯")}
      ${renderSwitchRow("Só Capa / Anti-Peito", "so_capa", s.so_capa, "🌊")}
      ${renderSwitchRow("FPS no Talo", "fps_no_talo", s.fps_no_talo, "⚡")}
  `;
}
function toggleMainStatus() {
  state.main.status = !state.main.status;
  const name = "Painel Principal";
  showProgressBar(name, () => {
    if(state.main.status) {
      state.main.ping = "45ms";
      state.main.fps = "75";
      state.main.hs = "+20%";
    } else {
      state.main.ping = "--";
      state.main.fps = "--";
      state.main.hs = "+0%";
    }
    render();
    openNewTab();
  });
}

function renderSwitchRow(label, key, value, icon="") {
  return `
    <div class="simulador-switch-row">
      ${icon ? `<span class="simulador-switch-icon">${icon}</span>` : ""}
      <span>${label}</span>
      <div class="simulador-switch${value ? " on" : ""}" onclick="switchToggle('${key}')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
  `;
}
window.switchToggle = function(key) {
  let name = key.replace(/_/g, " ");
  if (state.tab === "main") { state.main[key] = !state.main[key]; name = keyLabelMap[key] || name; }
  else if (state.tab === "config") { state.config[key] = !state.config[key]; name = keyLabelMap[key] || name; }
  else if (state.tab === "mira") { state.mira[key] = !state.mira[key]; name = keyLabelMap[key] || name; }
  else if (state.tab === "otimizacao") { state.otimizacao[key] = !state.otimizacao[key]; name = keyLabelMap[key] || name; }
  showProgressBar(name, () => {
    render();
    openNewTab();
  });
};
const keyLabelMap = {
  mira_gruda: "Mira Gruda",
  so_capa: "Só Capa / Anti-Peito",
  fps_no_talo: "FPS no Talo",
  icone_flutuante: "Ícone Flutuante",
  notificacoes: "Notificações no Jogo",
  mira_travada: "Mira Travada",
  aim_fov: "Aim FOV",
  puxada_auto: "Puxada Automática",
  otimizar_ping: "Otimizar Ping",
  limpar_cache: "Limpar Cache",
  modo_perf: "Modo Performance",
  anti_aquec: "Anti-Aquecimento",
  economia: "Economia de Bateria"
};

function renderConfigPanel() {
  const c = state.config;
  return `
    <div class="simulador-red-label">Painel de Controle</div>
    ${renderSwitchRow("Ícone Flutuante", "icone_flutuante", c.icone_flutuante, "👻")}
    ${renderSwitchRow("Notificações no Jogo", "notificacoes", c.notificacoes, "🔔")}
    <div class="simulador-slider-row">
      <label for="opacidade">Opacidade do Painel</label>
      <input type="range" min="10" max="100" value="${c.opacidade}" id="opacidade" class="simulador-slider" oninput="sliderChange('opacidade',this.value)">
      <span class="simulador-slider-value">${c.opacidade}</span>
    </div>
  `;
}
window.sliderChange = function(key, val) {
  if (state.tab === "config") state.config[key] = Number(val);
  else if (state.tab === "mira" && key === "anti_pinada") state.mira.anti_pinada = Number(val);
  else if (state.tab === "ia") state.ia[key] = val;
  showProgressBar(keyLabelMap[key] || key, () => render());
};

function renderMiraPanel() {
  const m = state.mira;
  return `
    <div class="simulador-red-label">Funções de Mira</div>
    ${renderSwitchRow("Mira Gruda", "mira_gruda", m.mira_gruda, "🎯")}
    ${renderSwitchRow("Mira Travada", "mira_travada", m.mira_travada, "🎯")}
    <div class="simulador-slider-row">
      <span>Anti-Pinada</span>
      <input type="range" min="0" max="100" value="${m.anti_pinada}" class="simulador-slider" oninput="sliderChange('anti_pinada',this.value)">
      <span class="simulador-slider-value">${m.anti_pinada}</span>
    </div>
    ${renderSwitchRow("Aim FOV", "aim_fov", m.aim_fov, "🔲")}
    ${renderSwitchRow("Puxada Automática", "puxada_auto", m.puxada_auto, "👆")}
    ${renderSwitchRow("Só Capa / Anti-Peito", "so_capa", m.so_capa, "🌊")}
  `;
}

function renderOtimizacaoPanel() {
  const o = state.otimizacao;
  return `
    <div class="simulador-red-label">Otimização de Jogo</div>
    <div class="simulador-switch-row" style="gap:20px;">
      <div style="flex:1">
        <div style="font-weight:600">Otimizar Ping</div>
        <div style="font-size:13px;color:#b1b5c4">Reduzir lag.</div>
      </div>
      <div class="simulador-switch${o.otimizar_ping ? " on" : ""}" onclick="switchToggle('otimizar_ping')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
    <div class="simulador-switch-row" style="gap:20px;">
      <div style="flex:1">
        <div style="font-weight:600">Limpar Cache</div>
        <div style="font-size:13px;color:#b1b5c4">Libertar memória.</div>
      </div>
      <div class="simulador-switch${o.limpar_cache ? " on" : ""}" onclick="switchToggle('limpar_cache')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
    <div class="simulador-switch-row" style="gap:20px;">
      <div style="flex:1">
        <div style="font-weight:600">FPS no Talo</div>
        <div style="font-size:13px;color:#b1b5c4">Jogo mais liso.</div>
      </div>
      <div class="simulador-switch${o.fps_no_talo ? " on" : ""}" onclick="switchToggle('fps_no_talo')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
    <div class="simulador-switch-row" style="gap:20px;">
      <div style="flex:1">
        <div style="font-weight:600">Modo Performance</div>
        <div style="font-size:13px;color:#b1b5c4">Acelerar CPU.</div>
      </div>
      <div class="simulador-switch${o.modo_perf ? " on" : ""}" onclick="switchToggle('modo_perf')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
    <div class="simulador-switch-row" style="gap:20px;">
      <div style="flex:1">
        <div style="font-weight:600">Anti-Aquecimento</div>
        <div style="font-size:13px;color:#b1b5c4">Resfriar CPU.</div>
      </div>
      <div class="simulador-switch${o.anti_aquec ? " on" : ""}" onclick="switchToggle('anti_aquec')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
    <div class="simulador-switch-row" style="gap:20px;">
      <div style="flex:1">
        <div style="font-weight:600">Economia de Bateria</div>
        <div style="font-size:13px;color:#b1b5c4">Melhorar duração.</div>
      </div>
      <div class="simulador-switch${o.economia ? " on" : ""}" onclick="switchToggle('economia')">
        <div class="simulador-switch-knob"></div>
      </div>
    </div>
    <button class="simulador-big-btn" onclick="aplicarOtimizacao()">APLICAR OTIMIZAÇÕES</button>
  `;
}

window.aplicarOtimizacao = function() {
  showProgressBar("Aplicando Otimizações", () => {
    showToast("Otimizações aplicadas!");
    openNewTab();
  });
};

function renderIAPanel() {
  const ia = state.ia;
  return `
    <div class="simulador-red-label">IA Otimizadora</div>
    <div class="simulador-input-row">
      <label for="modelo">1. Modelo do seu celular:</label>
      <input type="text" class="simulador-input" id="modelo" placeholder="Ex: iPhone 8" value="${ia.modelo}" oninput="inputChange('modelo',this.value)">
    </div>
    <div class="simulador-input-row">
      <label for="estilo">2. Estilo de jogo?</label>
      <select class="simulador-select" id="estilo" onchange="inputChange('estilo',this.value)">
        <option value="">Selecione...</option>
        <option value="agressivo" ${ia.estilo=='agressivo' ? "selected" : ""}>Agressivo</option>
        <option value="estrategico" ${ia.estilo=='estrategico' ? "selected" : ""}>Estratégico</option>
        <option value="equilibrado" ${ia.estilo=='equilibrado' ? "selected" : ""}>Equilibrado</option>
      </select>
    </div>
    <button class="simulador-big-btn" onclick="gerarConfiguracaoIA()">✨ Gerar Configuração</button>
  `;
}
window.inputChange = function(key, val) {
  state.ia[key] = val;
  showToast("Alterado: " + keyLabelMap[key] || key);
  render();
};

window.gerarConfiguracaoIA = function() {
  showProgressBar("Gerando Configuração", () => {
    showToast("Configuração gerada com sucesso!");
    openNewTab();
  });
};

// Tab switching
$all('.tab-btn').forEach(btn => {
  btn.onclick = () => {
    state.tab = btn.dataset.tab;
    render();
  };
});

window.toggleMainStatus = toggleMainStatus;

// Inicializa
render();