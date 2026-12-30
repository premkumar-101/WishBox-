/* WishBox — Templates & Categories Registry (Step 1 Launch Set)
 * IMPORTANT: Never change existing Template IDs (F1, F2, L1, etc.)
 * or previously shared #d= links will break.
 */
(function (global) {
  'use strict';

  const CATEGORIES = [
    {
      id: 'friends',
      name: 'Friends',
      subtitle: 'Late-night laughs & real plans',
      cover: './img/bg/F1.webp',
      accent: '#e8c474',
      fallbackGradient: 'linear-gradient(155deg, #0d0d12 0%, #241b0c 55%, #09090d 100%)'
    },
    {
      id: 'love',
      name: 'GF / BF',
      subtitle: 'Roses, moonlight & quiet promises',
      cover: './img/bg/L1.webp',
      accent: '#e8a0b2',
      fallbackGradient: 'linear-gradient(155deg, #f7ede4 0%, #edd8d4 55%, #f4e6de 100%)'
    },
    {
      id: 'couple',
      name: 'Husband / Wife',
      subtitle: 'Emerald luxury & warm evenings',
      cover: './img/bg/C1.webp',
      accent: '#54b98d',
      fallbackGradient: 'linear-gradient(155deg, #08271e 0%, #0e3d2f 55%, #061c16 100%)'
    },
    {
      id: 'family',
      name: 'Family',
      subtitle: 'Blessings, warmth & marigold joy',
      cover: './img/bg/P1.webp',
      accent: '#f2a84b',
      fallbackGradient: 'linear-gradient(155deg, #4b2106 0%, #8a420b 55%, #3a1704 100%)'
    },
    {
      id: 'teacher',
      name: 'Teacher / Colleague',
      subtitle: 'Graceful gratitude & new goals',
      cover: './img/bg/T1.webp',
      accent: '#d9b974',
      fallbackGradient: 'linear-gradient(155deg, #f6f0e4 0%, #eae0cd 55%, #f3ecdf 100%)'
    },
    {
      id: 'special',
      name: 'Special / Crush',
      subtitle: 'Soft notes & starry wishes',
      cover: './img/bg/S1.webp',
      accent: '#b79de8',
      fallbackGradient: 'linear-gradient(155deg, #f4f1f8 0%, #e7e1f0 55%, #f2eff7 100%)'
    }
  ];

  const TEMPLATES = [
    /* --- FRIENDS --- */
    {
      id: 'F1',
      category: 'friends',
      name: 'Golden Night',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/F1.webp',
      fallbackGradient: 'linear-gradient(160deg, #09090d 0%, #1c150a 50%, #09090d 100%)',
      accentColor: '#f0cf85',
      textColor: '#fdf6e7',
      mutedColor: 'rgba(253, 246, 231, 0.78)',
      title: 'Happy New Year, {to}!',
      message: '2026 ki har hasi mein tu tha, isliye 2027 mein bhi seat teri pakki hai. Naye sapne, nayi masti, wahi purani dosti.',
      ending: '- {from}',
      sample: { to: 'Aarav', from: 'Kabir', hiTo: 'आरव', hiFrom: 'कबीर' }
    },
    {
      id: 'F2',
      category: 'friends',
      name: 'Fireworks Gang',
      tone: 'dark',
      fontStyle: 'modern',
      bgImage: './img/bg/F2.webp',
      fallbackGradient: 'linear-gradient(160deg, #060d20 0%, #0f1d3d 55%, #071024 100%)',
      accentColor: '#ffd479',
      textColor: '#f5f8ff',
      mutedColor: 'rgba(245, 248, 255, 0.8)',
      title: '{to}, naya saal aa gaya!',
      message: 'Is saal plans sirf group chat mein nahi, asli mein banenge. Goa wala bhi. Haan, is baar pakka.',
      ending: '- {from}',
      sample: { to: 'Rohan', from: 'Siddharth', hiTo: 'रोहन', hiFrom: 'सिद्धार्थ' }
    },

    /* --- GF / BF --- */
    {
      id: 'L1',
      category: 'love',
      name: 'Rose Letter',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/L1.webp',
      fallbackGradient: 'linear-gradient(160deg, #f8f1ea 0%, #f1e2dc 50%, #f6ece4 100%)',
      accentColor: '#9b3b4e',
      textColor: '#362326',
      mutedColor: 'rgba(54, 35, 38, 0.78)',
      title: 'Mere {to} ke naam',
      message: 'Saal badal raha hai, par meri pehli wish ab bhi tum ho. 2027 ka har chhota pal tumhare saath jeena chahta dil hai.',
      ending: '- Sirf tumhara/tumhari, {from}',
      sample: { to: 'Ananya', from: 'Vihaan', hiTo: 'अनन्या', hiFrom: 'विहान' }
    },
    {
      id: 'L2',
      category: 'love',
      name: 'Moonlight',
      tone: 'dark',
      fontStyle: 'script',
      bgImage: './img/bg/L2.webp',
      fallbackGradient: 'linear-gradient(160deg, #071024 0%, #102042 52%, #0a1428 100%)',
      accentColor: '#f7d894',
      textColor: '#f7f4ec',
      mutedColor: 'rgba(247, 244, 236, 0.8)',
      title: '{to}, ek baat kehni thi',
      message: 'Aadhi raat ko sab aasman dekhenge, aur mera dhyan tum par hoga. Happy New Year, meri jaan.',
      ending: '- {from}',
      sample: { to: 'Meera', from: 'Aditya', hiTo: 'मीरा', hiFrom: 'आदित्य' }
    },

    /* --- HUSBAND / WIFE --- */
    {
      id: 'C1',
      category: 'couple',
      name: 'Royal Emerald',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/C1.webp',
      fallbackGradient: 'linear-gradient(160deg, #07221a 0%, #0d3a2c 50%, #061b15 100%)',
      accentColor: '#f0d08a',
      textColor: '#f9f5eb',
      mutedColor: 'rgba(249, 245, 235, 0.8)',
      title: 'Happy New Year, {to}',
      message: 'Ghar tumse ghar lagta hai. Is saal thoda kam bhaag-daud, thoda zyada "hum".',
      ending: '- {from}',
      sample: { to: 'Priya', from: 'Arjun', hiTo: 'प्रिया', hiFrom: 'अर्जुन' }
    },
    {
      id: 'C2',
      category: 'couple',
      name: 'Candle Dinner',
      tone: 'dark',
      fontStyle: 'script',
      bgImage: './img/bg/C2.webp',
      fallbackGradient: 'linear-gradient(160deg, #27070f 0%, #480e1d 50%, #1e050b 100%)',
      accentColor: '#f5d59c',
      textColor: '#fcf5ec',
      mutedColor: 'rgba(252, 245, 236, 0.82)',
      title: '{to}, ek aur saal saath',
      message: 'Chai, takraar aur sukoon - sab tumhare saath hi accha hai.',
      ending: '- {from}',
      sample: { to: 'Kavya', from: 'Dev', hiTo: 'काव्या', hiFrom: 'देव' }
    },

    /* --- FAMILY --- */
    {
      id: 'P1',
      category: 'family',
      name: 'Diya Warmth',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/P1.webp',
      fallbackGradient: 'linear-gradient(160deg, #4b2006 0%, #8c440c 52%, #3a1704 100%)',
      accentColor: '#ffebc2',
      textColor: '#fffaf0',
      mutedColor: 'rgba(255, 250, 240, 0.84)',
      title: 'Pranam aur Happy New Year, {to}',
      message: 'Aapki duaon ne har mushkil aasan ki. Is saal aap khush aur swasth rahein.',
      ending: '- {from}',
      sample: { to: 'Maa & Papa', from: 'Rudra', hiTo: 'माँ और पापा', hiFrom: 'रुद्र' }
    },
    {
      id: 'P2',
      category: 'family',
      name: 'Marigold',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/P2.webp',
      fallbackGradient: 'linear-gradient(160deg, #f8f0e2 0%, #efe2ca 52%, #f5ebda 100%)',
      accentColor: '#a33d0c',
      textColor: '#362012',
      mutedColor: 'rgba(54, 32, 18, 0.8)',
      title: '{to} ke liye',
      message: 'Aapne humesha hamare sapne pehle rakhe. 2027 mein aapke sapnon ki baari.',
      ending: '- {from}',
      sample: { to: 'Papa', from: 'Rudra', hiTo: 'पापा', hiFrom: 'रुद्र' }
    },

    /* --- TEACHER / COLLEAGUE --- */
    {
      id: 'T1',
      category: 'teacher',
      name: 'Elegant Ivory',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/T1.webp',
      fallbackGradient: 'linear-gradient(160deg, #f7f2e7 0%, #ece3d2 52%, #f4eee2 100%)',
      accentColor: '#7d5a1c',
      textColor: '#262018',
      mutedColor: 'rgba(38, 32, 24, 0.78)',
      title: 'Respected {to}',
      message: 'Aapki seekh har naye saal mein saath chalti hai. Wishing you a joyful 2027.',
      ending: '- {from}',
      sample: { to: 'Sharma Sir', from: 'Rudra', hiTo: 'शर्मा सर', hiFrom: 'रुद्र' }
    },
    {
      id: 'T3',
      category: 'teacher',
      name: 'City Lights',
      tone: 'dark',
      fontStyle: 'modern',
      bgImage: './img/bg/T3.webp',
      fallbackGradient: 'linear-gradient(160deg, #101630 0%, #242e57 52%, #192140 100%)',
      accentColor: '#f6d89c',
      textColor: '#f6f7fb',
      mutedColor: 'rgba(246, 247, 251, 0.82)',
      title: 'Happy New Year, {to}',
      message: 'Naye goals, acchi team aur dher saari kamyabi.',
      ending: '- {from}',
      sample: { to: 'Neha', from: 'Team Rudra', hiTo: 'नेहा', hiFrom: 'टीम रुद्र' }
    },

    /* --- SPECIAL / CRUSH --- */
    {
      id: 'S1',
      category: 'special',
      name: 'Lavender Note',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/S1.webp',
      fallbackGradient: 'linear-gradient(160deg, #f6f4f9 0%, #eae5f2 52%, #f3f0f8 100%)',
      accentColor: '#5c467e',
      textColor: '#2c2438',
      mutedColor: 'rgba(44, 36, 56, 0.78)',
      title: 'Hey {to}',
      message: 'Bas itna kehna tha, tumhara saal utna hi pyara ho jitni tumhari smile.',
      ending: '- {from}',
      sample: { to: 'Diya', from: 'Aryan', hiTo: 'दिया', hiFrom: 'आर्यन' }
    },
    {
      id: 'S2',
      category: 'special',
      name: 'Starry Wish',
      tone: 'dark',
      fontStyle: 'script',
      bgImage: './img/bg/S2.webp',
      fallbackGradient: 'linear-gradient(160deg, #090b1c 0%, #171636 52%, #090a18 100%)',
      accentColor: '#f3d999',
      textColor: '#f6f4fc',
      mutedColor: 'rgba(246, 244, 252, 0.8)',
      title: 'Ek wish tumhare liye, {to}',
      message: 'Jo maango, woh mile. Aur thodi si jagah meri dosti ko bhi.',
      ending: '- {from}',
      sample: { to: 'Tara', from: 'Karan', hiTo: 'तारा', hiFrom: 'करण' }
    }
  ];

  const LIMIT = Object.freeze({
    name: 30,
    title: 40,
    message: 280,
    ending: 80
  });

  function getCategoryById(id) {
    return CATEGORIES.find((c) => c.id === id) || null;
  }

  function getTemplateById(id) {
    return TEMPLATES.find((t) => t.id === id) || null;
  }

  function getTemplatesByCategory(categoryId) {
    if (!categoryId || categoryId === 'all') return TEMPLATES.slice();
    return TEMPLATES.filter((t) => t.category === categoryId);
  }

  function formatTemplateText(templateStr, toName, fromName) {
    return String(templateStr || '')
      .replace(/\{to\}/g, toName || 'Friend')
      .replace(/\{from\}/g, fromName || 'Someone Special');
  }

  global.WishBoxData = Object.freeze({
    CATEGORIES,
    TEMPLATES,
    LIMIT,
    getCategoryById,
    getTemplateById,
    getTemplatesByCategory,
    formatTemplateText
  });
})(window);
