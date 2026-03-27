// ==========================================
// SafeCorp Plataforma SaaS - Lógica Core
// ==========================================

const titles = {
  dashboard: 'Visão Geral',
  mundo: 'Cursos e Trilhas',
  'missao-epi': 'Simulação: EPI (NR-06)',
  recompensa: 'Validação de Módulo',
  perfil: 'Meu Perfil',
  ranking: 'Leaderboard',
  relatorios: 'Relatórios de Desempenho',
  admin: 'Painel Corporativo',
  ajuda: 'Central de Ajuda',
  notificacoes: 'Notificações',
  configuracoes: 'Configurações da Plataforma',
};

const navMap = {
  dashboard: 'Dashboard',
  mundo: 'Treinamentos',
  'missao-epi': 'Treinamentos',
  recompensa: 'Treinamentos',
  perfil: 'Meu Perfil',
  ranking: 'Ranking',
  relatorios: 'Relatórios',
  admin: 'Administrador',
  configuracoes: 'Configurações',
};

// --- Navegação e UI ---

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('collapsed');
}

function showScreen(id) {
  // Oculta todas
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  
  // Mostra a selecionada
  const target = document.getElementById('screen-' + id);
  if (target) target.classList.add('active');

  // Título do Topbar
  const titleEl = document.getElementById('topbar-title');
  if (titleEl) titleEl.textContent = titles[id] || id;

  // Atualiza active state no sidebar
  const activeNavLabel = navMap[id];
  document.querySelectorAll('.sidebar .nav-item').forEach(n => {
    n.classList.remove('active');
    const label = n.querySelector('.nav-label');
    if (label && label.textContent.trim() === activeNavLabel) {
      n.classList.add('active');
    }
  });
}

// ==========================================
// SISTEMA DE RECOMPENSAS / BADGES (Sem Emojis)
// ==========================================

