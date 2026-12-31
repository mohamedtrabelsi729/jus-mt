'use strict';

(() => {
  const $ = (selector, host = document) => host.querySelector(selector);
  const $$ = (selector, host = document) => [...host.querySelectorAll(selector)];
  const icon = name => '<svg aria-hidden="true" class="icon"><use href="#i-' + name + '"/></svg>';
  const photo = name => 'assets/' + name + '.webp';
  const root = document.documentElement;
  const STORAGE_LANG = 'jus-mt-lang';
  const STORAGE_BASKET = 'jus-mt-basket-v1';
  const UNIT = { ar: 'د.ت', fr: 'DT', en: 'TND' };

  // Prices are in millimes (one Tunisian dinar = 1000 millimes).
  const flavours = [
    {
      id: 'pomegranate', cents: 7000,
      colours: ['#5b091f', '#b00738', '#ffeded', '#ffb6c6', '#d51646'],
      art: ['pome', 'slice', 'seed', 'petal', 'leaf', 'rose'], tilt: -9,
      word: { ar: 'رمّــــان', fr: 'Grenade', en: 'Pomegranate' },
      name: { ar: 'رمّان وورد', fr: 'Grenade & eau de rose', en: 'Pomegranate & rose' },
      description: {
        ar: 'رمّان طازة، شويّة ماء ورد وفقاعات خفيفة. حموضة تفيّقك وريحة تفرّح.',
        fr: "Grenade fraîche, trait d'eau de rose et bulles légères. L'acidité réveille, le parfum rafraîchit.",
        en: 'Fresh pomegranate, a drop of rose water and light bubbles. Tart, fresh and full of perfume.',
      },
      ingredients: {
        ar: 'رمّان، ماء ورد، ماء فوّار',
        fr: 'Grenade, eau de rose, eau pétillante',
        en: 'Pomegranate, rose water, sparkling water',
      },
    },
    {
      id: 'lime', cents: 5500,
      colours: ['#153e26', '#146537', '#f1f9dc', '#bcdf83', '#68b933'],
      art: ['wheel', 'wedge', 'mint-leaf', 'zest', 'mint-leaf', 'mint'], tilt: 8,
      word: { ar: 'ليمـــون', fr: 'Citron', en: 'Lime' },
      name: { ar: 'ليمون بالنعنع', fr: 'Citron & menthe', en: 'Lime & mint' },
      description: {
        ar: 'ليمون أخضر معصور مع ورق نعنع مدقوق وثلج مجروش. كيف ما تعملو في الدار، أما بفقاعات.',
        fr: 'Citron vert pressé, menthe pilée et glace pilée. Comme à la maison, mais avec des bulles.',
        en: 'Squeezed lime, crushed mint and crushed ice. Like at home, but with bubbles.',
      },
      ingredients: {
        ar: 'ليمون أخضر، نعناع، ماء فوّار',
        fr: 'Citron vert, menthe, eau pétillante',
        en: 'Lime, mint, sparkling water',
      },
    },
    {
      id: 'mango', cents: 7500,
      colours: ['#652607', '#b14108', '#fff3ce', '#ffcb5c', '#f99206'],
      art: ['cheek', 'passion', 'cube', 'cube', 'leaf', 'passion'], tilt: -7,
      word: { ar: 'مانــجا', fr: 'Mangue', en: 'Mango' },
      name: { ar: 'مانجا وباشن فروت', fr: 'Mangue & passion', en: 'Mango & passion fruit' },
      description: {
        ar: 'لبّ مانجا حلو مع حبّات باشن فروت حامضة شويّة. أوّلو مخملي وآخرو مقرمش.',
        fr: 'Mangue sucrée et grains de fruit de la passion un peu acides. Velouté puis croquant.',
        en: 'Sweet mango and slightly tart passion fruit seeds. Velvety, then crunchy.',
      },
      ingredients: {
        ar: 'مانجا، باشن فروت، ماء فوّار',
        fr: 'Mangue, fruit de la passion, eau pétillante',
        en: 'Mango, passion fruit, sparkling water',
      },
    },
    {
      id: 'berry', cents: 6500,
      colours: ['#370d53', '#61248b', '#f4eaff', '#d3acf6', '#8239b5'],
      art: ['pair', 'mulberry', 'mulberry', 'leaf', 'leaf', 'basil'], tilt: 9,
      word: { ar: 'تـــــوت', fr: 'Mûre', en: 'Blackberry' },
      name: { ar: 'توت وريحان', fr: 'Mûre & basilic', en: 'Blackberry & basil' },
      description: {
        ar: 'توت غامق مهروس مع ورق ريحان طازة. طعم حلو وحامض يبقى معاك لآخر رشفة.',
        fr: "Mûres écrasées et basilic frais. Un goût sucré-acide jusqu'à la dernière gorgée.",
        en: 'Crushed blackberries and fresh basil. Sweet and tart to the last sip.',
      },
      ingredients: {
        ar: 'توت، ريحان، ماء فوّار',
        fr: 'Mûre, basilic, eau pétillante',
        en: 'Blackberry, basil, sparkling water',
      },
    },
    {
      id: 'strawberry', cents: 6500,
      colours: ['#70102f', '#d61f55', '#ffedf3', '#ffb8cc', '#f0356b'],
      art: ['strawberry-single', 'strawberry-two', 'petal', 'leaf', 'leaf', 'mint-leaf'], tilt: -8,
      word: { ar: 'فراولة', fr: 'Fraise', en: 'Strawberry' },
      name: { ar: 'فراولة بماء الورد', fr: 'Fraise & eau de rose', en: 'Strawberry & rose water' },
      description: {
        ar: 'فراولة طازة مع شويّة ماء ورد وفقاعات خفيفة. حلاوة خفيفة وريحة تفرّح.',
        fr: "Fraises fraîches, un trait d'eau de rose et des bulles légères. Doux et parfumé.",
        en: 'Fresh strawberries, a drop of rose water and light bubbles. Sweet and fragrant.',
      },
      ingredients: {
        ar: 'فراولة، ماء ورد، ماء فوّار',
        fr: 'Fraise, eau de rose, eau pétillante',
        en: 'Strawberry, rose water, sparkling water',
      },
    },
    {
      id: 'blueberry', cents: 7000,
      colours: ['#1a1147', '#3a2fb8', '#efeeff', '#c1c0ff', '#5a4fe0'],
      art: ['blueberry-cluster', 'blueberry-single', 'leaf', 'mint-leaf', 'leaf', 'mint-leaf'], tilt: 7,
      word: { ar: 'توت أزرق', fr: 'Myrtille', en: 'Blueberry' },
      name: { ar: 'توت أزرق ونعنع', fr: 'Myrtille & menthe', en: 'Blueberry & mint' },
      description: {
        ar: 'توت أزرق حلو مع ورق نعنع طازة وفقاعات خفيفة. طعم خفيف ومنعّش.',
        fr: 'Myrtilles sucrées, menthe fraîche et bulles légères. Doux et rafraîchissant.',
        en: 'Sweet blueberries, fresh mint and light bubbles. Mild and refreshing.',
      },
      ingredients: {
        ar: 'توت أزرق، نعناع، ماء فوّار',
        fr: 'Myrtille, menthe, eau pétillante',
        en: 'Blueberry, mint, sparkling water',
      },
    },
    {
      id: 'kiwi', cents: 6500,
      colours: ['#2c4a0c', '#5f8f14', '#f4fbe3', '#cfe6a0', '#8dbb2a'],
      art: ['kiwi-slice-real', 'kiwi-slice-real', 'leaf', 'mint-leaf', 'leaf', 'mint-leaf'], tilt: -6,
      word: { ar: 'كيوي', fr: 'Kiwi', en: 'Kiwi' },
      name: { ar: 'كيوي بالنعنع', fr: 'Kiwi & menthe', en: 'Kiwi & mint' },
      description: {
        ar: 'كيوي أخضر معصور مع نعناع طازة وثلج مجروش. حامض شويّة ومنعّش.',
        fr: 'Kiwi pressé, menthe fraîche et glace pilée. Un peu acidulé et très frais.',
        en: 'Pressed kiwi, fresh mint and crushed ice. A little tart and very fresh.',
      },
      ingredients: {
        ar: 'كيوي، نعناع، ماء فوّار',
        fr: 'Kiwi, menthe, eau pétillante',
        en: 'Kiwi, mint, sparkling water',
      },
    },
    {
      id: 'raspberry', cents: 7500,
      colours: ['#5c0b2e', '#c21a55', '#ffeef4', '#ffb3cb', '#e83a72'],
      art: ['raspberry-cluster', 'raspberry-single', 'passion', 'petal', 'leaf', 'mint-leaf'], tilt: 9,
      word: { ar: 'فرامبواز', fr: 'Framboise', en: 'Raspberry' },
      name: { ar: 'فرامبواز وباشن فروت', fr: 'Framboise & passion', en: 'Raspberry & passion fruit' },
      description: {
        ar: 'فرامبواز حامض شويّة مع حبّات باشن فروت. أوّلو ناعم وآخرو مقرمش.',
        fr: 'Framboises légèrement acidulées et grains de fruit de la passion. Doux puis croquant.',
        en: 'Slightly tart raspberries and passion fruit seeds. Smooth, then crunchy.',
      },
      ingredients: {
        ar: 'فرامبواز، باشن فروت، ماء فوّار',
        fr: 'Framboise, fruit de la passion, eau pétillante',
        en: 'Raspberry, passion fruit, sparkling water',
      },
    },
  ];

  const TEXT = {
    ar: {
      dir: 'rtl',
      title: 'JUS MT | عصائر فوّارة من تونس',
      description: 'رمّان وورد، ليمون ونعنع، مانجا وباشن فروت، ولا توت وريحان. اختار نكهتك وجرّب كاسك مع JUS MT من تونس.',
      sep: '، ',
      sizes: ['عادي 350 مل', 'كبير 500 مل'],
      sugar: ['بدون سكر', 'سكر خفيف', 'سكر عادي'],
      ice: ['بدون ثلج', 'ثلج خفيف', 'ثلج عادي'],
      ui: {
        skip: 'تعدّى للمنيو',
        heroAria: 'نكهات JUS MT',
        brandHome: 'JUS MT، الرئيسية',
        mainNavAria: 'التنقّل الرئيسي',
        navHome: 'الرئيسية',
        navMenu: 'المنيو',
        navStory: 'حكايتنا',
        chooseFlavour: 'اختار نكهة',
        nextFlavour: 'النكهة اللي بعد',
        prevFlavour: 'النكهة اللي قبل',
        scroll: 'شوف المنيو',
        menuTitle: 'المنيو',
        storyTitle: 'حكايتنا',
        storyP1: 'بدا JUS MT من طاولة صغيرة في سيدي بوسعيد، بكاس ليمون بالنعنع وريحة البحر. كل واحد فينا كان يزيد حاجة على كاسو: شويّة توت، قطرة ماء ورد، ولا ورقتين ريحان.',
        storyP2: 'جرّبنا خلطات لين وقفنا على أربع نكهات. خلّينا لك آخر لمسة: إنت اللي تختار الحلاوة والثلج والحجم.',
        surprise: 'اختارلي نكهة',
        place: 'تونس، تونس',
        toTop: 'لفوق',
        navDialogAria: 'القائمة',
        close: 'إغلاق',
        openNav: 'افتح القائمة',
        browseAria: 'تصفّح الموقع',
        langAria: 'اللغة',
        size: 'الحجم',
        sizeNormal: 'عادي',
        sizeNormalMl: '350 مل',
        sizeLarge: 'كبير',
        sizeLargeMl: '500 مل',
        sugar: 'السكر',
        ice: 'الثلج',
        none: 'بدون',
        light: 'خفيف',
        normal: 'عادي',
        moreQty: 'زيادة الكمية',
        lessQty: 'تقليل الكمية',
        addCart: 'زيد للسلّة',
        limitReached: 'وصلت للحدّ',
        basketTitle: 'سلّتي',
        total: 'المجموع',
        copyOrder: 'انسخ الطلب',
        copyManualAria: 'نص الطلب للنسخ',
        note: 'طلب تجريبي. تنجّم تنسخ التفاصيل من غير ما تخلّص ولا تبعث الطلب.',
        keep: 'كمّل تصفّح المنيو',
        keepEmpty: 'اختار أول كاس',
        empty: 'لسّا سلّتك فارغة',
        noscript: 'فعّل الجافاسكريبت باش تبدّل النكهات وتجهّز كاسك.',
        copied: 'نسخنا تفاصيل الطلب. ما تبعث شي.',
        copyFallback: 'حدّد النص وانسخو من هنا.',
        summaryTitle: 'طلبي من JUS MT',
        summaryTotal: 'المجموع ',
        prepare: 'جهّز ',
        orderNow: 'جهّز كاسك',
        orderNowAria: 'جهّز كاسك، ',
        cart: 'سلّتي',
        cartAria: 'سلّتي، عدد المشروبات {n}',
        sound: 'الصوت',
        soundOn: 'كتم الصوت',
        soundOff: 'شغّل الصوت',
        moreItem: 'زيد كمية ',
        lessItem: 'نقّص كمية ',
        removeItem: 'احذف ',
      },
    },
    fr: {
      dir: 'ltr',
      title: 'JUS MT | Jus pétillants de Tunis',
      description: 'Grenade et eau de rose, citron et menthe, mangue et fruit de la passion, ou mûre et basilic. Choisis ta saveur et prépare ton verre avec JUS MT, à Tunis.',
      sep: ', ',
      sizes: ['Normal 350 ml', 'Grand 500 ml'],
      sugar: ['Sans sucre', 'Sucre léger', 'Sucre normal'],
      ice: ['Sans glace', 'Glace légère', 'Glace normale'],
      ui: {
        skip: 'Aller au menu',
        heroAria: 'Saveurs JUS MT',
        brandHome: 'JUS MT, accueil',
        mainNavAria: 'Navigation principale',
        navHome: 'Accueil',
        navMenu: 'Menu',
        navStory: 'Notre histoire',
        chooseFlavour: 'Choisir une saveur',
        nextFlavour: 'Saveur suivante',
        prevFlavour: 'Saveur précédente',
        scroll: 'Voir le menu',
        menuTitle: 'Le menu',
        storyTitle: 'Notre histoire',
        storyP1: "JUS MT a commencé sur une petite table à Sidi Bou Saïd, avec un verre de citron à la menthe et l'odeur de la mer. Chacun ajoutait quelque chose à son verre : quelques mûres, une goutte d'eau de rose ou deux feuilles de basilic.",
        storyP2: "Nous avons testé des mélanges jusqu'à garder quatre saveurs. On te laisse la touche finale : tu choisis le sucre, la glace et la taille.",
        surprise: 'Choisis pour moi',
        place: 'Tunis, Tunisie',
        toTop: 'Haut',
        navDialogAria: 'Menu',
        close: 'Fermer',
        openNav: 'Ouvrir le menu',
        browseAria: 'Parcourir le site',
        langAria: 'Langue',
        size: 'Taille',
        sizeNormal: 'Normal',
        sizeNormalMl: '350 ml',
        sizeLarge: 'Grand',
        sizeLargeMl: '500 ml',
        sugar: 'Sucre',
        ice: 'Glace',
        none: 'Sans',
        light: 'Léger',
        normal: 'Normal',
        moreQty: 'Augmenter la quantité',
        lessQty: 'Diminuer la quantité',
        addCart: 'Ajouter au panier',
        limitReached: 'Limite atteinte',
        basketTitle: 'Mon panier',
        total: 'Total',
        copyOrder: 'Copier la commande',
        copyManualAria: 'Texte de la commande à copier',
        note: 'Commande de démonstration. Tu peux copier les détails sans payer ni envoyer la commande.',
        keep: 'Continuer le menu',
        keepEmpty: 'Choisis ton premier verre',
        empty: 'Ton panier est encore vide',
        noscript: 'Active JavaScript pour changer les saveurs et préparer ton verre.',
        copied: "Détails copiés. Rien n'a été envoyé.",
        copyFallback: 'Sélectionne le texte et copie-le ici.',
        summaryTitle: 'Ma commande JUS MT',
        summaryTotal: 'Total ',
        prepare: 'Préparer ',
        orderNow: 'Prépare ton verre',
        orderNowAria: 'Prépare ton verre : ',
        cart: 'Panier',
        cartAria: 'Panier, nombre de boissons : {n}',
        sound: 'Son',
        soundOn: 'Couper le son',
        soundOff: 'Activer le son',
        moreItem: 'Augmenter la quantité de ',
        lessItem: 'Diminuer la quantité de ',
        removeItem: 'Supprimer ',
      },
    },
    en: {
      dir: 'ltr',
      title: 'JUS MT | Sparkling juices from Tunis',
      description: 'Pomegranate and rose water, lime and mint, mango and passion fruit, or blackberry and basil. Pick your flavour and make your glass with JUS MT from Tunis.',
      sep: ', ',
      sizes: ['Regular 350 ml', 'Large 500 ml'],
      sugar: ['No sugar', 'Light sugar', 'Regular sugar'],
      ice: ['No ice', 'Light ice', 'Regular ice'],
      ui: {
        skip: 'Skip to menu',
        heroAria: 'JUS MT flavours',
        brandHome: 'JUS MT, home',
        mainNavAria: 'Main navigation',
        navHome: 'Home',
        navMenu: 'Menu',
        navStory: 'Our story',
        chooseFlavour: 'Choose a flavour',
        nextFlavour: 'Next flavour',
        prevFlavour: 'Previous flavour',
        scroll: 'See the menu',
        menuTitle: 'Menu',
        storyTitle: 'Our story',
        storyP1: 'JUS MT started at a small table in Sidi Bou Saïd, with a glass of mint lemonade and the smell of the sea. Each of us added something to their glass: a few berries, a drop of rose water or two basil leaves.',
        storyP2: 'We tried mixes until we kept four flavours. We leave you the last touch: you choose the sugar, the ice and the size.',
        surprise: 'Pick for me',
        place: 'Tunis, Tunisia',
        toTop: 'Top',
        navDialogAria: 'Menu',
        close: 'Close',
        openNav: 'Open menu',
        browseAria: 'Browse the site',
        langAria: 'Language',
        size: 'Size',
        sizeNormal: 'Regular',
        sizeNormalMl: '350 ml',
        sizeLarge: 'Large',
        sizeLargeMl: '500 ml',
        sugar: 'Sugar',
        ice: 'Ice',
        none: 'None',
        light: 'Light',
        normal: 'Regular',
        moreQty: 'Increase quantity',
        lessQty: 'Decrease quantity',
        addCart: 'Add to cart',
        limitReached: 'Limit reached',
        basketTitle: 'My cart',
        total: 'Total',
        copyOrder: 'Copy the order',
        copyManualAria: 'Order text to copy',
        note: 'Demo order. You can copy the details without paying or sending the order.',
        keep: 'Keep browsing the menu',
        keepEmpty: 'Pick your first glass',
        empty: 'Your cart is still empty',
        noscript: 'Turn on JavaScript to switch flavours and prepare your glass.',
        copied: 'Order details copied. Nothing was sent.',
        copyFallback: 'Select the text and copy it here.',
        summaryTitle: 'My JUS MT order',
        summaryTotal: 'Total ',
        prepare: 'Prepare ',
        orderNow: 'Make your glass',
        orderNowAria: 'Make your glass: ',
        cart: 'Cart',
        cartAria: 'Cart, number of drinks: {n}',
        sound: 'Sound',
        soundOn: 'Mute sound',
        soundOff: 'Turn on sound',
        moreItem: 'Increase quantity of ',
        lessItem: 'Decrease quantity of ',
        removeItem: 'Remove ',
      },
    },
  };

  let lang = 'ar';
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved && TEXT[saved]) lang = saved;
  } catch { /* Keep Arabic when storage is blocked. */ }

  const t = key => TEXT[lang].ui[key];
  const decimal = cents => {
    const value = (cents / 1000).toFixed(3);
    return lang === 'fr' ? value.replace('.', ',') : value;
  };
  const price = cents => '<bdi>' + decimal(cents) + '</bdi> ' + UNIT[lang];
  const plainPrice = cents => decimal(cents) + ' ' + UNIT[lang];

  const hero = $('.hero');
  const track = $('.journey');
  const word = $('.flavour-word');
  const glass = $('.glass');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const count = flavours.length;
  hero.classList.toggle('many', count > 4);
  track.style.setProperty('--steps', count - 1);
  const wrap = i => (i % count + count) % count;
  function palette(el, flavour) {
    ['ink', 'type', 'sky', 'floor', 'juice'].forEach((v, i) => el.style.setProperty('--' + v, flavour.colours[i]));
  }
  function animate(el, frames, duration, delay = 0, easing = 'cubic-bezier(.17,.8,.25,1)') {
    if (reduced.matches || !el.animate) return;
    el.animate(frames, { duration, delay, easing, fill: 'backwards' });
  }

  // Each layer has its own two compositions and its own distance from the camera.
  // [ingredient, desktop x/y/width, phone x/y/width, rotation, depth, defocus]
  const layers = [
    [0,  86.7, 23.4, 11.8, 86, 18, 19,    20, 1.6, 0],
    [1,  23.5, 53,   9.3,  17, 60, 16,   -27, 2, 0],
    [2,  93,   45,   2.3,  95, 44, 4.7,   33, 1.6, .3],
    [2,  91,   51,   1.4,  89, 50, 2.7,  -38, 1, 0],
    [2,  31,   19,   2,    21, 16, 4.6,   45, 1, 0],
    [2,  35,   23.5, 1.2,  27, 20, 2.5,  -29, .65, 0],
    [3,  10.6, 20.2, 6.1,  10, 24, 11,    51, 2.2, 1],
    [4,  67.5, 55,   5.2,  83, 62, 12,    87, 1.8, .2],
    [4,  36.5, 68,   5.2,  24, 75, 9,     35, .9, 0],
    [5,   1,   63,   9,    -2, 82, 19,   -26, 2.7, 3.6],
    ['ice', 68, 18.5, 4.1,  69, 13, 7.5,   24, .7, .65],
    ['ice', 31.6, 38, 5.6,  22, 42, 9,     48, 1.3, .25],
    [3,  62.6, 78,   4.1,  77, 81, 8.5, -121, 1.45, .22],
    [2,  27,   59,   1.5,  11, 67, 3,     10, 1.4, .1],
    [2,  66,   31.2, 1.6,  74, 33, 3,     39, 1.75, 0],
    [4,  97.9, 13.5, 7.6,  99,  2, 0,   -119, 2.6, 3],
  ];

  const garnishes = layers.map(([asset, x, y, w, u, v, s, a, depth, blur], i) => {
    const el = document.createElement('div');
    el.className = 'garnish';
    el.style.cssText = `--x:${x}%;--y:${y}%;--size:${w}vw;--height-limit:${w * 1.92}svh;
      --u:${u}%;--v:${v}%;--small:${s}vw;--angle:${a}deg;--z:${depth > 1.3 ? 4 : 2};
      --blur:${blur}px;--period:${3.1 + (i * 1.67) % 3.2}s;--delay:${-i * .87}s`;
    el.innerHTML = '<i><img alt="" draggable="false"></i>';
    $('.garnishes').append(el);
    return { el, asset, img: $('img', el), depth };
  });

  const tastes = flavours.map((flavour, index) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'taste';
    thumb.style.setProperty('--tint', flavour.colours[2]);
    thumb.innerHTML = `<img src="${photo(flavour.art[0])}" alt="">`;
    thumb.onclick = () => jump(index);
    $('.tastes').append(thumb);
    return thumb;
  });

  const menuItems = flavours.map((flavour, index) => {
    const item = document.createElement('button');
    item.className = 'menu-drink';
    item.type = 'button';
    item.setAttribute('aria-haspopup', 'dialog');
    item.onclick = () => configure(index);
    $('.menu-items').append(item);
    return item;
  });

  function fillMenuItem(index) {
    const item = menuItems[index];
    const flavour = flavours[index];
    item.setAttribute('aria-label', t('prepare') + flavour.name[lang]);
    palette(item, flavour);
    item.innerHTML = `<span class="menu-art">
      <img loading="lazy" class="mini-garnish" src="${photo(flavour.art[1])}" alt="">
      <img loading="lazy" class="mini-glass" src="${photo(flavour.id)}" alt="">
      <img loading="lazy" class="mini-herb" src="${photo(flavour.art[index === 2 ? 2 : 5])}" alt="">
    </span><span class="menu-label">${flavour.name[lang]}</span>
    <span class="menu-foot"><span class="price">${price(flavour.cents)}</span><span class="round">${icon('plus')}</span></span>`;
  }

  // Centre the visible glyphs. Arabic is elongated only after the display font has loaded.
  const measure = document.createElement('canvas').getContext('2d');
  let current = 0;
  let requested = 0;
  let changing = false;
  function fitWord() {
    const flavour = flavours[current];
    const display = document.fonts.check('240px Lalezar', 'JUS');
    const str = flavour.word[lang];
    word.textContent = lang === 'ar' && !display ? str.replaceAll('ـ', '') : str;
    measure.font = getComputedStyle(word).fontSize + ' ' + getComputedStyle(word).fontFamily;
    const metrics = measure.measureText(word.textContent);
    const box = word.parentElement;
    const w = metrics.actualBoundingBoxRight + metrics.actualBoundingBoxLeft || metrics.width;
    const h = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent || 240;
    const shift = (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent -
      metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent) / 2;
    let sx = box.clientWidth / w;
    let sy = box.clientHeight / h;
    const marginTop = Number.isFinite(shift) ? shift * box.clientHeight / h : 0;
    if (lang !== 'ar') {
      // Latin words keep their proportions. On desktop they stay short so they never cover the drink title.
      const desktop = matchMedia('(min-width: 801px) and (min-aspect-ratio: 1/1)').matches;
      let scale = Math.min(sx, sy, desktop ? box.clientHeight * .66 / (h * 1.1) : sy);
      if (desktop) {
        // The letters end about 0.29 line-heights below the centre of the word box: keep them above the title.
        const boxRect = box.getBoundingClientRect();
        const centre = boxRect.top + boxRect.height / 2 + marginTop;
        const room = $('.choice').getBoundingClientRect().top - 14 - centre;
        scale = Math.min(scale, room / 70);
      }
      sx = Math.max(.2, scale);
      sy = sx;
    }
    word.style.setProperty('--sx', sx);
    word.style.setProperty('--sy', sy);
    word.style.marginTop = marginTop + 'px';
  }
  function show(index) {
    current = index;
    const flavour = flavours[index];
    hero.dataset.drink = flavour.id;
    palette(hero, flavour);
    $('meta[name="theme-color"]').content = flavour.colours[2];
    hero.style.setProperty('--tilt', flavour.tilt + 'deg');
    glass.src = photo(flavour.id);
    for (const { asset, img } of garnishes) {
      img.src = photo(typeof asset === 'string' ? asset : flavour.art[asset]);
    }
    $('h1').textContent = flavour.name[lang];
    $('.drink-info p').textContent = flavour.description[lang];
    $('.hero-price').innerHTML = price(flavour.cents);
    fitWord();
    tastes.forEach((el, i) => {
      el.setAttribute('aria-label', flavours[i].name[lang]);
      el.title = flavours[i].name[lang];
      el.setAttribute('aria-pressed', String(i === index));
    });
    $('.meter strong').textContent = String(index + 1).padStart(2, '0');
    $('.meter span').textContent = String(count).padStart(2, '0');
    $('.meter i').style.width = 100 * (index + 1) / count + '%';
    $('.order-now').setAttribute('aria-label', t('orderNowAria') + flavour.name[lang]);
  }
  function arrive(direction, initial = false) {
    if (reduced.matches) return;
    const start = initial ? 0 : 50;
    pour.start(flavours[current], start + 125);
    animate($('.glass-motion'), [
      { opacity: 0, transform: `translate3d(${8 * direction}%,27%,0) rotate(${-22 * direction}deg) scale(.7)` },
      { opacity: 1, transform: `translateY(-2%) rotate(${flavours[current].tilt + direction * 3}deg) scale(1.025)`, offset: .68 },
      { opacity: 1, transform: 'rotate(var(--tilt))' },
    ], 890, start);
    animate($('.word-frame'), [{ opacity: 0, transform: 'translateY(12%) scale(.8) rotate(-5deg)' }, { opacity: 1, transform: 'rotate(-2deg)' }], 770, start + 45);
    garnishes.forEach(({ el }, i) => {
      const dx = (50 - layers[i][1]) * .66;
      const dy = (43 - layers[i][2]) * .57;
      animate(el, [
        { opacity: 0, transform: `translate(${dx}vw,${dy}vh) rotate(${direction * (i % 2 ? -73 : 92)}deg) scale(.25)` },
        { opacity: 1, offset: .45 }, { opacity: 1, transform: 'none' },
      ], 790 + i % 5 * 61, start + i % 4 * 45, 'cubic-bezier(.12,.72,.13,1.05)');
    });
    [$('h1'), $('.drink-info p'), $('.order-line')].forEach((el, i) => {
      animate(el, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], 470, start + 140 + i * 72);
    });
  }
  const pour = new Pour($('.pour'), glass);
  const wipe = new LiquidWipe($('.splash'));
  function switchTo(index, direction = 1) {
    requested = wrap(index);
    if (changing || requested === current) return;
    if (reduced.matches || hero.getBoundingClientRect().bottom <= 0) {
      show(requested);
      return;
    }
    changing = true;
    const dest = requested;
    sound('pour');
    wipe.run(flavours[dest].colours, direction, () => {
      show(dest);
      arrive(direction);
    }, () => {
      changing = false;
      if (requested !== current) switchTo(requested, Math.sign(requested - current));
    });
  }

  const distance = () => track.offsetHeight - hero.offsetHeight;
  function jump(index, dir = Math.sign(index - requested) || 1, fromStory = false) {
    const target = wrap(index);
    if (distance() || fromStory || window.scrollY > 0) {
      window.scrollTo({ top: distance() * target / (count - 1), behavior: 'instant' });
    }
    switchTo(target, dir);
  }
  function syncScroll() {
    const travel = distance();
    if (travel > 0 && scrollY < track.offsetHeight) {
      const idx = Math.min(count - 1, Math.max(0, Math.round(scrollY / travel * (count - 1))));
      if (idx !== requested) switchTo(idx, Math.sign(idx - requested));
    }
  }
  $('.next').onclick = () => jump(requested + 1, 1);
  $('.previous').onclick = () => jump(requested - 1, -1);
  $('.surprise').onclick = () => jump(current + 1 + Math.floor(Math.random() * (count - 1)), 1, true);
  $('.order-now').onclick = () => configure(current);
  window.addEventListener('scroll', syncScroll, { passive: true });
  window.addEventListener('keydown', e => {
    if ($('dialog[open]') || e.ctrlKey || e.altKey || e.metaKey || hero.getBoundingClientRect().bottom < innerHeight / 2) return;
    const step = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
    if (step) {
      e.preventDefault();
      if (!e.repeat) jump(requested + step, step);
    }
  });
  let drag;
  hero.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest('button, a')) return;
    drag = [e.clientX, e.clientY];
    hero.setPointerCapture(e.pointerId);
  });
  hero.addEventListener('pointerup', e => {
    if (!e.isPrimary || !drag) return;
    const dx = e.clientX - drag[0];
    const dy = e.clientY - drag[1];
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.25)) jump(requested + Math.sign(dx), Math.sign(dx));
    drag = null;
  });
  hero.addEventListener('pointercancel', () => drag = null);
  let tiltX = 0, tiltY = 0, px = 0, py = 0, rafId = 0;
  function drift() {
    px += (tiltX - px) * .11;
    py += (tiltY - py) * .11;
    garnishes.forEach(({ el, depth }) => {
      el.style.translate = `calc(-50% + ${px * depth}px) calc(-50% + ${py * depth}px)`;
    });
    $('.glass-anchor').style.translate = `${px * .4}px ${py * .4}px`;
    word.style.translate = `${-px * .3}px ${-py * .3}px`;
    rafId = Math.abs(tiltX - px) + Math.abs(tiltY - py) > .06 ? requestAnimationFrame(drift) : 0;
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || reduced.matches) return;
    tiltX = (e.clientX / innerWidth - .5) * 18;
    tiltY = (e.clientY / innerHeight - .5) * 16;
    if (!rafId) rafId = requestAnimationFrame(drift);
  });
  hero.addEventListener('pointerleave', () => { tiltX = tiltY = 0; if (!rafId) rafId = requestAnimationFrame(drift); });
  const observer = new IntersectionObserver(entries => hero.classList.toggle('paused', !entries[0].isIntersecting));
  observer.observe(hero);
  new ResizeObserver(() => { fitWord(); syncScroll(); }).observe($('.word-frame'));
  document.fonts.ready.then(() => { fitWord(); arrive(1, true); });
  document.fonts.addEventListener('loadingdone', fitWord);
  window.addEventListener('load', () => {
    // Decode remaining glasses before the first scroll if bandwidth allows.
    if (navigator.connection?.saveData) return;
    for (const flavour of flavours.slice(1)) {
      const preload = new Image();
      preload.fetchPriority = 'low';
      preload.src = photo(flavour.id);
      preload.decode().catch(() => {});
    }
  });

  let context;
  const toggle = $('.sound');
  function updateSound() {
    const on = toggle.getAttribute('aria-pressed') === 'true';
    toggle.setAttribute('aria-label', t('sound'));
    toggle.title = on ? t('soundOn') : t('soundOff');
    toggle.innerHTML = icon(on ? 'sound' : 'silent');
  }
  toggle.onclick = () => {
    const on = toggle.getAttribute('aria-pressed') !== 'true';
    if (on) {
      try {
        context ??= new AudioContext();
        context.resume();
      } catch { toggle.hidden = true; return; }
    }
    toggle.setAttribute('aria-pressed', String(on));
    updateSound();
    sound('click');
  };
  function sound(mode) {
    if (!context || toggle.getAttribute('aria-pressed') !== 'true') return;
    const n = mode === 'pour' ? 9 : 2;
    for (let j = 0; j < n; j++) {
      const osc = context.createOscillator();
      const volume = context.createGain();
      const start = context.currentTime + j * .041;
      const pitch = mode === 'pour' ? 210 + Math.random() * 510 : 400 + j * 200;
      osc.frequency.setValueAtTime(pitch, start);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.7, start + .065);
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(.038, start + .008);
      volume.gain.exponentialRampToValueAtTime(.0001, start + .11);
      osc.connect(volume).connect(context.destination);
      osc.start(start); osc.stop(start + .12);
    }
  }

  // The sample shop stores only the options and quantities. Prices are in millimes.
  const basket = $('.basket');
  const custom = $('.custom');
  const nav = $('.navigation');
  const form = $('#configure');
  const note = $('.note');
  const fields = ['drink', 'size', 'sugar', 'ice'];
  const largeExtra = 1500;
  const maxQty = 99;
  let selected;
  let quantity = 1;
  const contents = readCart();

  function openPanel(dialog) {
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  $$('.panel').forEach(dialog => {
    $('.close', dialog).onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
  });
  $('.mobile-nav').onclick = () => openPanel(nav);
  $$('a', nav).forEach(a => a.onclick = () => nav.close());
  $$('.cart-pill').forEach(button => button.onclick = displayCart);
  $('.keep').onclick = () => {
    basket.close();
    $('#menu').scrollIntoView();
  };

  function configure(index) {
    form.reset();
    quantity = 1;
    selected = index;
    const flavour = flavours[index];
    palette(custom, flavour);
    $('.custom-preview img').src = photo(flavour.id + '-sm');
    $('#custom-title').textContent = flavour.name[lang];
    $('.custom-preview p').textContent = flavour.ingredients[lang];
    updateForm();
    openPanel(custom);
  }
  function readCart() {
    try {
      const rows = JSON.parse(localStorage.getItem(STORAGE_BASKET));
      if (!Array.isArray(rows)) return [];
      return rows.filter(item => item && fields.every((key, i) => Number.isInteger(item[key]) &&
        item[key] >= 0 && item[key] < [count, 2, 3, 3][i]) && Number.isInteger(item.qty) && item.qty > 0 && item.qty <= maxQty);
    } catch { return []; }
  }
  function updateCount() {
    const n = contents.reduce((sum, item) => sum + item.qty, 0);
    $$('[data-count]').forEach(el => el.textContent = n);
    $$('[data-cart]').forEach(el => el.setAttribute('aria-label', t('cartAria').replace('{n}', n)));
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_BASKET, JSON.stringify(contents)); } catch { /* Session only if storage is disabled. */ }
    updateCount();
  }
  const config = () => ({
    drink: selected, size: Number(form.elements.size.value), sugar: Number(form.elements.sugar.value),
    ice: Number(form.elements.ice.value), qty: quantity,
  });
  const cost = row => (flavours[row.drink].cents + row.size * largeExtra) * row.qty;
  const total = () => contents.reduce((sum, row) => sum + cost(row), 0);
  const findSame = item => contents.find(row => fields.every(key => item[key] === row[key]));
  const describe = row => [
    TEXT[lang].sizes[row.size],
    TEXT[lang].sugar[row.sugar],
    TEXT[lang].ice[row.ice],
  ].join(TEXT[lang].sep);

  function updateForm() {
    const remaining = maxQty - (findSame(config())?.qty || 0);
    quantity = Math.min(quantity, remaining);
    if (remaining && !quantity) quantity = 1;
    $('#quantity').value = quantity;
    $('.more', form).disabled = quantity >= remaining;
    $('.less', form).disabled = quantity <= 1;
    $('.add', form).disabled = remaining === 0;
    $('.add .price').innerHTML = remaining ? price(cost(config())) : t('limitReached');
  }
  form.onchange = updateForm;
  $('.more', form).onclick = () => { quantity++; updateForm(); };
  $('.less', form).onclick = () => { quantity--; updateForm(); };
  form.onsubmit = event => {
    event.preventDefault();
    if (!quantity) return;
    const item = config();
    const existing = findSame(item);
    if (existing) existing.qty += item.qty;
    else contents.push(item);
    saveCart();
    sound('click');
    custom.close();
    displayCart();
  };
  function displayCart() {
    renderCart();
    openPanel(basket);
  }
  function renderCart() {
    note.textContent = t('note');
    $('.copy-manual').hidden = true;
    const list = $('.lines');
    list.replaceChildren();
    $('.basket-actions').hidden = !contents.length;
    $('.keep').textContent = contents.length ? t('keep') : t('keepEmpty');
    if (!contents.length) {
      list.innerHTML = `<p class="empty">${icon('bag')} ${t('empty')}</p>`;
      return;
    }
    contents.forEach((row, i) => {
      const flavour = flavours[row.drink];
      const name = flavour.name[lang];
      const item = document.createElement('div');
      item.className = 'line-row';
      item.innerHTML = `<div class="line-art"><img alt="" src="${photo(flavour.id + '-sm')}"></div>
        <div class="line-content">
          <h3>${name}</h3><p>${describe(row)}</p>
          <div class="line-tools">
            <div class="qty">
              <button class="more" aria-label="${t('moreItem') + name}">${icon('plus')}</button>
              <output>${row.qty}</output>
              <button class="less" aria-label="${t('lessItem') + name}">${icon('minus')}</button>
            </div>
            <span class="price">${price(cost(row))}</span>
          </div>
          <button class="remove" aria-label="${t('removeItem') + name}">${icon('trash')}</button>
        </div>`;
      palette($('.line-art', item), flavour);
      $('.more', item).disabled = row.qty >= maxQty;
      $('.less', item).disabled = row.qty <= 1;
      for (const [button, change] of [['.more', 1], ['.less', -1], ['.remove', 0]]) {
        $(button, item).onclick = () => {
          if (!change) contents.splice(i, 1);
          else row.qty += change;
          saveCart(); renderCart();
          const nextRow = $$('.line-row')[Math.min(i, contents.length - 1)];
          const next = nextRow ? $(button + ':enabled', nextRow) || $('.remove', nextRow) : $('.keep');
          next.focus({ preventScroll: true });
        };
      }
      list.append(item);
    });
    $('.total .price').innerHTML = price(total());
  }

  $('.copy').onclick = async () => {
    const lines = contents.map(row => row.qty + ' × ' + flavours[row.drink].name[lang] +
      ' (' + describe(row) + ') — ' + plainPrice(cost(row)));
    const summary = [t('summaryTitle'), ...lines, t('summaryTotal') + plainPrice(total())].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      note.textContent = t('copied');
    } catch {
      const manual = $('.copy-manual');
      manual.hidden = false;
      manual.value = summary;
      manual.select();
      note.textContent = t('copyFallback');
    }
  };

  function setLanguage(next) {
    if (!TEXT[next]) next = 'ar';
    lang = next;
    try { localStorage.setItem(STORAGE_LANG, lang); } catch { /* Session only if storage is disabled. */ }
    const locale = TEXT[lang];
    root.lang = lang;
    root.dir = locale.dir;
    document.title = locale.title;
    $('meta[name="description"]').content = locale.description;
    $$('[data-i18n]').forEach(el => {
      const value = locale.ui[el.dataset.i18n];
      if (value) el.textContent = value;
    });
    $$('[data-i18n-label]').forEach(el => {
      const value = locale.ui[el.dataset.i18nLabel];
      if (value) el.setAttribute('aria-label', value);
    });
    $$('[data-set-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
    $$('.langs').forEach(el => el.setAttribute('aria-label', t('langAria')));
    updateSound();
    flavours.forEach((_, index) => fillMenuItem(index));
    if (selected !== undefined) {
      const flavour = flavours[selected];
      $('#custom-title').textContent = flavour.name[lang];
      $('.custom-preview p').textContent = flavour.ingredients[lang];
    }
    show(current);
    updateCount();
    if (selected !== undefined) updateForm();
    renderCart();
  }

  $$('[data-set-lang]').forEach(button => {
    button.onclick = () => {
      if (button.dataset.setLang === lang) return;
      setLanguage(button.dataset.setLang);
      sound('click');
    };
  });

  setLanguage(lang);
})();
