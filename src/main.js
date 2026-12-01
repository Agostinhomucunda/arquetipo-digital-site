const official = {
  profile: 'https://www.instagram.com/arquetipodigital.ao/',
  hero: 'https://www.instagram.com/jessimadalena/reel/DgFbHC6R4_B/',
  strategy: 'https://www.instagram.com/jessimadalena/reel/DfhJ8v1xG4W/',
  talent: 'https://www.instagram.com/arquetipodigital.ao/reel/DdV01ZyP96A/',
  email: 'arquetipodigitalcontacto@gmail.com',
};

const services = [
  ['01', 'Produção de conteúdo', 'Conteúdo com direcção, propósito e identidade para marcas e pessoas.', 'Conteúdo'],
  ['02', 'Gestão de social media', 'Presença consistente, estratégia editorial e relação com a comunidade.', 'Estratégia'],
  ['03', 'Gestão de carreiras', 'Acompanhamento de talentos para transformar influência em percurso.', 'Talentos'],
  ['04', 'Estratégia e consultoria', 'Clareza para tomar decisões melhores no universo digital.', 'Consultoria'],
  ['05', 'Campanhas e marcas', 'Negociação e gestão de campanhas que conectam pessoas e negócios.', 'Marcas'],
  ['06', 'Edição e prospecção', 'Da edição final à procura activa das próximas oportunidades.', 'Produção'],
];

const media = [
  { category: 'videos', label: 'Conteúdo & carreira', title: 'O universo digital começa aqui.', text: 'A origem da agência e os serviços que ligam pessoas, conteúdo e oportunidades.', video: './assets/video/origem-agencia.mp4', poster: './assets/video/posters/origem-agencia.jpg' },
  { category: 'campanhas', label: 'Consultoria & campanhas', title: 'Marketing em Angola é confiança.', text: 'Estratégia, campanhas e gestão para marcas que querem comunicar com contexto.', video: './assets/video/consultoria.mp4', poster: './assets/video/posters/consultoria.jpg' },
  { category: 'talentos', label: 'Agenciamento', title: 'Uma nova era começa agora.', text: 'Talentos com identidade, percurso e oportunidades para crescer com intenção.', video: './assets/video/agenciamento.mp4', poster: './assets/video/posters/agenciamento.jpg' },
  { category: 'campanhas', label: 'Bastidores', title: 'Da estratégia à execução.', text: 'Cobertura, produção e presença real nos momentos que fazem uma marca acontecer.', video: './assets/video/bastidores.mp4', poster: './assets/video/posters/bastidores.jpg' },
];

const people = [
  { type: 'Talento em destaque', title: 'Deezy', text: 'Música, presença e uma carreira acompanhada com intenção.', image: './assets/instagram/talents/deezy-profile-post.jpg', position: 'center center', className: 'person-deezy' },
  { type: 'Direcção & criação', title: 'Pessoas que dão rosto às ideias.', text: 'A energia criativa por trás de conteúdos, campanhas e novas narrativas.', image: './assets/instagram/agency-services.jpg', position: 'center 34%', className: 'person-creative' },
  { type: 'Equipa em movimento', title: 'Bastidores que fazem acontecer.', text: 'Do planeamento à presença no terreno, cada projecto é feito por pessoas.', image: './assets/instagram/event-backstage.jpg', position: 'center 35%', className: 'person-team' },
];

