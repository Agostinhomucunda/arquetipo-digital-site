import './styles.css';

const services = [
  { number: '01', title: 'Estratégia & consultoria', text: 'Clareza para decidir onde estar, como falar e o que fazer a seguir.', tags: ['Posicionamento', 'Planeamento', 'Consultoria'], tone: 'lilac' },
  { number: '02', title: 'Branding', text: 'Identidades com personalidade, direção e espaço para crescer.', tags: ['Identidade', 'Direção criativa', 'Brand voice'], tone: 'ink' },
  { number: '03', title: 'Social media', text: 'Presença consistente, pensada para a cultura e o ritmo de Angola.', tags: ['Conteúdo', 'Calendário', 'Community'], tone: 'lime' },
  { number: '04', title: 'Conteúdo & edição', text: 'Da ideia ao corte final: conteúdo que prende, explica e fica.', tags: ['Reels', 'Vídeo', 'Edição'], tone: 'rose' },
  { number: '05', title: 'Campanhas', text: 'Conceitos e ativações que aproximam marcas de pessoas reais.', tags: ['Influência', 'Ativações', 'Media'], tone: 'blue' },
  { number: '06', title: 'Agenciamento & carreiras', text: 'Estratégia para talentos transformarem presença em percurso.', tags: ['Gestão', 'Negociação', 'Prospecção'], tone: 'sand' },
];

const projects = [
  { title: 'Campanhas que aproximam', meta: 'Campanhas / Influência', text: 'Ligamos marcas a pessoas com voz, contexto e capacidade de criar conversa.', image: './assets/source/DgFbHC6R4_B.jpg', type: 'conteudo', accent: 'violet' },
  { title: 'Presença com personalidade', meta: 'Agenciamento / Talentos', text: 'Acompanhamos carreiras e criamos espaço para o talento ser reconhecido.', image: './assets/source/DdV01ZyP96A.jpg', type: 'talentos', accent: 'lime' },
  { title: 'Marketing sem tradução', meta: 'Estratégia / Social media', text: 'Pensamos comunicação para o lugar onde as marcas realmente vivem.', image: './assets/source/DfhJ8v1xG4W.jpg', type: 'estrategia', accent: 'rose' },
];

function icon(name) {
  const icons = {
    arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10 4l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6V4Z"/></svg>',
    plus: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v14M3 10h14"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4v10.2a4.8 4.8 0 1 1-4-4.73v3.05a1.8 1.8 0 1 0 1.8 1.68V4H14Zm0 0c.5 1.63 1.55 2.62 3.4 2.84v2.14C15.85 8.84 14.72 8.2 14 7.5V4Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.7A1.7 1.7 0 1 0 5.2 5.3a1.7 1.7 0 0 0 0 3.4ZM3.7 10.2h3v9.5h-3v-9.5ZM9 10.2h2.9v1.3h.04c.4-.76 1.38-1.57 2.85-1.57 3.05 0 3.62 2 3.62 4.6v5.16h-3v-4.58c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.78 1.2-1.78 2.44v4.66H9v-9.5Z"/></svg>',
  };
  return icons[name] || '';
}

function serviceMarkup(service) {
  return `<article class="service-card service-${service.tone}">
    <span class="service-number">${service.number}</span>
    <div class="service-main"><h3>${service.title}</h3><p>${service.text}</p></div>
    <div class="service-tags">${service.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
    <span class="service-plus">${icon('plus')}</span>
  </article>`;
}

function projectMarkup(project) {
  return `<article class="project-card project-${project.accent}" data-project-type="${project.type}">
    <div class="project-image"><img src="${project.image}" alt="Imagem editorial associada a ${project.title}" loading="lazy" /><span class="project-arrow">${icon('arrow')}</span></div>
    <div class="project-copy"><p class="eyebrow">${project.meta}</p><h3>${project.title}</h3><p>${project.text}</p><a href="#contacto" class="text-link">Ver possibilidade <span>${icon('arrow')}</span></a></div>
  </article>`;
}

