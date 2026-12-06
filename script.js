const body = document.body;
const header = document.getElementById('site-header');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollProgress = document.getElementById('scroll-progress');
const yearEl = document.getElementById('year');
const timelineEl = document.getElementById('timeline');
const projectGrid = document.getElementById('project-grid');
const filterBtns = document.querySelectorAll('.filtro-btn');
const filterCount = document.getElementById('filtro-count');
const emptyState = document.getElementById('empty-state');
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function setTheme(theme) {
  const isDark = theme === 'dark';
  body.classList.toggle('dark-mode', isDark);
  if (themeIcon) {
    themeIcon.classList.toggle('fa-sun', isDark);
    themeIcon.classList.toggle('fa-moon', !isDark);
  }
  localStorage.setItem('theme', theme);
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  setTheme(saved === 'dark' ? 'dark' : 'light');
}

initTheme();

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = body.classList.contains('dark-mode');
    setTheme(isDark ? 'light' : 'dark');
  });
}

if (yearEl) yearEl.textContent = new Date().getFullYear();

function setMenuOpen(isOpen) {
  if (!hamburger || !navMenu) return;
  navMenu.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.innerHTML = isOpen ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  body.classList.toggle('menu-open', isOpen);
}

if (hamburger && navMenu) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(!navMenu.classList.contains('active'));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenuOpen(false);
  });
}

const heroEl = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  const y = window.scrollY || document.documentElement.scrollTop;
  if (header) {
    const threshold = heroEl ? heroEl.offsetHeight - 96 : 80;
    header.classList.toggle('scrolled', y > Math.max(threshold, 80));
  }
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const p = docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0;
    scrollProgress.style.width = p + '%';
  }
}, { passive: true });

const formacoes = [
  { periodo: '2024 — 2026', instituicao: 'Anhanguera', titulacao: 'Análise e Desenvolvimento de Sistemas', tipo: 'curso' },
  { periodo: '2026', instituicao: 'DIO', titulacao: 'Bootcamp Full Stack: C#, Vue, Git/GitHub e Docker', tipo: 'bootcamp' },
  { periodo: '2024 — 2025', instituicao: 'Udemy', titulacao: 'Lógica de Programação', tipo: 'curso' },
  { periodo: '2021 — 2022', instituicao: 'Senac', titulacao: 'Pacote Office — Intermediário', tipo: 'curso' },
  { periodo: '2024 — 2025', instituicao: 'Curso em Vídeo', titulacao: 'MySQL', tipo: 'certificado' },
  { periodo: '2025 — 2025', instituicao: 'Curso em Vídeo', titulacao: 'HTML5 e CSS3', tipo: 'certificado' },
  { periodo: '2025 — 2026', instituicao: 'Curso em Vídeo', titulacao: 'JavaScript', tipo: 'certificado' },
  { periodo: '2026 — Concluído', instituicao: 'Udemy', titulacao: 'Python', tipo: 'curso' },
  { periodo: '2026 — Atualmente', instituicao: 'Udemy', titulacao: 'Power BI', tipo: 'curso' }
];

if (timelineEl) {
  timelineEl.innerHTML = formacoes.map((f) => `
    <li class="timeline-item" data-reveal>
      <span class="timeline-dot"></span>
      <div class="timeline-card">
        <p class="periodo">${f.periodo}</p>
        <h3 class="instituicao">${f.instituicao}</h3>
        <p class="titulacao">${f.titulacao}</p>
      </div>
    </li>
  `).join('');
}

const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
const formationRevealEls = revealEls.filter((el) => el.closest('#formacao'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el) => {
  if (!formationRevealEls.includes(el)) revealObserver.observe(el);
});

const formationObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('reveal-visible', entry.isIntersecting);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

formationRevealEls.forEach((el) => formationObserver.observe(el));

