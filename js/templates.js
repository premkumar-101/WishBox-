/* WishBox — Complete 24 Templates & 6 Categories Registry (Step 5 Launch Build)
 * IMPORTANT: Never change existing Template IDs (F1..S4)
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
    /* --- FRIENDS (F1 - F4) --- */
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
    {
      id: 'F3',
      category: 'friends',
      name: 'Balloon Party',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/F3.webp',
      fallbackGradient: 'linear-gradient(160deg, #0b1830 0%, #13284b 55%, #091326 100%)',
      accentColor: '#f4d388',
      textColor: '#f9f5eb',
      mutedColor: 'rgba(249, 245, 235, 0.8)',
      title: 'Cheers to us, {to}',
      message: 'Tu hai to boring din bhi kahani ban jata hai. 2027 mein aisi aur bahut kahaniyan likhni hain.',
      ending: '- {from}',
      sample: { to: 'Aman', from: 'Yash', hiTo: 'अमन', hiFrom: 'यश' }
    },
    {
      id: 'F4',
      category: 'friends',
      name: 'Retro Funny',
      tone: 'dark',
      fontStyle: 'modern',
      bgImage: './img/bg/F4.webp',
      fallbackGradient: 'linear-gradient(160deg, #1b1040 0%, #2d185e 55%, #160c36 100%)',
      accentColor: '#ffd479',
      textColor: '#faf6ff',
      mutedColor: 'rgba(250, 246, 255, 0.82)',
      title: 'Important Notice for {to}',
      message: '2027 mein bhi tumhe mujhe jhelna padega. Koi refund, koi exchange nahi. Happy New Year!',
      ending: '- {from}',
      sample: { to: 'Vikram', from: 'Rahul', hiTo: 'विक्रम', hiFrom: 'राहुल' }
    },

    /* --- GF / BF (L1 - L4) --- */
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
      message: 'Saal badal raha hai, par meri pehli wish ab bhi tum ho. 2027 ka har chhota pal tumhare saath jeena hai.',
      ending: '- Hamesha tumhara saathi, {from}',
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
    {
      id: 'L3',
      category: 'love',
      name: 'Polaroid Memories',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/L3.webp',
      fallbackGradient: 'linear-gradient(160deg, #f3e8d4 0%, #e7d7bc 52%, #efe2cc 100%)',
      accentColor: '#7a4526',
      textColor: '#332419',
      mutedColor: 'rgba(51, 36, 25, 0.78)',
      title: 'Hum, 2026 se 2027 tak',
      message: 'Kuch ladaiyan, bahut saari hasi, aur har baar wapas ek dusre ke paas. Agle saal bhi yahi chahiye.',
      ending: '- {from}',
      sample: { to: 'Riya', from: 'Kunal', hiTo: 'रिया', hiFrom: 'कुणाल' }
    },
    {
      id: 'L4',
      category: 'love',
      name: 'Promise',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/L4.webp',
      fallbackGradient: 'linear-gradient(160deg, #faf2f0 0%, #f3e2df 52%, #f8edea 100%)',
      accentColor: '#984356',
      textColor: '#3a2329',
      mutedColor: 'rgba(58, 35, 41, 0.78)',
      title: 'Mera 2027 wala wada, {to}',
      message: 'Zyada sununga/sunungi, kam ruthunga/ruthungi, aur saath kabhi halka nahi lunga/lungi.',
      ending: '- {from}',
      sample: { to: 'Sana', from: 'Arnav', hiTo: 'सना', hiFrom: 'अर्णव' }
    },

    /* --- HUSBAND / WIFE (C1 - C4) --- */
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
    {
      id: 'C3',
      category: 'couple',
      name: 'Golden Rings',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/C3.webp',
      fallbackGradient: 'linear-gradient(160deg, #f8f2e6 0%, #eee4d0 52%, #f5eee0 100%)',
      accentColor: '#8d661e',
      textColor: '#2d2318',
      mutedColor: 'rgba(45, 35, 24, 0.78)',
      title: 'Saat pheron se har naye saal tak',
      message: 'Har saal tumhe phir se chunna mera sabse aasan faisla hai.',
      ending: '- {from}',
      sample: { to: 'Nidhi', from: 'Rajat', hiTo: 'निधि', hiFrom: 'रजत' }
    },
    {
      id: 'C4',
      category: 'couple',
      name: 'Cozy Home',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/C4.webp',
      fallbackGradient: 'linear-gradient(160deg, #241914 0%, #3a2920 52%, #1d1410 100%)',
      accentColor: '#f5d495',
      textColor: '#fbf5ec',
      mutedColor: 'rgba(251, 245, 236, 0.82)',
      title: 'Hamare ghar ke naam 2027',
      message: 'Sehat, barkat, sapne poore, aur dining table par roz hasi.',
      ending: '- {from}',
      sample: { to: 'Pooja', from: 'Manish', hiTo: 'पूजा', hiFrom: 'मनीष' }
    },

    /* --- FAMILY (P1 - P4) --- */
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
    {
      id: 'P3',
      category: 'family',
      name: 'Sibling Fun',
      tone: 'dark',
      fontStyle: 'modern',
      bgImage: './img/bg/P3.webp',
      fallbackGradient: 'linear-gradient(160deg, #1a1148 0%, #2a1c6b 52%, #150d3b 100%)',
      accentColor: '#ffd67a',
      textColor: '#f8f6ff',
      mutedColor: 'rgba(248, 246, 255, 0.82)',
      title: 'Oye {to}!',
      message: 'Remote aaj bhi mera, par pyaar thoda sa tera bhi. Happy New Year!',
      ending: '- {from}',
      sample: { to: 'Chhotu', from: 'Didi', hiTo: 'छोटू', hiFrom: 'दीदी' }
    },
    {
      id: 'P4',
      category: 'family',
      name: 'Family Tree',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/P4.webp',
      fallbackGradient: 'linear-gradient(160deg, #07192f 0%, #0d2b4e 52%, #061426 100%)',
      accentColor: '#f6d891',
      textColor: '#f8f6ef',
      mutedColor: 'rgba(248, 246, 239, 0.82)',
      title: 'Parivaar, sabse badi khushi',
      message: '{to}, door ho ya paas, dil ek hi ghar mein hai.',
      ending: '- {from}',
      sample: { to: 'Bhaiya', from: 'Rudra', hiTo: 'भैया', hiFrom: 'रुद्र' }
    },

    /* --- TEACHER / COLLEAGUE (T1 - T4) --- */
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
      id: 'T2',
      category: 'teacher',
      name: 'Books & Stars',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/T2.webp',
      fallbackGradient: 'linear-gradient(160deg, #101e30 0%, #1d334d 52%, #0e1928 100%)',
      accentColor: '#f4d38a',
      textColor: '#f8f5ee',
      mutedColor: 'rgba(248, 245, 238, 0.82)',
      title: 'Thank you, {to}',
      message: 'Aapne sirf padhaya nahi, bharosa bhi dilaya. Happy New Year!',
      ending: '- {from}',
      sample: { to: 'Verma Ma\'am', from: 'Rudra', hiTo: 'वर्मा मैम', hiFrom: 'रुद्र' }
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
      sample: { to: 'Deepak', from: 'Prem', hiTo: 'दीपक', hiFrom: 'प्रेम' }
    },
    {
      id: 'T4',
      category: 'teacher',
      name: 'Blue Classic',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/T4.webp',
      fallbackGradient: 'linear-gradient(160deg, #0b1c40 0%, #16336e 52%, #091735 100%)',
      accentColor: '#e5eefc',
      textColor: '#f5f8ff',
      mutedColor: 'rgba(245, 248, 255, 0.82)',
      title: 'Season\'s wishes, {to}',
      message: 'May 2027 bring you good health, peace and success.',
      ending: '- {from}',
      sample: { to: 'Anil', from: 'Rudra', hiTo: 'अनिल', hiFrom: 'रुद्र' }
    },

    /* --- SPECIAL / CRUSH (S1 - S4) --- */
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
    },
    {
      id: 'S3',
      category: 'special',
      name: 'Long Distance',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/S3.webp',
      fallbackGradient: 'linear-gradient(160deg, #0e182e 0%, #1d2d52 52%, #0c1426 100%)',
      accentColor: '#f7d894',
      textColor: '#f7f6f2',
      mutedColor: 'rgba(247, 246, 242, 0.82)',
      title: 'Door ho, par yaad mein nahi, {to}',
      message: 'Ghadi alag ho sakti hai, dua ek hi hai.',
      ending: '- {from}',
      sample: { to: 'Ishaan', from: 'Naina', hiTo: 'ईशान', hiFrom: 'नैना' }
    },
    {
      id: 'S4',
      category: 'special',
      name: 'Sorry & Fresh Start',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/S4.webp',
      fallbackGradient: 'linear-gradient(160deg, #fbf4ec 0%, #f5e6d8 52%, #f9efe5 100%)',
      accentColor: '#8f4f32',
      textColor: '#36241b',
      mutedColor: 'rgba(54, 36, 27, 0.78)',
      title: 'Naya saal, nayi shuruaat?',
      message: '{to}, jo galti hui uske liye sorry. Jab mann ho, baat karna.',
      ending: '- {from}',
      sample: { to: 'Simran', from: 'Rohan', hiTo: 'सिमरन', hiFrom: 'रोहन' }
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


  const QUICK_REWRITES = {
    friends: [
      { label: 'Emotional', text: '2026 mein jo saath diya uske liye dil se shukriya. 2027 mein bhi hamari dosti aisi hi pakki rahe!' },
      { label: 'Funny', text: 'Naya saal aa gaya hai, par tumhari free party abhi tak pending hai! 2027 mein hisaab barabar hoga.' },
      { label: 'Short', text: 'Naye sapne, nayi khushiyan, wahi purani dosti. Happy New Year 2027!' }
    ],
    love: [
      { label: 'Emotional', text: 'Har naye saal ki meri bas ek hi dua hai — mera har kal tumhare saath shuru ho aur tumhare saath khatam.' },
      { label: 'Funny', text: '2027 mein bhi tumhare nakhre uthane ka contract renew kar diya hai. Happy New Year, meri jaan!' },
      { label: 'Short', text: 'Saal naya hai, par mera pyaar aur meri pehli wish ab bhi sirf tum ho. Happy 2027!' }
    ],
    couple: [
      { label: 'Emotional', text: 'Zindagi ka sabse khoobsurat safar tumhare saath hai. 2027 hamare ghar mein aur sukoon aur khushiyan laye.' },
      { label: 'Funny', text: 'Ek aur saal saath, thodi nok-jhok aur dher saara pyaar — 2027 mein chai meri taraf se!' },
      { label: 'Short', text: 'Har naye saal mein tumhe phir se chunna mera sabse khubsurat faisla hai. Happy 2027!' }
    ],
    family: [
      { label: 'Emotional', text: 'Aapka aashirwad aur pyaar hi hamari sabse badi taaqat hai. 2027 mein aap sada swasth aur khush rahein.' },
      { label: 'Funny', text: 'Naya saal mubarak! Is saal ghar mein khushiyan double aur daant thodi kam mile toh maza aa jaye!' },
      { label: 'Short', text: 'Hamare parivaar ke har sadasya ke liye sehat, sukoon aur dher saari khushiyan. Happy 2027!' }
    ],
    colleague: [
      { label: 'Emotional', text: 'Aapke margdarshan aur support ne 2026 ko yaadgar banaya. 2027 aapke liye nayi unchaiyan aur sukoon laye.' },
      { label: 'Funny', text: 'May 2027 bring fewer long meetings, smoother deadlines, and big celebrations ahead! Happy New Year!' },
      { label: 'Short', text: 'Wishing you good health, fresh milestones, and great success throughout 2027.' }
    ],
    special: [
      { label: 'Emotional', text: 'Kuch log bina kahe bhi dil ke bahut kareeb hote hain. Dua hai 2027 tumhari zindagi mein roshni bhar de.' },
      { label: 'Funny', text: '2027 ka pehla resolution: thoda zyada baat karna aur kam gayab rehna. Deal? Happy New Year!' },
      { label: 'Short', text: 'Tumhara 2027 utna hi khoobsurat ho jitni tumhari muskaan. Happy New Year!' }
    ]
  };

  function getQuickRewrites(categoryId) {
    return QUICK_REWRITES[categoryId] || QUICK_REWRITES.friends;
  }

  global.WishBoxData = Object.freeze({
    QUICK_REWRITES,
    getQuickRewrites,
    CATEGORIES,
    TEMPLATES,
    LIMIT,
    getCategoryById,
    getTemplateById,
    getTemplatesByCategory,
    formatTemplateText
  });
})(window);
