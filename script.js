/* =========================================================
   S3 SUBLIMAÇÃO — script.js
   Vanilla JS (ES6+). Sem dependências.
   Correção principal: o modal NÃO é renderizado por padrão.
   O conteúdo é injetado só ao abrir; hidden é controlado
   explicitamente no openModal/closeModal.
   ========================================================= */

(function () {
  'use strict';

  /* =====================================================
     CONFIGURAÇÕES GLOBAIS
     ===================================================== */
  const CONFIG = {
    whatsapp: '5551981494366',
    email: 'suelenssouza@hotmail.com',
    storageKeys: {
      cookies: 's3_cookies_consent',
      privacySeen: 's3_privacy_seen'
    },
    privacyUpdated: '01/12/2024'
  };

  /* =====================================================
     HELPERS
     ===================================================== */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);

  /* =====================================================
     TEMPLATE DA POLÍTICA DE PRIVACIDADE
     (string — injetada no modal somente quando necessário)
     ===================================================== */
  function buildPrivacyHTML() {
    return `
      <h2 id="privacyTitle">Política de Privacidade</h2>
      <span class="updated">Última atualização: ${CONFIG.privacyUpdated}</span>

      <p>
        A <strong>S3 Sublimacao Personalizacao e Arte LTDA</strong> — nome fantasia
        <strong>S3 Sublimação</strong> —, inscrita no CNPJ sob o nº
        <strong>36.722.244/0001-25</strong>, com Inscrição Estadual no Rio Grande do Sul
        sob o nº <strong>096/4105977</strong>, com sede na
        Rua Sezefredo Ignacio de Oliveira, 138, Bairro Passo das Pedras,
        Porto Alegre/RS, CEP 91230-440, é a <strong>controladora</strong> dos dados
        pessoais coletados por meio deste site, nos termos da
        <strong>Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD)</strong>.
      </p>

      <p>
        Esta Política de Privacidade tem por objetivo informar, de forma clara, transparente
        e acessível, como coletamos, utilizamos, armazenamos, compartilhamos e protegemos
        os dados pessoais dos usuários e visitantes deste site, bem como quais são os seus
        direitos como titular de dados e como exercê-los.
      </p>

      <p>
        Ao navegar neste site ou entrar em contato conosco por qualquer canal, você declara
        ter lido e compreendido esta Política e concorda com as práticas aqui descritas.
        Caso não concorde, recomendamos que interrompa o uso do site.
      </p>

      <h3>1. Dados pessoais que coletamos</h3>
      <p>Coletamos apenas os dados necessários para as finalidades descritas nesta Política:</p>
      <ul>
        <li><strong>Dados fornecidos por você:</strong> nome, endereço de e-mail, número de
        WhatsApp/telefone e o conteúdo da mensagem enviada por meio do formulário de contato,
        do botão de WhatsApp ou do formulário de newsletter.</li>
        <li><strong>Dados de navegação (coletados automaticamente):</strong> endereço IP,
        tipo e versão do navegador, sistema operacional, dispositivo utilizado, páginas
        visitadas, data e hora de acesso, tempo de permanência e site de origem (referrer).</li>
        <li><strong>Cookies e tecnologias similares:</strong> pequenos arquivos armazenados
        no seu dispositivo para melhorar a experiência, medir audiência e personalizar
        anúncios, conforme detalhado na seção 6.</li>
      </ul>

      <h3>2. Finalidades do tratamento</h3>
      <p>Utilizamos os seus dados pessoais para as seguintes finalidades:</p>
      <ul>
        <li>Responder a solicitações de orçamento, dúvidas e pedidos de informação;</li>
        <li>Elaborar propostas comerciais e executar a prestação dos serviços contratados;</li>
        <li>Enviar comunicações de marketing, novidades e promoções (mediante consentimento);</li>
        <li>Melhorar a experiência de navegação, a usabilidade e o desempenho do site;</li>
        <li>Produzir estatísticas agregadas e anônimas de acesso;</li>
        <li>Exibir anúncios personalizados por meio de plataformas de publicidade,
        especialmente o <strong>Google Ads</strong> e o <strong>Google AdSense</strong>;</li>
        <li>Cumprir obrigações legais, regulatórias e fiscais;</li>
        <li>Exercer direitos em processos administrativos ou judiciais.</li>
      </ul>

      <h3>3. Bases legais</h3>
      <p>
        O tratamento dos seus dados pessoais é realizado com fundamento nas seguintes bases
        legais previstas na LGPD (art. 7º e art. 11):
      </p>
      <ul>
        <li><strong>Consentimento</strong> do titular (para envio de comunicações de
        marketing, uso de cookies não essenciais e exibição de anúncios personalizados);</li>
        <li><strong>Execução de contrato</strong> ou procedimentos preliminares a pedido do
        titular (para responder a orçamentos e prestar serviços);</li>
        <li><strong>Cumprimento de obrigação legal ou regulatória</strong>;</li>
        <li><strong>Legítimo interesse</strong> do controlador, sempre respeitando os direitos
        e liberdades fundamentais do titular (por exemplo, para segurança e prevenção a fraudes);</li>
        <li><strong>Exercício regular de direitos</strong> em processos administrativos ou judiciais.</li>
      </ul>

      <h3>4. Compartilhamento de dados</h3>
      <p>
        A S3 Sublimação <strong>não vende</strong> dados pessoais. O compartilhamento ocorre
        apenas com parceiros essenciais à operação do site e à prestação dos serviços, sempre
        com contratos e políticas compatíveis com a LGPD:
      </p>
      <ul>
        <li><strong>Google LLC</strong> — por meio do Google Analytics, Google Ads e Google
        AdSense, para análise de audiência e exibição de publicidade;</li>
        <li><strong>Meta Platforms</strong> — para eventuais campanhas no Facebook/Instagram Ads;</li>
        <li><strong>Provedores de hospedagem e infraestrutura</strong> que armazenam o site e
        as comunicações;</li>
        <li><strong>Serviços de mensageria</strong> (WhatsApp) para atendimento ao cliente;</li>
        <li><strong>Autoridades públicas</strong>, quando exigido por lei ou ordem judicial.</li>
      </ul>
      <p>
        Alguns desses parceiros podem estar localizados fora do Brasil. Nesses casos, a
        transferência internacional de dados observa os requisitos dos arts. 33 a 36 da LGPD,
        sendo realizada apenas para países com nível adequado de proteção ou mediante
        cláusulas contratuais específicas e salvaguardas apropriadas.
      </p>

      <h3>5. Tempo de armazenamento</h3>
      <p>
        Os dados pessoais são armazenados apenas pelo tempo necessário ao cumprimento das
        finalidades para as quais foram coletados, salvo se houver obrigação legal ou
        regulatória de retenção por prazo superior. Em regra:
      </p>
      <ul>
        <li>Dados de contato e mensagens: até <strong>5 anos</strong> após o último contato;</li>
        <li>Dados fiscais e contratuais: pelo prazo legal aplicável (em regra, 5 anos);</li>
        <li>Dados de navegação e cookies: conforme os prazos indicados na seção 6;</li>
        <li>Registros de acesso: no mínimo <strong>6 meses</strong>, conforme o Marco Civil da Internet.</li>
      </ul>

      <h3>6. Cookies e tecnologias similares</h3>
      <p>
        Cookies são pequenos arquivos de texto armazenados no seu navegador que permitem
        reconhecer o dispositivo e melhorar sua experiência. Utilizamos as seguintes categorias:
      </p>
      <ul>
        <li><strong>Cookies essenciais:</strong> necessários para o funcionamento do site e
        para registrar suas preferências de consentimento. Não podem ser desativados.</li>
        <li><strong>Cookies analíticos:</strong> utilizados pelo Google Analytics para medir
        audiência, entender o comportamento dos visitantes e melhorar o site. Podem ser
        recusados.</li>
        <li><strong>Cookies de publicidade:</strong> utilizados pelo Google Ads e pelo
        Google AdSense para exibir anúncios personalizados com base no seu histórico de
        navegação. Podem ser recusados.</li>
      </ul>
      <p>
        Você pode, a qualquer momento, gerenciar ou excluir cookies pelas configurações do seu
        navegador. Também é possível desativar a personalização de anúncios do Google em
        <a href="https://adssettings.google.com" target="_blank" rel="noopener">adssettings.google.com</a>
        e instalar o complemento de desativação do Google Analytics em
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">tools.google.com/dlpage/gaoptout</a>.
        A recusa de cookies não essenciais não impede o acesso ao site, mas pode impactar
        determinadas funcionalidades e a personalização de conteúdo.
      </p>

      <h3>7. Google Ads e Google AdSense</h3>
      <p>
        Este site pode utilizar o <strong>Google Ads</strong> e o <strong>Google AdSense</strong>,
        serviços fornecidos pela Google LLC. Essas ferramentas podem utilizar cookies
        (incluindo o cookie DoubleClick DART) para exibir anúncios com base nas visitas
        anteriores do usuário a este e a outros sites na internet.
      </p>
      <p>
        O uso de cookies de publicidade permite que o Google e seus parceiros exibam anúncios
        para os usuários com base na visita a este site e/ou a outros sites. Os usuários podem
        desativar a publicidade personalizada acessando as
        <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configurações de Anúncios do Google</a>.
        Alternativamente, podem desativar o uso de cookies de terceiros para publicidade
        personalizada acessando
        <a href="https://www.aboutads.info" target="_blank" rel="noopener">www.aboutads.info</a>.
      </p>
      <p>
        A S3 Sublimação não controla os cookies definidos por terceiros e recomenda a leitura
        das políticas de privacidade desses parceiros, em especial a
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Política de Privacidade do Google</a>.
      </p>

      <h3>8. Direitos do titular</h3>
      <p>Nos termos do art. 18 da LGPD, você tem direito a:</p>
      <ul>
        <li>Confirmação da existência de tratamento dos seus dados;</li>
        <li>Acesso aos dados pessoais tratados;</li>
        <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou
        tratados em desconformidade com a LGPD;</li>
        <li>Portabilidade dos dados a outro fornecedor, mediante requisição expressa;</li>
        <li>Eliminação dos dados tratados com base no consentimento;</li>
        <li>Informação sobre compartilhamentos realizados;</li>
        <li>Informação sobre a possibilidade de não fornecer consentimento e sobre as
        consequências da negativa;</li>
        <li>Revogação do consentimento a qualquer momento;</li>
        <li>Oposição ao tratamento realizado com fundamento em base legal diversa do
        consentimento, em caso de descumprimento da LGPD.</li>
      </ul>
      <p>
        Para exercer qualquer desses direitos, basta entrar em contato pelo e-mail
        <a href="mailto:${CONFIG.email}">${CONFIG.email}</a> ou pelo WhatsApp
        <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">(51) 98149-4366</a>.
        Responderemos em até <strong>15 (quinze) dias</strong>, contados do recebimento da
        solicitação, salvo prazo legal diverso.
      </p>

      <h3>9. Segurança da informação</h3>
      <p>
        Adotamos medidas técnicas e administrativas adequadas para proteger os dados pessoais
        contra acessos não autorizados, perda, destruição, alteração, comunicação ou difusão
        indevidas. Entre as medidas estão o uso de conexões seguras (HTTPS), controle de acesso
        restrito às informações, backups periódicos e atualização dos sistemas.
      </p>
      <p>
        Apesar de todos os esforços, nenhum sistema é totalmente imune a incidentes de
        segurança. Caso ocorra algum incidente relevante que possa acarretar risco ou dano
        significativo aos titulares, comunicaremos os afetados e a Autoridade Nacional de
        Proteção de Dados (ANPD), conforme o art. 48 da LGPD.
      </p>

      <h3>10. Dados de menores</h3>
      <p>
        Este site não é direcionado a menores de 18 anos. Não coletamos, de forma consciente,
        dados de crianças ou adolescentes sem o consentimento expresso dos pais ou responsáveis
        legais. Caso identifiquemos tal situação, os dados serão eliminados.
      </p>

      <h3>11. Alterações nesta Política</h3>
      <p>
        Esta Política pode ser atualizada a qualquer momento para refletir mudanças legais,
        técnicas ou operacionais. A versão vigente será sempre a publicada nesta página, com
        a data de última atualização indicada no topo. Recomendamos revisá-la periodicamente.
      </p>

      <h3>12. Encarregado de Proteção de Dados (DPO) e contato</h3>
      <p>
        Para exercer seus direitos, esclarecer dúvidas ou apresentar reclamações relacionadas
        ao tratamento de dados pessoais, entre em contato:
      </p>
      <ul>
        <li><strong>Controlador:</strong> S3 Sublimacao Personalizacao e Arte LTDA</li>
        <li><strong>CNPJ:</strong> 36.722.244/0001-25</li>
        <li><strong>Endereço:</strong> Rua Sezefredo Ignacio de Oliveira, 138 — Passo das
        Pedras, Porto Alegre/RS — CEP 91230-440</li>
        <li><strong>E-mail:</strong> <a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
        <li><strong>WhatsApp:</strong>
        <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">(51) 98149-4366</a></li>
      </ul>

      <h3>13. Autoridade Nacional de Proteção de Dados</h3>
      <p>
        Caso entenda que o tratamento dos seus dados viola a LGPD, você tem o direito de
        peticionar à <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>, por meio
        do site <a href="https://www.gov.br/anpd" target="_blank" rel="noopener">www.gov.br/anpd</a>,
        sem prejuízo do contato prévio com a S3 Sublimação.
      </p>

      <h3>14. Foro e legislação aplicável</h3>
      <p>
        Esta Política é regida pelas leis brasileiras, em especial pela LGPD, pelo Marco Civil
        da Internet (Lei nº 12.965/2014) e pelo Código de Defesa do Consumidor (Lei nº 8.078/1990).
        Eventuais controvérsias serão dirimidas no foro da comarca de Porto Alegre/RS, com
        renúncia a qualquer outro, por mais privilegiado que seja.
      </p>

      <p style="margin-top:28px;padding-top:16px;border-top:1px solid #ece8f5;font-size:.85rem;color:#6b6485;">
        Este documento foi elaborado em conformidade com a LGPD, o Marco Civil da Internet e as
        políticas de publicidade do Google Ads e Google AdSense, e integra os Termos de Uso do site.
      </p>
    `;
  }

  /* =====================================================
     1. MENU MOBILE
     ===================================================== */
  function initMenu() {
    const burger = $('#burger');
    const nav = $('#nav');
    if (!burger || !nav) return;

    const toggle = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };

    on(burger, 'click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      toggle(!isOpen);
    });

    $$('.nav__link', nav).forEach(link => {
      on(link, 'click', () => toggle(false));
    });

    on(document, 'click', (e) => {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(e.target) || burger.contains(e.target)) return;
      toggle(false);
    });

    on(document, 'keydown', (e) => {
      if (e.key === 'Escape') toggle(false);
    });
  }

  /* =====================================================
     2. HEADER — SOMBRA AO ROLAR
     ===================================================== */
  function initHeaderScroll() {
    const header = $('#header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();
  }

  /* =====================================================
     3. ANO DINÂMICO NO FOOTER
     ===================================================== */
  function initYear() {
    const el = $('#ano');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* =====================================================
     4. FILTRO DE PRODUTOS
     ===================================================== */
  function initFiltroProdutos() {
    const buttons = $$('.filter');
    const cards = $$('.card--produto');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
      on(btn, 'click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach(b => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        cards.forEach(card => {
          const match = filter === 'all' || card.dataset.cat === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* =====================================================
     5. MODAL DE PRIVACIDADE / COOKIES (CORRIGIDO)
     ===================================================== */
  function initModal() {
    const modal = $('#privacyModal');
    const content = $('#privacyContent');
    const openPrivacy = $('#openPrivacy');
    const openCookies = $('#openCookies');
    const cookiePrivacy = $('#cookiePrivacy');
    if (!modal || !content) return;

    let lastFocused = null;
    let rendered = false;

    // Injeta o conteúdo APENAS na primeira abertura
    const ensureContent = () => {
      if (rendered) return;
      content.innerHTML = buildPrivacyHTML();
      rendered = true;
    };

    // Abre o modal
    const openModal = (e) => {
      if (e) e.preventDefault();
      ensureContent();

      lastFocused = document.activeElement;

      // Torna visível ANTES de tentar focar
      modal.hidden = false;
      document.body.classList.add('modal-open');

      // Foca no botão de fechar (melhor UX para leitores de tela)
      const closeBtn = modal.querySelector('.modal__close');
      if (closeBtn) {
        // Pequeno atraso para garantir renderização em navegadores lentos
        requestAnimationFrame(() => closeBtn.focus());
      }
    };

    // Fecha o modal
    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    // Abrir pelos botões
    on(openPrivacy, 'click', openModal);
    on(openCookies, 'click', openModal);
    on(cookiePrivacy, 'click', openModal);

    // Fechar por overlay ou pelo botão ×
    $$('[data-close]', modal).forEach(el => on(el, 'click', closeModal));

    // Fechar com ESC
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    // Focus trap simples (Tab/Shift+Tab não escapam do modal)
    on(modal, 'keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusables = Array.from(
        modal.querySelectorAll(
          'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => el.offsetParent !== null);

      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
  }

  /* =====================================================
     6. COOKIE BANNER
     ===================================================== */
  function initCookieBanner() {
    const banner = $('#cookieBanner');
    const accept = $('#cookieAccept');
    const reject = $('#cookieReject');
    if (!banner) return;

    const KEY = CONFIG.storageKeys.cookies;
    let consent = null;
    try { consent = localStorage.getItem(KEY); } catch (_) {}

    // Se já houver consentimento registrado, banner continua oculto
    if (consent) return;

    // Mostra após pequeno delay
    setTimeout(() => { banner.hidden = false; }, 1200);

    const save = (value) => {
      try { localStorage.setItem(KEY, value); } catch (_) {}
      banner.hidden = true;
    };

    on(accept, 'click', () => save('accepted'));
    on(reject, 'click', () => save('rejected'));
  }

  /* =====================================================
     7. FORMULÁRIO DE CONTATO → WHATSAPP
     ===================================================== */
  function initFormContato() {
    const form = $('#formContato');
    const status = $('#formStatus');
    if (!form || !status) return;

    on(form, 'submit', (e) => {
      e.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const mensagem = form.mensagem.value.trim();

      status.textContent = '';
      status.className = 'form__status';

      if (!nome || !email || !mensagem) {
        status.textContent = 'Preencha todos os campos obrigatórios.';
        status.classList.add('is-error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        status.textContent = 'Informe um e-mail válido.';
        status.classList.add('is-error');
        return;
      }

      const texto =
        `Olá! Vim pelo site da S3 Sublimação.%0A%0A` +
        `*Nome:* ${encodeURIComponent(nome)}%0A` +
        `*E-mail:* ${encodeURIComponent(email)}%0A` +
        `*Mensagem:* ${encodeURIComponent(mensagem)}`;

      const url = `https://wa.me/${CONFIG.whatsapp}?text=${texto}`;

      status.textContent = 'Abrindo o WhatsApp...';
      status.classList.add('is-ok');

      window.open(url, '_blank', 'noopener');
      form.reset();

      setTimeout(() => {
        status.textContent = 'Mensagem preparada! Se o WhatsApp não abriu, verifique o bloqueador de pop-ups.';
      }, 600);
    });
  }

  /* =====================================================
     8. NEWSLETTER
     ===================================================== */
  function initNewsletter() {
    const form = $('#formNews');
    const status = $('#newsStatus');
    if (!form || !status) return;

    on(form, 'submit', (e) => {
      e.preventDefault();
      const input = $('#newsEmail');
      const email = input.value.trim();
      status.textContent = '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        status.textContent = 'Informe um e-mail válido.';
        status.style.color = '#ffe6a8';
        return;
      }

      try {
        const list = JSON.parse(localStorage.getItem('s3_news') || '[]');
        if (!list.includes(email)) list.push(email);
        localStorage.setItem('s3_news', JSON.stringify(list));
      } catch (_) {}

      status.style.color = '#fff';
      status.textContent = 'Inscrição registrada! Obrigado 💜';
      form.reset();

      setTimeout(() => { status.textContent = ''; }, 5000);
    });
  }

  /* =====================================================
     BOOTSTRAP
     ===================================================== */
  function init() {
    initMenu();
    initHeaderScroll();
    initYear();
    initFiltroProdutos();
    initModal();
    initCookieBanner();
    initFormContato();
    initNewsletter();
  }

  if (document.readyState === 'loading') {
    on(document, 'DOMContentLoaded', init);
  } else {
    init();
  }
})();