revealEls.forEach((el) => {
  const siblings = Array.from(
    el.parentElement.querySelectorAll(':scope > [data-reveal]')
  );
  const index = Math.max(0, siblings.indexOf(el));
  el.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 70}ms`);
});

const rotatingWord = document.querySelector('.rotating-word');
if (rotatingWord) {
  const words = (rotatingWord.dataset.words || rotatingWord.textContent)
    .split(',')
    .map((w) => w.trim())
    .filter(Boolean);
  let wordIndex = 0;

  const renderWord = (word) => {
    rotatingWord.innerHTML = '';
    [...word].forEach((char, i) => {
      const outer = document.createElement('span');
      outer.className = 'rw-letter';
      const inner = document.createElement('span');
      inner.textContent = char === ' ' ? '\u00a0' : char;
      inner.style.transitionDelay = `${i * 35}ms`;
      outer.appendChild(inner);
      rotatingWord.appendChild(outer);
    });
    requestAnimationFrame(() => {
      rotatingWord
        .querySelectorAll('.rw-letter > span')
        .forEach((s) => s.classList.add('in'));
    });
  };

  const animateOut = () => {
    rotatingWord.querySelectorAll('.rw-letter > span').forEach((s) => {
      s.classList.remove('in');
      s.classList.add('out');
    });
  };

  if (words.length) renderWord(words[0]);

  if (words.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      animateOut();
      setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        renderWord(words[wordIndex]);
      }, 430);
    }, 2800);
  }
}

function animateBars() {
  document.querySelectorAll('.progresso').forEach((bar) => {
    const w = bar.dataset.width;
    if (w && !bar.dataset.animated) {
      bar.style.width = w + '%';
      bar.dataset.animated = 'true';
    }
  });
}

const skillsSection = document.getElementById('skills');
if (skillsSection) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateBars();
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  io.observe(skillsSection);
}

function getCards() {
  return Array.from(document.querySelectorAll('.project-card'));
}

function applyFilter(filter) {
  const cards = getCards();
  let visible = 0;
  cards.forEach((card) => {
    const cat = card.dataset.category;
    const show = filter === 'all' || cat === filter;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  if (filterCount) filterCount.textContent = `${visible} projeto${visible === 1 ? '' : 's'}`;
  if (emptyState) emptyState.hidden = visible !== 0;
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => { b.classList.remove('ativo'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('ativo');
    btn.setAttribute('aria-pressed', 'true');
    applyFilter(btn.dataset.filter);
    projectMotion.remeasure();
  });
});

applyFilter('all');

const projectMotion = (() => {
  const cards = getCards();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Posições medidas em coordenadas do documento. Cacheadas para não ler o
  // layout a cada quadro (getBoundingClientRect devolveria o retângulo já
  // transformado, o que realimentaria a animação).
  let metrics = [];
  let ticking = false;

  function measure() {
    const y = window.scrollY || document.documentElement.scrollTop;
    metrics = cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return { card, top: rect.top + y, height: rect.height };
    });
  }

  function reset() {
    cards.forEach((card) => {
      card.style.removeProperty('--enter');
      card.style.removeProperty('--pa');
    });
  }

  function clamp(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function update() {
    ticking = false;
    const vh = window.innerHeight || 1;
    const y = window.scrollY || document.documentElement.scrollTop;

    for (let i = 0; i < metrics.length; i++) {
      const card = metrics[i].card;
      if (card.classList.contains('hidden')) continue;

      const top = metrics[i].top - y;
      const enter = clamp((vh * 0.92 - top) / (vh * 0.34));
      const pa = clamp(Math.abs((top + metrics[i].height / 2 - vh / 2) / vh) / 0.62);

      card.style.setProperty('--enter', enter.toFixed(3));
      card.style.setProperty('--pa', pa.toFixed(3));
    }
  }

  function schedule() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => { measure(); schedule(); });
  window.addEventListener('load', () => { measure(); schedule(); });

  if (reduceMotion.matches) {
    reset();
  } else {
    reduceMotion.addEventListener('change', (e) => {
      if (e.matches) reset(); else { measure(); schedule(); }
    });
    measure();
    schedule();
  }

  return { remeasure: () => { measure(); schedule(); } };
})();

const projectData = {
  crm: {
    title: 'Sistema CRM — Gestão de Clientes e Serviços',
    meta: 'Full Stack • JavaScript • JWT • Chart.js',
    body: `
      <div class="modal-gallery">
        <img src="imagem/CRM-grande.png" alt="Tela inicial do Sistema CRM" loading="lazy">
        <img src="imagem/CRM-Dashboard.png" alt="Dashboard analítico do CRM" loading="lazy">
        <img src="imagem/CRM-Funcionarios.png" alt="Gestão de clientes e serviços no CRM" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Sistema web completo para gerenciamento de clientes, serviços e controle financeiro. Desenvolvido com foco em produtividade, organização e análise de dados em tempo real. O projeto demonstra competências completas em desenvolvimento full stack e construção de sistemas reais</p>
        <ul>
          <li><strong>Autenticação Segura com JWT:</strong> Implementação de login com geração de token e controle de acesso às rotas protegidas.</li>
          <li><strong>Dashboard Analítico:</strong> Gráficos interativos (Chart.js) com dados em tempo real para análise de serviços e faturamento.</li>
          <li><strong>Gerenciamento de Clientes:</strong> Cadastro, listagem, busca e visualização detalhada com histórico completo.</li>
          <li><strong>Controle Financeiro:</strong> Registro de pagamentos, cálculo automático de valores recebidos e pendentes.</li>
          <li><strong>Segurança com PIN:</strong> Proteção adicional para acesso a dados sensíveis dentro do sistema.</li>
          <li><strong>UX Moderna:</strong> Interface com modo escuro, navegação fluida e organização intuitiva.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/Sistema-CRM-Gestao-de-Clientes-e-Servicos" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://crm-cdastro-funcionarios.onrender.com/" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  playwright: {
    title: 'DataSync Bot — Playwright & Excel (XLSX)',
    meta: 'Back-end • Python • Playwright • Openpyxl',
    body: `
      <div class="modal-gallery">
        <img src="imagem/projeto-automação-playwright.png" alt="Interface/resultado da automação com Playwright" loading="lazy">
        <video src="imagem/Automação-Playwright.mp4" controls playsinline></video>
      </div>
      <div class="modal-content">
        <p>Automação RPA de alta performance para extração de dados e processamento offline com planilhas Excel.</p>
        <ul>
          <li><strong>⚙️ Web Scraping Avançado:</strong> Navegação com Playwright para extração de dados dinâmicos, lidando com autenticação e seletores complexos.</li>
          <li><strong>📂 Manipulação de Planilhas:</strong> Integração com arquivos .xlsx usando Openpyxl, permitindo leitura e escrita de dados de forma local e veloz.</li>
          <li><strong>🔐 Segurança e Variáveis:</strong> Gerenciamento de credenciais sensíveis através de Dotenv (.env), garantindo que logins nunca fiquem expostos no código.</li>
          <li><strong>🧠 Lógica de Fluxo Crítico:</strong> Sistema de tratamento de erros com try/except, formatação de dados e verificação de duplicidade na planilha para garantir integridade.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/automacao-playwright" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
        </div>
      </div>
    `
  },
  'cadastro-cloud': {
    title: 'Cadastro Cloud — Firebase & ViaCEP API',
    meta: 'Full Stack • Firebase • ViaCEP • Bootstrap',
    body: `
      <div class="modal-gallery">
        <img src="imagem/projet-formulario-atualizado.png" alt="Formulário de cadastro na nuvem" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Sistema inteligente de gerenciamento de usuários com persistência de dados em nuvem e preenchimento automático de endereços via API externa.</p>
        <ul>
          <li><strong>☁️ Persistência na Nuvem:</strong> Integração total com o Firebase Firestore, garantindo que os dados sejam armazenados de forma segura e acessíveis de qualquer dispositivo em tempo real.</li>
          <li><strong>⚡ Atualização Live:</strong> Utilização do método onSnapshot para monitorar o banco de dados, permitindo que a interface reflita mudanças instantaneamente sem Refresh.</li>
          <li><strong>📍 Automação de Endereço:</strong> Consumo da API ViaCEP com JavaScript assíncrono (Async/Await) para otimizar a experiência do usuário, preenchendo campos de Rua e Cidade automaticamente.</li>
          <li><strong>🛡️ Lógica de Negócio:</strong> Implementação de validações de campos obrigatórios, tratamento de erros para CEPs inexistentes e confirmação de exclusão de registros.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/Cadastro-na-Nuvem-com-Firebase-e-ViaCEP" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://larissa-ladeira.github.io/Cadastro-na-Nuvem-com-Firebase-e-ViaCEP/" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  minecraft: {
    title: 'Landing Page — Um Filme Minecraft',
    meta: 'Front-end • HTML5 • CSS3 • Responsivo',
    body: `
      <div class="modal-gallery">
        <img src="imagem/projeto minecraft.png" alt="Landing page temática do filme Minecraft" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Este projeto é uma landing page temática desenvolvida para apresentar informações sobre o lançamento do live-action de Minecraft. O objetivo foi criar uma interface visualmente imersiva, utilizando as cores e a estética do jogo, enquanto aplicava conceitos fundamentais de desenvolvimento web front-end, como semântica HTML5, estilização avançada com CSS3 e responsividade. O projeto foi construído focando em uma estrutura limpa e na experiência do usuário (UX), destacando-se pelos seguintes pontos:</p>
        <ul>
          <li><strong>HTML5 Semântico:</strong> Utilização de tags como &lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, &lt;article&gt; e &lt;footer&gt; para garantir uma melhor indexação (SEO) e acessibilidade.</li>
          <li><strong>Design Visual Temático:</strong> Aplicação de uma paleta de cores baseada em tons de verde esmeralda e marrom, com gradientes lineares (linear-gradient) no cabeçalho e tipografia personalizada via Google Fonts (famílias Sriracha e Nunito Sans).</li>
          <li><strong>Responsividade:</strong> Implementação de Media Queries para adaptar o menu de navegação e as imagens em telas menores, garantindo que o conteúdo seja legível em dispositivos móveis.</li>
          <li><strong>Layout Moderno:</strong> Uso de Flexbox para centralizar elementos e organizar o sistema de navegação de forma equilibrada.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/Site-Minecraft" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://larissa-ladeira.github.io/Site-Minecraft/" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  encurtador: {
    title: 'Encurtador de Links — TinyURL API',
    meta: 'Front-end • JavaScript • Fetch • TinyURL',
    body: `
      <div class="modal-gallery">
        <img src="imagem/encurtar-link.png" alt="Aplicação para encurtar links" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Aplicação web desenvolvida para gerar URLs curtas em tempo real por meio da integração com uma API externa. O projeto utiliza JavaScript para validação de dados, requisições assíncronas e manipulação do DOM, aliado a um layout moderno com efeitos visuais e design responsivo construído com HTML5 e CSS3. O projeto foi desenvolvido com foco em usabilidade, estética moderna e integração com serviços externos, destacando os seguintes pontos</p>
        <ul>
          <li><strong>Consumo de API Externa:</strong> Integração com o serviço TinyURL por meio de requisições HTTP utilizando fetch(), permitindo encurtar links dinamicamente.</li>
          <li><strong>Validação de Dados:</strong> Verificação da existência da URL antes do envio, além de tratamento de erros para falhas de conexão ou respostas inválidas da API.</li>
          <li><strong>Manipulação do DOM:</strong> Atualização do campo de entrada com a URL encurtada e seleção automática do texto para facilitar a cópia.</li>
          <li><strong>Design Moderno:</strong> Interface inspirada em estilos futuristas com glassmorphism, bordas iluminadas, gradientes radiais e sombras suaves, utilizando variáveis CSS para padronização das cores.</li>
          <li><strong>Responsividade:</strong> Uso de Flexbox e Media Queries para adaptar o layout a diferentes tamanhos de tela, garantindo boa experiência em dispositivos móveis.</li>
          <li><strong>Boas Práticas:</strong> Organização do código, separação entre estrutura (HTML), estilos (CSS) e lógica (JavaScript), além de foco em acessibilidade visual e clareza na interação.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/Encurtador-de-Links-com-API" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://larissa-ladeira.github.io/Encurtador-de-Links-com-API/" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  conversor: {
    title: 'TopConvert Pro — Conversor de Arquivos',
    meta: 'Full Stack • Python • JavaScript • PDF.js',
    body: `
      <div class="modal-gallery">
        <img src="imagem/conversor-de-arquivos-atualizado.png" alt="Plataforma de conversão de arquivos" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Plataforma robusta de conversão que combina o poder do processamento local com um backend especializado em Python. Desenvolvida para lidar desde simples imagens até documentos complexos que exigem alta precisão de layout. Destaques da Arquitetura</p>
        <ul>
          <li><strong>Backend em Python (API):</strong> Implementação de um servidor para processamento pesado, utilizando bibliotecas especializadas para realizar a conversão de PDF para DOCX/XLSX. O backend garante que estruturas de tabelas e parágrafos sejam preservadas com precisão profissional.</li>
          <li><strong>Integração Híbrida:</strong> Uso de Fetch API e FormData para comunicação assíncrona entre o front-end e o servidor Python, permitindo que o usuário continue interagindo com a página enquanto o documento é processado.</li>
          <li><strong>Conversão Client-Side:</strong> Mantém a agilidade para conversões de imagens e PDF para EPUB diretamente no navegador via jsPDF e PDF.js, otimizando o uso de recursos e garantindo privacidade.</li>
          <li><strong>Processamento de Dados:</strong> Manipulação avançada de Blobs e ArrayBuffers para gerenciar o tráfego de arquivos binários entre o cliente e o servidor de forma eficiente.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/Conversor-de-arquivos" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://larissa-ladeira.github.io/Conversor-de-arquivos/" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  hamburgueria: {
    title: 'Hamburgueria Z — Pedidos Mobile',
    meta: 'Aplicativo • Java • Android SDK • XML',
    body: `
      <div class="modal-gallery">
        <img src="imagem/HamburgueriaZ.png" alt="Tela do aplicativo Hamburgueria Z" loading="lazy">
        <img src="imagem/HamburgueriaZ-gmail.png" alt="Resumo de pedido enviado por e-mail" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Aplicativo Android nativo para gestão e personalização de pedidos de lanches. Desenvolvido para oferecer uma experiência intuitiva de escolha, com cálculos de preços em tempo real e integração com serviços de comunicação do dispositivo. O projeto demonstra competências sólidas em desenvolvimento Android nativo e lógica de programação Java</p>
        <ul>
          <li><strong>Interface Material Design:</strong> Uso de MaterialCardView para seleção visual de produtos, TextInputLayout para entradas de texto modernas e botões interativos com feedback visual.</li>
          <li><strong>Cálculo Dinâmico em Tempo Real:</strong> Lógica em Java que processa automaticamente o valor total do pedido conforme o usuário seleciona adicionais (Bacon, Queijo, Onion Rings) e ajusta quantidades.</li>
          <li><strong>Integração com Android Intents:</strong> Sistema de fechamento de pedido que gera um resumo detalhado e utiliza o protocolo ACTION_SENDTO para exportar os dados via e-mail diretamente do smartphone.</li>
          <li><strong>Componentes de UI Complexos:</strong> Implementação de ScrollView para garantir acessibilidade em telas menores e HorizontalScrollView para navegação fluida entre os destaques do cardápio.</li>
          <li><strong>Boas Práticas de Desenvolvimento:</strong> Organização de código em métodos reutilizáveis, gerenciamento de estados de componentes e uso de recursos externos (strings.xml e colors.xml) para fácil manutenção.</li>
          <li><strong>Ferramentas:</strong> Desenvolvido no Android Studio utilizando Java e XML, testado em dispositivos físicos e emuladores para garantir performance e responsividade nativa.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/HamburgueriaZ" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://github.com/Larissa-ladeira/HamburgueriaZ/releases/download/v1.0.0/HAMBURGUERIA.Z.apk" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-download"></i> Baixar APK</a>
        </div>
      </div>
    `
  },
  cursophp: {
    title: 'Painel de Estudos — PHP Estruturado',
    meta: 'Back-end • PHP 8+ • HTML5 • CSS3',
    body: `
      <div class="modal-gallery">
        <img src="imagem/CursoPHP.png" alt="Painel de estudos em PHP estruturado" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Plataforma de estudos prática com deploy em servidor real, explorando lógica de programação estruturada em PHP, controle de fluxo e integração com front-end moderno. O projeto demonstra competências sólidas em desenvolvimento Back-End estruturado e organização de projetos web</p>
        <ul>
          <li><strong>Deploy Dinâmico Online:</strong> Hospedagem configurada com sucesso em servidor de produção PHP, permitindo o processamento real de scripts lógicos e acesso público global.</li>
          <li><strong>Estruturas de Controle e Lógica:</strong> Implementação prática de fluxos condicionais complexos (If/Else aninhados) e estruturas de seleção (Switch/Case com controle de break) para tomadas de decisão no código.</li>
          <li><strong>Modularização e Arquitetura de Pastas:</strong> Organização modular do projeto dividida em diretórios independentes para cada módulo de exercício, facilitando a escalabilidade, manutenção e legibilidade do código-fonte.</li>
          <li><strong>Integração Front-End Moderno:</strong> Interface construída com técnicas avançadas de CSS, incluindo layout responsivo baseado em CSS Grid/Flexbox, efeitos de transparência estilo Glassmorphism e estilização de badges indicativas.</li>
          <li><strong>Boas Práticas de Configuração:</strong> Gerenciamento de ambiente web com versionamento Git bem estruturado, ignorando arquivos desnecessários através do .gitignore e preparando a base para futures integrações com bancos de dados.</li>
          <li><strong>Ferramentas:</strong> Desenvolvido utilizando VS Code, testado em ambiente local e homologado diretamente em servidor de hospedagem com suporte nativo a PHP 8+.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/CursoPHP" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://cursophplarissa.lovestoblog.com/index.php" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  tarefas: {
    title: 'Lista de Tarefas Gamificada',
    meta: 'Full Stack • PHP • MySQL • Docker',
    body: `
      <div class="modal-gallery">
        <img src="imagem/lista-tarefas.png" alt="Sistema de lista de tarefas gamificada para crianças" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Sistema infantil com gamificação: moedas, níveis, loja de prêmios, roleta, painel administrativo, temas por criança e Google OAuth.</p>
        <ul>
          <li><strong>Gamificação:</strong> Moedas por tarefas, níveis e metas de economia.</li>
          <li><strong>Painel admin:</strong> Gestão de tarefas, bônus/multas e extrato financeiro.</li>
          <li><strong>Segurança:</strong> Sessões PHP, CSRF, tokens "Lembrar-me" e OAuth Google.</li>
          <li><strong>Dockerizado:</strong> Pronto para execução em ambiente containerizado.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/Lista-Tarefas" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="http://lrtarefas.gamer.gd" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
        </div>
      </div>
    `
  },
  pyfinancas: {
    title: 'PyFinanças — Controle Financeiro Pessoal',
    meta: 'Aplicativo • React • TypeScript • Supabase',
    body: `
      <div class="modal-gallery">
        <img src="imagem/pyfinancas.png" alt="Tela inicial do PyFinanças" loading="lazy">
        <img src="imagem/PyFinancas_Dashboard.png" alt="Dashboard financeiro do PyFinanças" loading="lazy">
      </div>
      <div class="modal-content">
        <p>Plataforma completa com receitas/despesas, dívidas (Bola de Neve/Avalanche), investimentos, orçamentos, FCM e versão Android via Capacitor.</p>
        <ul>
          <li><strong>Dashboard analítico:</strong> Gráficos com Recharts e visão patrimonial.</li>
          <li><strong>Liberdade financeira:</strong> Simulador de quitação com estratégias otimizadas.</li>
          <li><strong>Notificações:</strong> Lembretes push com Supabase Edge Functions + FCM.</li>
          <li><strong>Multi-plataforma:</strong> Web PWA + APK Android nativo.</li>
        </ul>
        <div class="modal-links">
          <a href="https://github.com/Larissa-ladeira/PyFinancas" target="_blank" rel="noopener" class="btn btn-primary"><i class="fa-brands fa-github"></i> Ver código</a>
          <a href="https://pyfinancas-1.onrender.com/" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver projeto online</a>
          <a href="https://github.com/Larissa-ladeira/PyFinancas/raw/main/release/PyFinancas.apk" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fa-solid fa-download"></i> Baixar APK</a>
        </div>
      </div>
    `
  }
};

function openModal(id) {
  const data = projectData[id];
  if (!data || !modal) return;
  modalTitle.textContent = data.title;
  modalMeta.textContent = data.meta;
  modalBody.innerHTML = data.body;
  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
  body.classList.add('modal-open');
}

function closeModal() {
  if (!modal) return;
  if (modal.open) modal.close();
  body.classList.remove('modal-open');
}

document.querySelectorAll('[data-open]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const id = btn.dataset.open;
    openModal(id);
  });
});

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    const rect = modal.querySelector('.modal-inner');
    if (rect && !rect.contains(e.target)) closeModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.open) closeModal();
});

const toTop = document.querySelector('.to-top');
if (toTop) {
  toTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const cards = document.querySelectorAll('.project-card');
cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