// Variáveis com os SVGs dinâmicos para a tela de recompensa
const svgBadges = {
  nr01: `<svg class="badge-svg lg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#3B82F6" />
              <stop offset="100%" stop-color="#1D4ED8" />
            </linearGradient>
          </defs>
          <path d="M60 5 L70 15 L85 15 L90 28 L103 33 L100 47 L110 58 L100 69 L103 83 L90 88 L85 101 L70 101 L60 111 L50 101 L35 101 L30 88 L17 83 L20 69 L10 58 L20 47 L17 33 L30 28 L35 15 L50 15 Z" fill="url(#grad-blue)" stroke="#1E3A8A" stroke-width="2"/>
          <circle cx="60" cy="58" r="38" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
          <path d="M60 30 L40 38 L40 60 C40 75 50 88 60 92 C70 88 80 75 80 60 L80 38 Z" fill="white"/>
          <path d="M50 62 L57 69 L72 52" fill="none" stroke="#1D4ED8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
        
  nr06: `<svg class="badge-svg lg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F97316" />
              <stop offset="100%" stop-color="#B45309" />
            </linearGradient>
          </defs>
          <path d="M60 5 L70 15 L85 15 L90 28 L103 33 L100 47 L110 58 L100 69 L103 83 L90 88 L85 101 L70 101 L60 111 L50 101 L35 101 L30 88 L17 83 L20 69 L10 58 L20 47 L17 33 L30 28 L35 15 L50 15 Z" fill="url(#grad-orange)" stroke="#92400E" stroke-width="2"/>
          <circle cx="60" cy="58" r="38" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
          <path d="M40 55 C40 35 80 35 80 55 L85 55 L85 62 L35 62 L35 55 Z" fill="white"/>
          <path d="M40 68 C40 80 55 80 55 68 M65 68 C65 80 80 80 80 68 M55 68 L65 68" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>
        </svg>`,
        
  nr23: `<svg class="badge-svg lg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#EF4444" />
              <stop offset="100%" stop-color="#991B1B" />
            </linearGradient>
          </defs>
          <path d="M60 5 L70 15 L85 15 L90 28 L103 33 L100 47 L110 58 L100 69 L103 83 L90 88 L85 101 L70 101 L60 111 L50 101 L35 101 L30 88 L17 83 L20 69 L10 58 L20 47 L17 33 L30 28 L35 15 L50 15 Z" fill="url(#grad-red)" stroke="#7F1D1D" stroke-width="2"/>
          <circle cx="60" cy="58" r="38" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
          <path d="M45 85 C30 85 30 65 30 65 C35 70 40 70 45 60 C45 60 40 45 50 35 C50 50 60 55 55 70 C55 70 60 65 65 65 C65 80 55 85 45 85 Z" fill="white"/>
          <rect x="70" y="45" width="16" height="40" rx="4" fill="white"/>
          <path d="M74 35 L82 35 L82 42 L74 42 Z M78 35 L78 30 L65 30 L65 40" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>
        </svg>`
};

const regrasRecompensas = {
  1: {
    nome: "NR-01 Integração",
    xp: 350,
    badge: "Cultura de Segurança",
    badgeSvg: svgBadges.nr01
  },
  2: {
    nome: "NR-06 EPIs",
    xp: 400,
    badge: "Especialista em EPIs",
    badgeSvg: svgBadges.nr06
  },
  3: {
    nome: "NR-23 Incêndios",
    xp: 450,
    badge: "Prevenção Ativa",
    badgeSvg: svgBadges.nr23
  }
};

function concluirModulo(numeroMundo) {
  const modulo = regrasRecompensas[numeroMundo];
  if (modulo) {
    document.getElementById('recompensa-modulo').textContent = modulo.nome;
    document.getElementById('recompensa-badge').textContent = modulo.badge;
    document.getElementById('recompensa-xp').textContent = `+${modulo.xp} XP`;
    
    // Injeta o novo SVG dinamicamente no container da tela de recompensa
    const badgeContainer = document.getElementById('recompensa-badge-icon');
    if (badgeContainer) badgeContainer.innerHTML = modulo.badgeSvg;
    
    showScreen('recompensa');
  }
}

// ==========================================
// MINIGAME EPI (DRAG & DROP COM SVGS)
// ==========================================

let dropzonesCorretasCount = 0;
const totalEpiObrigatorio = 3;

function initEpiMinigame() {
  const draggables = document.querySelectorAll('.draggable-item');
  const dropZones = document.querySelectorAll('.drop-zone');
  
  dropzonesCorretasCount = 0;
  document.getElementById('finalizar-epi-btn').style.display = 'none';
  
  // Resetar Dropzones
  dropZones.forEach(zone => {
    zone.classList.remove('filled', 'over');
    zone.innerHTML = zone.getAttribute('data-accept').charAt(0).toUpperCase() + zone.getAttribute('data-accept').slice(1);
  });

  // Resetar Inventário
  draggables.forEach(item => {
    item.setAttribute('draggable', 'true');
    item.style.opacity = '1';
    item.style.pointerEvents = 'auto';
    
    // Listeners Drag
    item.ondragstart = () => item.classList.add('dragging');
    item.ondragend = () => item.classList.remove('dragging');
  });

  // Listeners Drop
  dropZones.forEach(zone => {
    zone.ondragover = e => { e.preventDefault(); zone.classList.add('over'); };
    zone.ondragleave = () => zone.classList.remove('over');
    
    zone.ondrop = e => {
      e.preventDefault();
      zone.classList.remove('over');
      
      const draggable = document.querySelector('.dragging');
      if (!draggable || zone.classList.contains('filled')) return;

      const itemType = draggable.getAttribute('data-epi');
      const acceptType = zone.getAttribute('data-accept');

      if (itemType === acceptType) {
        zone.classList.add('filled');
        
        // Extrai o ícone SVG do item arrastado para colocar na zona (Sem Emojis!)
        const iconSvg = draggable.querySelector('svg').outerHTML;
        zone.innerHTML = `<div style="color:var(--brand-primary); width:28px; height:28px;">${iconSvg}</div>`;
        
        draggable.setAttribute('draggable', 'false');
        draggable.style.opacity = '0.3';
        draggable.style.pointerEvents = 'none';
        
        dropzonesCorretasCount++;
        if (dropzonesCorretasCount === totalEpiObrigatorio) {
          document.getElementById('finalizar-epi-btn').style.display = 'block';
        }
      }
    };
  });
}

function processarFimMissaoEpi() {
  // Finaliza o Mundo 2 (EPIs) e chama a tela de recompensa injetando a nova badge laranja
  concluirModulo(2);
}

// Inicializa a primeira tela
window.onload = () => showScreen('dashboard');