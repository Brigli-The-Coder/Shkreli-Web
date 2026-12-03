/* =========================================================
   Fast Food Shkreli — Gjuhët (SQ default, EN, FR, DE, IT)
   Përmban: përkthimet + dizajnin e zgjedhësit + JavaScript
   ========================================================= */
(function () {
  'use strict';

  var DEFAULT_LANG = 'sq';
  var STORAGE_KEY = 'ffs-lang';

  var LANGS = {
    sq: { label: 'Shqip',    code: 'SQ' },
    en: { label: 'English',  code: 'EN' },
    fr: { label: 'Français', code: 'FR' },
    de: { label: 'Deutsch',  code: 'DE' },
    it: { label: 'Italiano', code: 'IT' }
  };

  var T = {
    sq: {
      'doc.title': 'Fast Food Shkreli — Shkodër',
      'nav.about': 'Kush jemi',
      'nav.menu': 'Menu',
      'nav.location': 'Ku ndodhemi',
      'nav.order': 'Porosit',
      'hero.kicker': 'Sheshi 2 Prilli · Shkodër',
      'hero.title': 'BURGER<br><span class="accent">I VËRTETË</span>',
      'hero.sub': 'I gatuar në zjarr, i mbushur me shije. Fast Food Shkreli — vendi ku burgerin e bëjmë siç e kërkon Shkodra.',
      'hero.scroll': 'Bëj scroll',
      'about.eyebrow': 'Kush jemi ne',
      'about.title': 'Nga Shkodra,<br>për Shkodrën.',
      'about.p1': 'Fast Food Shkreli lindi në Sheshin 2 Prilli si vend takimi për ata që duan burger të vërtetë, jo të gatshëm. Çdo patty piqet aty për aty, çdo sanduiç përgatitet kur e porosit ti.',
      'about.p2': 'S\'jemi zinxhir, jemi lagje. Receta jonë ka mbetur e njëjtë që nga dita e parë — vetëm sasia e klientëve ka ndryshuar.',
      'about.stat1': 'Mish i freskët',
      'about.stat2': 'Hapur çdo ditë',
      'about.stat3': 'Në Sheshin 2 Prilli',
      'about.alt': 'Patty i pjekur në Fast Food Shkreli',
      'menu.title': 'Menuja.',
      'menu.sub': 'Gjithçka që bëjmë çdo ditë në Sheshin 2 Prilli, e përgatitur në çast.',
      'menu.c1.title': 'Krepë me banane & luleshtrydhe',
      'menu.c1.desc': 'Krepë e nxehtë e mbështjellë, me banane të freskët, luleshtrydhe dhe çokollatë të shkrirë sipër. E ëmbla perfekte pas çdo vakti.',
      'menu.c1.tag': 'Ëmbëlsirë',
      'menu.c1.alt': 'Krepë me banane dhe luleshtrydhe',
      'menu.c2.title': 'Sufllaqe e hapur',
      'menu.c2.desc': 'Mish i pjekur i servirur në pjatë mbi petë, me sallatë lakre të kuqe, karrota, turshi dhe salcë ketchup anash.',
      'menu.c2.tag': 'Në pjatë',
      'menu.c2.alt': 'Sufllaqe e hapur',
      'menu.c3.title': 'Sufllaqe e mbyllur',
      'menu.c3.desc': 'E mbështjellë në petë dhe e mbushur me mish, patate të skuqura, sallatë të freskët dhe salcat tona. Për ta ngrënë në çast.',
      'menu.c3.tag': 'Për të marrë me vete',
      'menu.c3.alt': 'Sufllaqe e mbyllur',
      'menu.c4.title': 'Porosi të paketuara',
      'menu.c4.desc': 'Porositë i paketojmë me kujdes që të të arrijnë të nxehta. Bëjmë dërgesa me Wolt, Delivo dhe NjiKlik.',
      'menu.c4.alt': 'Porosi të paketuara për dërgesë',
      'menu.full': 'Shiko menunë e plotë',
      'cta.title': 'Na gjeni <span class="accent">këtu.</span>',
      'cta.text': 'Sheshi 2 Prilli, Shkodër — hapur çdo ditë. Ejani me shokë, ejani vetëm, ejani të uritur.',
      'cta.btn': 'Shiko në hartë',
      'footer.address': 'Sheshi 2 Prilli, Shkodër',
      'footer.credit': 'Krijuar nga <a href="https://bunatech.dev/" target="_blank">BunaTech</a>',
      'call.label': 'Telefono tani'
    },

    en: {
      'doc.title': 'Fast Food Shkreli — Shkodër',
      'nav.about': 'About us',
      'nav.menu': 'Menu',
      'nav.location': 'Find us',
      'nav.order': 'Order',
      'hero.kicker': '2 Prilli Square · Shkodër',
      'hero.title': 'THE REAL<br><span class="accent">BURGER</span>',
      'hero.sub': 'Cooked over fire, packed with flavor. Fast Food Shkreli — where we make burgers the way Shkodër likes them.',
      'hero.scroll': 'Scroll',
      'about.eyebrow': 'Who we are',
      'about.title': 'From Shkodër,<br>for Shkodër.',
      'about.p1': 'Fast Food Shkreli was born in 2 Prilli Square as a meeting place for those who want a real burger, not a ready-made one. Every patty is grilled on the spot, every sandwich is prepared when you order it.',
      'about.p2': 'We\'re not a chain, we\'re a neighborhood. Our recipe has stayed the same since day one — only the number of customers has changed.',
      'about.stat1': 'Fresh meat',
      'about.stat2': 'Open every day',
      'about.stat3': 'At 2 Prilli Square',
      'about.alt': 'Grilled patty at Fast Food Shkreli',
      'menu.title': 'The Menu.',
      'menu.sub': 'Everything we make every day at 2 Prilli Square, prepared on the spot.',
      'menu.c1.title': 'Crêpe with banana & strawberry',
      'menu.c1.desc': 'Warm rolled crêpe with fresh banana, strawberries and melted chocolate on top. The perfect sweet ending to any meal.',
      'menu.c1.tag': 'Dessert',
      'menu.c1.alt': 'Crêpe with banana and strawberry',
      'menu.c2.title': 'Open souvlaki',
      'menu.c2.desc': 'Grilled meat served on a plate over flatbread, with red cabbage salad, carrots, pickles and ketchup on the side.',
      'menu.c2.tag': 'On a plate',
      'menu.c2.alt': 'Open souvlaki',
      'menu.c3.title': 'Wrapped souvlaki',
      'menu.c3.desc': 'Wrapped in flatbread and filled with meat, fries, fresh salad and our sauces. Made to eat on the go.',
      'menu.c3.tag': 'To take away',
      'menu.c3.alt': 'Wrapped souvlaki',
      'menu.c4.title': 'Packaged orders',
      'menu.c4.desc': 'We pack every order with care so it reaches you hot. We deliver with Wolt, Delivo and NjiKlik.',
      'menu.c4.alt': 'Orders packed for delivery',
      'menu.full': 'View the full menu',
      'cta.title': 'Find us <span class="accent">here.</span>',
      'cta.text': '2 Prilli Square, Shkodër — open every day. Come with friends, come alone, come hungry.',
      'cta.btn': 'View on map',
      'footer.address': '2 Prilli Square, Shkodër',
      'footer.credit': 'Created by <a href="https://bunatech.dev/" target="_blank">BunaTech</a>',
      'call.label': 'Call now'
    },

    fr: {
      'doc.title': 'Fast Food Shkreli — Shkodër',
      'nav.about': 'Qui sommes-nous',
      'nav.menu': 'Menu',
      'nav.location': 'Où nous trouver',
      'nav.order': 'Commander',
      'hero.kicker': 'Place du 2 Prilli · Shkodër',
      'hero.title': 'LE VRAI<br><span class="accent">BURGER</span>',
      'hero.sub': 'Cuit au feu, plein de saveur. Fast Food Shkreli — là où l\'on prépare le burger comme Shkodër l\'aime.',
      'hero.scroll': 'Faites défiler',
      'about.eyebrow': 'Qui sommes-nous',
      'about.title': 'De Shkodër,<br>pour Shkodër.',
      'about.p1': 'Fast Food Shkreli est né sur la place du 2 Prilli comme lieu de rendez-vous pour ceux qui veulent un vrai burger, pas un burger préparé d\'avance. Chaque steak est grillé sur place, chaque sandwich est préparé à la commande.',
      'about.p2': 'Nous ne sommes pas une chaîne, nous sommes un quartier. Notre recette n\'a pas changé depuis le premier jour — seul le nombre de clients a changé.',
      'about.stat1': 'Viande fraîche',
      'about.stat2': 'Ouvert tous les jours',
      'about.stat3': 'Sur la place du 2 Prilli',
      'about.alt': 'Steak grillé chez Fast Food Shkreli',
      'menu.title': 'Le Menu.',
      'menu.sub': 'Tout ce que nous préparons chaque jour sur la place du 2 Prilli, à la minute.',
      'menu.c1.title': 'Crêpe banane & fraise',
      'menu.c1.desc': 'Crêpe chaude roulée, avec banane fraîche, fraises et chocolat fondu. Le dessert parfait après chaque repas.',
      'menu.c1.tag': 'Dessert',
      'menu.c1.alt': 'Crêpe à la banane et aux fraises',
      'menu.c2.title': 'Souvlaki ouvert',
      'menu.c2.desc': 'Viande grillée servie dans l\'assiette sur une galette, avec salade de chou rouge, carottes, cornichons et ketchup à côté.',
      'menu.c2.tag': 'Dans l\'assiette',
      'menu.c2.alt': 'Souvlaki ouvert',
      'menu.c3.title': 'Souvlaki roulé',
      'menu.c3.desc': 'Enroulé dans une galette et garni de viande, frites, salade fraîche et de nos sauces. À déguster sur le pouce.',
      'menu.c3.tag': 'À emporter',
      'menu.c3.alt': 'Souvlaki roulé',
      'menu.c4.title': 'Commandes emballées',
      'menu.c4.desc': 'Nous emballons chaque commande avec soin pour qu\'elle arrive chaude. Livraison avec Wolt, Delivo et NjiKlik.',
      'menu.c4.alt': 'Commandes emballées pour la livraison',
      'menu.full': 'Voir le menu complet',
      'cta.title': 'Retrouvez-nous <span class="accent">ici.</span>',
      'cta.text': 'Place du 2 Prilli, Shkodër — ouvert tous les jours. Venez entre amis, venez seul, venez avec faim.',
      'cta.btn': 'Voir sur la carte',
      'footer.address': 'Place du 2 Prilli, Shkodër',
      'footer.credit': 'Créé par <a href="https://bunatech.dev/" target="_blank">BunaTech</a>',
      'call.label': 'Appeler maintenant'
    },

    de: {
      'doc.title': 'Fast Food Shkreli — Shkodër',
      'nav.about': 'Über uns',
      'nav.menu': 'Speisekarte',
      'nav.location': 'Standort',
      'nav.order': 'Bestellen',
      'hero.kicker': '2-Prilli-Platz · Shkodër',
      'hero.title': 'ECHTER<br><span class="accent">BURGER</span>',
      'hero.sub': 'Über dem Feuer gegrillt, voller Geschmack. Fast Food Shkreli — hier machen wir Burger so, wie Shkodër sie mag.',
      'hero.scroll': 'Scrollen',
      'about.eyebrow': 'Wer wir sind',
      'about.title': 'Aus Shkodër,<br>für Shkodër.',
      'about.p1': 'Fast Food Shkreli entstand am 2-Prilli-Platz als Treffpunkt für alle, die einen echten Burger wollen, keinen vorgefertigten. Jedes Patty wird frisch gegrillt, jedes Sandwich erst bei Bestellung zubereitet.',
      'about.p2': 'Wir sind keine Kette, wir sind ein Stadtviertel. Unser Rezept ist seit dem ersten Tag gleich geblieben — nur die Zahl der Gäste hat sich verändert.',
      'about.stat1': 'Frisches Fleisch',
      'about.stat2': 'Täglich geöffnet',
      'about.stat3': 'Am 2-Prilli-Platz',
      'about.alt': 'Gegrilltes Patty bei Fast Food Shkreli',
      'menu.title': 'Die Karte.',
      'menu.sub': 'Alles, was wir jeden Tag am 2-Prilli-Platz machen, frisch zubereitet.',
      'menu.c1.title': 'Crêpe mit Banane & Erdbeeren',
      'menu.c1.desc': 'Warme, gerollte Crêpe mit frischer Banane, Erdbeeren und geschmolzener Schokolade. Der perfekte süße Abschluss nach jeder Mahlzeit.',
      'menu.c1.tag': 'Dessert',
      'menu.c1.alt': 'Crêpe mit Banane und Erdbeeren',
      'menu.c2.title': 'Offenes Souvlaki',
      'menu.c2.desc': 'Gegrilltes Fleisch auf dem Teller über Fladenbrot, mit Rotkohlsalat, Karotten, Essiggurken und Ketchup dazu.',
      'menu.c2.tag': 'Auf dem Teller',
      'menu.c2.alt': 'Offenes Souvlaki',
      'menu.c3.title': 'Gerolltes Souvlaki',
      'menu.c3.desc': 'In Fladenbrot gerollt und gefüllt mit Fleisch, Pommes, frischem Salat und unseren Soßen. Perfekt für unterwegs.',
      'menu.c3.tag': 'Zum Mitnehmen',
      'menu.c3.alt': 'Gerolltes Souvlaki',
      'menu.c4.title': 'Verpackte Bestellungen',
      'menu.c4.desc': 'Wir verpacken jede Bestellung sorgfältig, damit sie heiß bei dir ankommt. Lieferung über Wolt, Delivo und NjiKlik.',
      'menu.c4.alt': 'Für die Lieferung verpackte Bestellungen',
      'menu.full': 'Komplette Speisekarte ansehen',
      'cta.title': 'Hier <span class="accent">findest du uns.</span>',
      'cta.text': '2-Prilli-Platz, Shkodër — täglich geöffnet. Komm mit Freunden, komm allein, komm hungrig.',
      'cta.btn': 'Auf der Karte ansehen',
      'footer.address': '2-Prilli-Platz, Shkodër',
      'footer.credit': 'Erstellt von <a href="https://bunatech.dev/" target="_blank">BunaTech</a>',
      'call.label': 'Jetzt anrufen'
    },

    it: {
      'doc.title': 'Fast Food Shkreli — Shkodër',
      'nav.about': 'Chi siamo',
      'nav.menu': 'Menu',
      'nav.location': 'Dove siamo',
      'nav.order': 'Ordina',
      'hero.kicker': 'Piazza 2 Prilli · Shkodër',
      'hero.title': 'IL VERO<br><span class="accent">BURGER</span>',
      'hero.sub': 'Cotto sul fuoco, pieno di gusto. Fast Food Shkreli — dove il burger si fa come lo vuole Scutari.',
      'hero.scroll': 'Scorri',
      'about.eyebrow': 'Chi siamo',
      'about.title': 'Da Shkodër,<br>per Shkodër.',
      'about.p1': 'Fast Food Shkreli è nato in Piazza 2 Prilli come luogo d\'incontro per chi vuole un vero burger, non uno già pronto. Ogni hamburger viene grigliato sul momento, ogni panino viene preparato quando ordini.',
      'about.p2': 'Non siamo una catena, siamo un quartiere. La nostra ricetta è rimasta la stessa dal primo giorno — è cambiato solo il numero dei clienti.',
      'about.stat1': 'Carne fresca',
      'about.stat2': 'Aperti ogni giorno',
      'about.stat3': 'In Piazza 2 Prilli',
      'about.alt': 'Hamburger grigliato da Fast Food Shkreli',
      'menu.title': 'Il Menu.',
      'menu.sub': 'Tutto ciò che prepariamo ogni giorno in Piazza 2 Prilli, al momento.',
      'menu.c1.title': 'Crêpe con banana & fragole',
      'menu.c1.desc': 'Crêpe calda arrotolata, con banana fresca, fragole e cioccolato fuso. Il dolce perfetto dopo ogni pasto.',
      'menu.c1.tag': 'Dolce',
      'menu.c1.alt': 'Crêpe con banana e fragole',
      'menu.c2.title': 'Souvlaki aperto',
      'menu.c2.desc': 'Carne alla griglia servita nel piatto su piadina, con insalata di cavolo rosso, carote, sottaceti e ketchup a parte.',
      'menu.c2.tag': 'Nel piatto',
      'menu.c2.alt': 'Souvlaki aperto',
      'menu.c3.title': 'Souvlaki chiuso',
      'menu.c3.desc': 'Avvolto nella piadina e farcito con carne, patatine fritte, insalata fresca e le nostre salse. Da mangiare al volo.',
      'menu.c3.tag': 'Da asporto',
      'menu.c3.alt': 'Souvlaki chiuso',
      'menu.c4.title': 'Ordini confezionati',
      'menu.c4.desc': 'Confezioniamo ogni ordine con cura perché ti arrivi caldo. Consegniamo con Wolt, Delivo e NjiKlik.',
      'menu.c4.alt': 'Ordini confezionati per la consegna',
      'menu.full': 'Vedi il menu completo',
      'cta.title': 'Trovateci <span class="accent">qui.</span>',
      'cta.text': 'Piazza 2 Prilli, Shkodër — aperti ogni giorno. Venite con gli amici, venite da soli, venite affamati.',
      'cta.btn': 'Vedi sulla mappa',
      'footer.address': 'Piazza 2 Prilli, Shkodër',
      'footer.credit': 'Creato da <a href="https://bunatech.dev/" target="_blank">BunaTech</a>',
      'call.label': 'Chiama ora'
    }
  };

  /* ---------- DIZAJNI I ZGJEDHËSIT TË GJUHËS ---------- */
  var css = [
    '.lang-switch{ position:relative; font-family:"Work Sans", sans-serif; }',
    '.lang-btn{',
    '  display:flex; align-items:center; gap:7px;',
    '  background:transparent; color:var(--ink);',
    '  border:1.5px solid var(--ink); border-radius:999px;',
    '  padding:8px 14px; font:inherit; font-size:12px; font-weight:600;',
    '  letter-spacing:0.1em; text-transform:uppercase; cursor:pointer;',
    '  transition:background .2s ease, color .2s ease;',
    '}',
    '.lang-btn:hover, .lang-switch.open .lang-btn{ background:var(--ink); color:var(--paper); }',
    '.lang-btn svg{ width:14px; height:14px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }',
    '.lang-btn .caret{ width:10px; height:10px; transition:transform .2s ease; }',
    '.lang-switch.open .caret{ transform:rotate(180deg); }',
    '.lang-menu{',
    '  position:absolute; top:calc(100% + 10px); right:0; min-width:160px;',
    '  background:var(--card); border-radius:14px; padding:6px;',
    '  box-shadow:0 18px 40px rgba(32,26,21,0.16); border:1px solid var(--line);',
    '  list-style:none; opacity:0; visibility:hidden; transform:translateY(-6px);',
    '  transition:all .2s ease; z-index:200;',
    '}',
    '.lang-switch.open .lang-menu{ opacity:1; visibility:visible; transform:translateY(0); }',
    '.lang-menu li button{',
    '  width:100%; display:flex; align-items:center; justify-content:space-between; gap:12px;',
    '  background:transparent; border:0; border-radius:9px; padding:10px 12px;',
    '  font:inherit; font-size:14px; color:var(--ink); cursor:pointer; text-align:left;',
    '  transition:background .15s ease;',
    '}',
    '.lang-menu li button:hover{ background:rgba(228,87,46,0.08); }',
    '.lang-menu li button .code{ font-size:11px; font-weight:700; letter-spacing:0.1em; color:var(--muted); }',
    '.lang-menu li button.active{ color:var(--ember); font-weight:600; }',
    '.lang-menu li button.active .code{ color:var(--ember); }',
    '@media (max-width:420px){ .lang-btn{ padding:7px 11px; } .nav-cta{ padding:7px 14px; } .nav-right{ gap:8px; } }'
  ].join('\n');

  function injectStyle() {
    var s = document.createElement('style');
    s.id = 'lang-style';
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* ---------- LOGJIKA ---------- */
  var current = DEFAULT_LANG;

  function getSaved() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v && T[v]) return v;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function save(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function applyLang(lang) {
    if (!T[lang]) lang = DEFAULT_LANG;
    current = lang;
    var dict = T[lang];

    document.documentElement.setAttribute('lang', lang);
    if (dict['doc.title']) document.title = dict['doc.title'];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      if (dict[k] !== undefined) el.setAttribute('alt', dict[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });

    var codeEl = document.getElementById('langCurrent');
    if (codeEl) codeEl.textContent = LANGS[lang].code;
    document.querySelectorAll('.lang-menu button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
  }

  function buildSwitcher() {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var cta = nav.querySelector('.nav-cta');

    var wrap = document.createElement('div');
    wrap.className = 'nav-right';
    if (cta) {
      cta.parentNode.insertBefore(wrap, cta);
      wrap.appendChild(cta);
    } else {
      nav.appendChild(wrap);
    }

    var sw = document.createElement('div');
    sw.className = 'lang-switch';

    var items = Object.keys(LANGS).map(function (k) {
      return '<li><button type="button" data-lang="' + k + '">' +
             '<span>' + LANGS[k].label + '</span><span class="code">' + LANGS[k].code + '</span></button></li>';
    }).join('');

    sw.innerHTML =
      '<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language">' +
        '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>' +
        '<span id="langCurrent">' + LANGS[current].code + '</span>' +
        '<svg class="caret" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>' +
      '</button>' +
      '<ul class="lang-menu" role="menu">' + items + '</ul>';

    wrap.insertBefore(sw, wrap.firstChild);

    var btn = sw.querySelector('.lang-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = sw.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    sw.querySelectorAll('.lang-menu button').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-lang');
        applyLang(lang);
        save(lang);
        sw.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!sw.contains(e.target)) {
        sw.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        sw.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function init() {
    injectStyle();
    current = getSaved();
    buildSwitcher();
    applyLang(current);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