function arrow() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>'; }
function plus() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>'; }
function play() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 10 6-10 6V6Z"/></svg>'; }
function instagram() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'; }
function whatsapp() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l5-1.3A9.5 9.5 0 1 0 12 2.5Zm0 16.8a7.3 7.3 0 0 1-3.7-1l-.3-.2-2.9.8.8-2.8-.2-.3A7.3 7.3 0 1 1 12 19.3Zm4-5.5c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-1.8-.9-3-2.5-3.2-2.8-.2-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5l-.6-1.5c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 2.2 1 2.2.7 2.6.7.4 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.3-.2-.5-.3Z"/></svg>'; }
function gmail() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" stroke="none" d="M3 5.3A2.3 2.3 0 0 1 5.3 3h13.4A2.3 2.3 0 0 1 21 5.3v13.4a2.3 2.3 0 0 1-2.3 2.3H5.3A2.3 2.3 0 0 1 3 18.7V5.3Zm2.2.4v12.6h2.6v-8l4.2 3.2 4.2-3.2v8h2.6V5.7l-6.8 5.1-6.8-5.1Z"/><path fill="#34A853" stroke="none" d="M5.2 5.7v2.5l6.8 5.2V11L5.2 5.7Z"/><path fill="#4285F4" stroke="none" d="M18.8 5.7v2.5L12 13.4V11l6.8-5.3Z"/></svg>'; }
function serviceCard([number, title, text, tag]) { return `<article class="service-card"><span class="card-brand-mark" aria-hidden="true">ARP</span><div class="service-top"><span class="service-number">${number}</span><span class="service-tag">${tag}</span></div><div><h3>${title}</h3><p>${text}</p></div><span class="service-plus">${plus()}</span></article>`; }
function mediaCard(item) { return `<article class="media-card" data-category="${item.category}"><div class="media-frame video-frame"><video controls muted preload="metadata" playsinline poster="${item.poster}" aria-label="${item.title}"><source src="${item.video}" type="video/mp4" />O teu navegador não suporta vídeo HTML5.</video></div><div class="media-copy"><p class="eyebrow">${item.label}</p><h3>${item.title}</h3><p>${item.text}</p><span class="local-media-note">Vídeo disponível no site</span></div></article>`; }
function personCard(person) { return `<article class="person-card ${person.className}"><span class="person-stamp" aria-hidden="true">ARP</span><div class="person-image"><img src="${person.image}" alt="${person.title}" style="object-position:${person.position}" loading="lazy" /></div><div class="person-copy"><p class="eyebrow">${person.type}</p><h3>${person.title}</h3><p>${person.text}</p></div></article>`; }
function render() {
  document.querySelector('#root').innerHTML = `
    <div class="app-shell">
      <header class="site-header" id="inicio">
        <a class="brand brand-lockup" href="#inicio" aria-label="Arquétipo Digital, início"><img src="./assets/brand/arquetipo-mark-official.png" alt="ARP" /><span>Arquétipo Digital</span></a>
        <nav class="main-nav" aria-label="Navegação principal"><a href="#sobre">Sobre nós</a><a href="#servicos">Serviços</a><a href="#projetos">Projectos</a><a href="#contacto">Contacto</a></nav>
        <a class="header-cta" href="#contacto">Junta-te à ideia ${arrow()}</a>
        <button class="menu-button" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
      </header>

      <main>
        <section class="hero section-wrap" id="inicio-conteudo">
          <div class="hero-copy"><p class="eyebrow pill-label">Criatividade · Inovação · Impacto</p><h1>Arquétipo Digital<br /><span>Ideias que conectam.</span></h1><p class="hero-lede">Uma agência criativa angolana que transforma ideias em experiências digitais, culturais e inovadoras.</p><div class="hero-actions"><a class="button button-primary" href="#sobre">Conhece a organização ${arrow()}</a><a class="video-link" href="#galeria"><span>${play()}</span> Ver vídeos no site</a></div><div class="hero-values"><span>✦</span><p>Da influência à referência.<br /><b>Estratégia com contexto.</b></p></div></div>
          <div class="hero-media"><div class="glow glow-a"></div><div class="glow glow-b"></div><div class="hero-collage hero-video-collage"><div class="hero-video-shell"><video autoplay muted loop playsinline controls poster="./assets/video/posters/origem-agencia.jpg" aria-label="Vídeo de apresentação da Arquétipo Digital"><source src="./assets/video/origem-agencia.mp4" type="video/mp4" /></video><div class="hero-video-label"><span>ARQUÉTIPO DIGITAL</span><b>Marcas, talentos<br />e oportunidades.</b></div></div><div class="hero-photo hero-photo-small brand-photo"><img src="./assets/brand/arquetipo-mark-official.png" alt="Marca ARP da Arquétipo Digital" /><span>ARQUÉTIPO<br />DIGITAL</span></div><div class="hero-note"><span>01 / 03</span><b>Conteúdo real.<br />Impacto local.</b></div></div></div>
        </section>

        <section class="work-strip section-wrap" id="projetos"><div class="section-intro"><p class="eyebrow">O nosso trabalho</p><h2>Projectos que<br /><span>inspiram.</span></h2><a class="text-link" href="#galeria">Ver portefólio ${arrow()}</a></div><div class="strip-cards"><a class="strip-card-image strip-one" href="#galeria" data-filter-link="videos"><span>${play()}</span><b>Conteúdo<br />& carreira</b><small>Vídeos oficiais</small></a><a class="strip-card-image strip-two" href="#galeria" data-filter-link="campanhas"><span>${play()}</span><b>Estratégia<br />& campanhas</b><small>Marcas e consultoria</small></a><a class="strip-card-image strip-three" href="#galeria" data-filter-link="talentos"><span>${play()}</span><b>Agenciamento<br />& parcerias</b><small>Talentos e influência</small></a></div></section>

        <section class="about section-wrap" id="sobre"><div class="about-copy"><p class="eyebrow pill-label">Sobre nós</p><h2>Mais que uma agência,<br /><span>um movimento.</span></h2><p>A Arquétipo Digital é uma agência criativa angolana que trabalha na intersecção entre influência, estratégia, conteúdo e relações. Criada para explorar melhor o universo digital e transformar presença em impacto.</p><a class="button button-primary" href="#contacto">Fala com a equipa ${arrow()}</a></div><div class="about-side"><div class="official-card"><div class="card-kicker"><span>ARP</span><small>Identidade oficial</small></div><img src="./assets/brand/arquetipo-mark-official.png" alt="Monograma oficial ARP da Arquétipo Digital" /><p>Conteúdo oficial, pessoas reais e projectos em construção.</p><a href="${official.profile}" target="_blank" rel="noreferrer">@arquetipodigital.ao ${arrow()}</a></div><div class="principles"><article><span>✦</span><b>Missão</b><p>Inspirar e transformar ideias em experiências digitais.</p></article><article><span>◈</span><b>Visão</b><p>Ser referência na indústria criativa digital em Angola.</p></article><article><span>✣</span><b>Valores</b><p>Inovação, colaboração e impacto social.</p></article></div></div></section>

        <section class="services section-wrap" id="servicos"><div class="section-heading"><div><p class="eyebrow pill-label">Soluções criativas</p><h2>Os nossos<br /><span>serviços.</span></h2></div><p>Da ideia ao impacto, oferecemos serviços confirmados que conectam marcas, pessoas e oportunidades.</p></div><div class="services-grid">${services.map(serviceCard).join('')}</div><div class="service-banner"><div><p class="eyebrow">Para marcas e talentos</p><b>Vamos transformar a tua ideia<br />em algo extraordinário.</b><span>✦</span></div><a class="button button-light" href="#contacto">Fala connosco ${arrow()}</a></div></section>

        <section class="audiences section-wrap" id="solucoes"><div class="section-heading"><div><p class="eyebrow pill-label">Como trabalhamos</p><h2>Conexões com<br /><span>intenção.</span></h2></div><p>Duas portas de entrada para uma conversa mais clara com a Arquétipo Digital.</p></div><div class="audience-grid"><a class="audience-card audience-brand" href="#contacto" data-inquiry="marca"><span class="audience-index">01</span><div><p class="eyebrow">Para marcas</p><h3>Estratégia que encontra pessoas.</h3><p>Campanhas, conteúdo, social media e negociação com marcas para criar relações com contexto.</p></div><span class="audience-arrow">${arrow()}</span></a><a class="audience-card audience-talent" href="#contacto" data-inquiry="talento"><span class="audience-index">02</span><div><p class="eyebrow">Para talentos</p><h3>Influência com percurso.</h3><p>Agenciamento, gestão de carreiras e oportunidades para transformar presença em referência.</p></div><span class="audience-arrow">${arrow()}</span></a></div></section>

        <section class="people section-wrap" id="pessoas"><div class="section-heading"><div><p class="eyebrow pill-label">Pessoas & projectos</p><h2>O rosto por trás<br /><span>do impacto.</span></h2></div><p>Talentos, equipa e bastidores reais. É aqui que a estratégia ganha presença e personalidade.</p></div><div class="people-grid">${people.map(personCard).join('')}</div></section>

        <section class="gallery section-wrap" id="galeria"><div class="section-heading"><div><p class="eyebrow pill-label">Portefólio oficial</p><h2>Ideias que se<br /><span>tornam realidade.</span></h2></div><p>Conteúdo público e trabalhos publicados nos canais oficiais da Arquétipo Digital.</p></div><div class="filter-row" role="tablist" aria-label="Filtrar portefólio"><button class="filter is-active" data-filter="todos" role="tab" aria-selected="true">Todos</button><button class="filter" data-filter="videos" role="tab" aria-selected="false">Vídeos</button><button class="filter" data-filter="campanhas" role="tab" aria-selected="false">Campanhas</button><button class="filter" data-filter="talentos" role="tab" aria-selected="false">Talentos</button></div><div class="media-grid">${media.map(mediaCard).join('')}</div></section>

        <section class="contact section-wrap" id="contacto"><div class="contact-copy"><p class="eyebrow pill-label">Fala connosco</p><h2>Estamos<br /><span>sempre por perto.</span></h2><p>Tem uma ideia, projecto ou pergunta? Escolhe o canal que melhor funciona para começar a conversa.</p><div class="contact-links"><a class="contact-action contact-whatsapp" href="https://wa.me/?text=Ol%C3%A1%20Arqu%C3%A9tipo%20Digital%2C%20gostaria%20de%20falar%20sobre%20um%20projecto." target="_blank" rel="noreferrer">${whatsapp()}<span>Falar pelo WhatsApp</span>${arrow()}</a><a class="contact-action" href="mailto:${official.email}">${gmail()}<span>Enviar um e-mail</span>${arrow()}</a><a class="contact-action" href="${official.profile}" target="_blank" rel="noreferrer">${instagram()} <span>Seguir no Instagram</span>${arrow()}</a></div></div><form class="contact-form" id="contact-form"><h3>Preparar mensagem</h3><p class="form-intro">Preenche os dados e abre o teu cliente de email com a mensagem pronta.</p><label>Nome completo<input name="name" required placeholder="Como te podemos tratar?" /></label><label>E-mail<input name="email" type="email" required placeholder="nome@empresa.com" /></label><label>Mensagem<textarea name="message" required rows="4" placeholder="Conta-nos um pouco sobre a tua ideia."></textarea></label><button class="button button-primary" type="submit">Abrir e-mail ${arrow()}</button><p class="form-status" role="status" aria-live="polite"></p></form></section>
      </main>
      <footer class="site-footer"><div><a class="brand brand-lockup" href="#inicio"><img src="./assets/brand/arquetipo-mark-official.png" alt="ARP" /><span>Arquétipo Digital</span></a><p>Juntos, construímos o digital em Angola.</p></div><nav aria-label="Navegação do rodapé"><a href="#inicio">Início</a><a href="#sobre">Sobre nós</a><a href="#servicos">Serviços</a><a href="#projetos">Projectos</a><a href="#contacto">Contacto</a></nav><div class="footer-social"><a href="${official.profile}" target="_blank" rel="noreferrer" aria-label="Instagram oficial">${instagram()}</a><span>© 2026 Arquétipo Digital</span></div></footer>
    </div>`;

  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('.main-nav');
  const closeNav = () => { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menu'); };
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!open)); menu.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu'); nav.classList.toggle('is-open', !open); });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.media-card');
  const applyFilter = (value) => { filters.forEach((button) => { const active = button.dataset.filter === value; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); }); cards.forEach((card) => { card.hidden = value !== 'todos' && card.dataset.category !== value; }); };
  filters.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
  document.querySelectorAll('[data-filter-link]').forEach((link) => link.addEventListener('click', () => { applyFilter(link.dataset.filterLink); }));
  document.querySelectorAll('[data-inquiry]').forEach((link) => link.addEventListener('click', () => { window.setTimeout(() => document.querySelector('#contact-form textarea').focus(), 350); }));

  document.querySelector('#contact-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Contacto Arquétipo Digital — ${data.get('name')}`);
    const body = encodeURIComponent(`Nome: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    const mailto = `mailto:${official.email}?subject=${subject}&body=${body}`;
    const status = form.querySelector('.form-status');
    status.innerHTML = `Mensagem pronta. <a href="${mailto}">Abrir novamente no email</a>.`;
    window.location.href = mailto;
  });
}

render();