function render() {
  document.querySelector('#root').innerHTML = `
    <div class="site-shell">
      <header class="site-header" id="topo">
        <a class="brand" href="#topo" aria-label="Arquétipo Digital — início">
          <span class="brand-mark">A<span>°</span></span><span class="brand-name">ARQUÉTIPO<br><em>DIGITAL</em></span>
        </a>
        <nav class="main-nav" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a><a href="#projetos">Projectos</a><a href="#sobre">Sobre nós</a><a href="#contacto">Contacto</a>
        </nav>
        <a class="header-cta" href="#contacto">Vamos construir <span>${icon('arrow')}</span></a>
        <button class="menu-button" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
      </header>

      <main>
        <section class="hero section-padding" aria-labelledby="hero-title">
          <div class="hero-copy">
            <p class="eyebrow hero-eyebrow"><span class="eyebrow-dot"></span> Agência de estratégia & influência · Luanda</p>
            <h1 id="hero-title">Da influência<br /><span>à referência.</span></h1>
            <p class="hero-lede">Estratégia, conteúdo e pessoas para marcas que querem ser lembradas — não apenas vistas.</p>
            <div class="hero-actions"><a class="button button-primary" href="#contacto">Começar uma conversa ${icon('arrow')}</a><a class="button button-ghost" href="#projetos"><span class="play-icon">${icon('play')}</span> Ver o nosso olhar</a></div>
            <div class="hero-proof"><span class="proof-line"></span><p>O digital é onde a atenção começa.<br /><strong>A relevância é onde o trabalho continua.</strong></p></div>
          </div>
          <div class="hero-visual">
            <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
            <div class="hero-image-wrap"><img src="/assets/source/DdV01ZyP96A.jpg" alt="Retrato editorial de talento associado à Arquétipo Digital" /></div>
            <div class="hero-stamp"><span>AD</span><small>IDEIAS COM<br />DIREÇÃO</small></div>
            <div class="hero-caption"><span>01 / 06</span><span>ARQUÉTIPO DIGITAL</span></div>
          </div>
        </section>

        <section class="manifesto-band section-padding" aria-label="Manifesto">
          <div class="manifesto-intro"><p class="eyebrow">O nosso ponto de partida</p><span class="big-index">01</span></div>
          <div class="manifesto-text"><p>Há marcas com presença. E há marcas que <em>ocupam espaço</em> na cabeça das pessoas.</p><p class="manifesto-note">Nós trabalhamos nessa passagem — entre aparecer e significar.</p></div>
          <div class="manifesto-aside"><span class="mini-star">✳</span><p>Uma agência feita em Angola, com olhos no mundo e os pés no contexto.</p></div>
        </section>

        <section class="services section-padding" id="servicos" aria-labelledby="services-title">
          <div class="section-heading"><div><p class="eyebrow">O que fazemos</p><h2 id="services-title">A ideia é só<br /><span>o começo.</span></h2></div><p class="section-intro">Unimos visão, execução e relações para transformar intenção em presença.</p></div>
          <div class="services-grid">${services.map(serviceMarkup).join('')}</div>
          <div class="section-footer"><p>Não encontraste o que procuras? Talvez seja precisamente por aí que devemos começar.</p><a class="text-link" href="#contacto">Falar connosco <span>${icon('arrow')}</span></a></div>
        </section>

        <section class="split-audience section-padding" aria-label="Para quem trabalhamos">
          <div class="audience-card audience-brand" id="marcas"><div class="audience-top"><span class="eyebrow">Para marcas</span><span class="audience-index">02A</span></div><div class="audience-content"><h2>Mais do que<br /><em>marketing.</em></h2><p>Construímos clareza, campanhas e conteúdo para empresas que querem fazer parte da conversa certa.</p><a class="circle-link" href="#contacto" aria-label="Falar sobre a sua marca">${icon('arrow')}</a></div><div class="audience-shape shape-grid"></div></div>
          <div class="audience-card audience-talent" id="talentos"><div class="audience-top"><span class="eyebrow">Para talentos</span><span class="audience-index">02B</span></div><div class="audience-content"><h2>A tua voz.<br /><em>O próximo nível.</em></h2><p>Agenciamento, carreira e oportunidades para criadores que querem transformar influência em percurso.</p><a class="circle-link" href="#contacto" aria-label="Quero saber mais sobre agenciamento">${icon('arrow')}</a></div><div class="audience-shape shape-spark">✳</div></div>
        </section>

        <section class="projects section-padding" id="projetos" aria-labelledby="projects-title">
          <div class="section-heading projects-heading"><div><p class="eyebrow">Projectos & possibilidades</p><h2 id="projects-title">O trabalho<br /><span>fala primeiro.</span></h2></div><div class="project-filters" role="group" aria-label="Filtrar projetos"><button class="filter-button is-active" data-filter="todos">Tudo</button><button class="filter-button" data-filter="estrategia">Estratégia</button><button class="filter-button" data-filter="conteudo">Conteúdo</button><button class="filter-button" data-filter="talentos">Talentos</button></div></div>
          <div class="projects-grid">${projects.map(projectMarkup).join('')}</div>
          <div class="projects-note"><span class="mini-star">✳</span><p>O portfólio está a crescer. O próximo projecto pode começar aqui.</p></div>
        </section>

        <section class="about section-padding" id="sobre" aria-labelledby="about-title">
          <div class="about-image"><img src="/assets/source/DgFbHC6R4_B.jpg" alt="Retrato editorial de comunicação e influência associado à Arquétipo Digital" loading="lazy" /><span class="image-note">Pessoas antes de plataformas.</span></div>
          <div class="about-copy"><p class="eyebrow">Sobre a Arquétipo</p><h2 id="about-title">Local é um ponto<br />de vista. <span>Não um limite.</span></h2><p>Nasceu em Luanda, com uma pergunta simples: e se influência, estratégia e execução trabalhassem do mesmo lado?</p><p>A Arquétipo Digital é uma agência para marcas e talentos que querem presença com intenção. Pensamos no contexto, cuidamos do detalhe e construímos relações que vão além da campanha.</p><div class="about-signature"><span class="signature-mark">A°</span><div><strong>Arquétipo Digital</strong><small>Estratégia com identidade.</small></div></div></div>
        </section>

        <section class="contact section-padding" id="contacto" aria-labelledby="contact-title">
          <div class="contact-copy"><p class="eyebrow">Vamos conversar</p><h2 id="contact-title">Tens uma ideia?<br /><span>Vamos dar-lhe forma.</span></h2><p>Conta-nos onde estás e o que queres construir. Respondemos com o próximo passo.</p><div class="contact-email"><span class="mini-label">Email comercial</span><a href="mailto:arquetipodigitalcontacto@gmail.com">arquetipodigitalcontacto<br />@gmail.com</a></div><div class="socials"><a href="https://www.instagram.com/arquetipodigital.ao/" target="_blank" rel="noreferrer" aria-label="Instagram">${icon('instagram')}</a><a href="https://www.tiktok.com/@jessiemadalena" target="_blank" rel="noreferrer" aria-label="TikTok">${icon('tiktok')}</a><a href="https://ao.linkedin.com/in/arqu%C3%A9tipo-digital-298137403" target="_blank" rel="noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a></div></div>
          <form class="contact-form" id="briefing-form"><div class="form-kicker"><span>FORMULÁRIO DE BRIEFING</span><span>03 / 03</span></div><label>O teu nome<input name="name" type="text" placeholder="Como te podemos tratar?" required /></label><label>O teu email<input name="email" type="email" placeholder="nome@empresa.com" required /></label><label>Quero falar sobre<select name="topic"><option value="marca">A minha marca</option><option value="talento">O meu percurso enquanto talento</option><option value="parceria">Uma parceria</option><option value="outro">Outra ideia</option></select></label><label>Conta-nos um pouco<textarea name="message" rows="3" placeholder="O que gostarias de construir?"></textarea></label><button class="button button-dark" type="submit">Enviar briefing ${icon('arrow')}</button><p class="form-status" role="status" aria-live="polite"></p></form>
        </section>
      </main>

      <footer class="site-footer section-padding"><div class="footer-top"><a class="brand brand-footer" href="#topo"><span class="brand-mark">A<span>°</span></span><span class="brand-name">ARQUÉTIPO<br /><em>DIGITAL</em></span></a><p>Da influência à referência.<br />Luanda, Angola.</p><a class="back-top" href="#topo">Voltar ao topo ${icon('arrow')}</a></div><div class="footer-bottom"><span>© 2026 Arquétipo Digital</span><span>Estratégia · Conteúdo · Influência</span><span>Feito para deixar marca.</span></div></footer>
    </div>`;

  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('is-open', !open); });
  document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); }));

  const filterButtons = document.querySelectorAll('.filter-button');
  filterButtons.forEach((button) => button.addEventListener('click', () => { filterButtons.forEach((item) => item.classList.remove('is-active')); button.classList.add('is-active'); const filter = button.dataset.filter; document.querySelectorAll('.project-card').forEach((card) => { card.hidden = filter !== 'todos' && card.dataset.projectType !== filter; }); }));

  document.querySelector('#briefing-form').addEventListener('submit', (event) => { event.preventDefault(); const status = event.currentTarget.querySelector('.form-status'); status.textContent = 'Briefing recebido nesta demonstração. O próximo passo é levar esta conversa para o email comercial.'; event.currentTarget.reset(); });
}

render();
