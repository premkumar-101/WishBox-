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
    },
    // ==================== BIRTHDAY (B1-B4) ====================
    {
      id: 'B1',
      occasion: 'birthday',
      category: 'birthday',
      name: 'Golden Sparkler',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/B1.webp',
      fallbackGradient: 'linear-gradient(160deg, #0b1224 0%, #16203d 55%, #090d1a 100%)',
      accentColor: '#f2cf7e',
      textColor: '#fdf6e7',
      mutedColor: 'rgba(253, 246, 231, 0.8)',
      title: 'Happy Birthday, {to}!',
      message: 'Har saal tumhari muskaan aur chamakti jaye. Party pending hai, aur dosti hamesha ke liye pakki hai!',
      ending: '- {from}',
      sample: { to: 'Aarav', from: 'Kabir', hiTo: 'आरव', hiFrom: 'कबीर' }
    },
    {
      id: 'B2',
      occasion: 'birthday',
      category: 'birthday',
      name: 'Blush Rose Birthday',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/B2.webp',
      fallbackGradient: 'linear-gradient(160deg, #faf3eb 0%, #f1e3db 55%, #f7eee5 100%)',
      accentColor: '#9b3b4e',
      textColor: '#362326',
      mutedColor: 'rgba(54, 35, 38, 0.78)',
      title: 'Janamdin Mubarak, {to}',
      message: 'Tumhari zindagi ka har din utna hi khoobsurat ho jitni tumhari baatein aur tumhari hasi.',
      ending: '- Dil se, {from}',
      sample: { to: 'Meera', from: 'Rohan', hiTo: 'मीरा', hiFrom: 'रोहन' }
    },
    {
      id: 'B3',
      occasion: 'birthday',
      category: 'birthday',
      name: 'Warm Lanterns',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/B3.webp',
      fallbackGradient: 'linear-gradient(160deg, #24140d 0%, #3b2013 55%, #190d08 100%)',
      accentColor: '#f6c978',
      textColor: '#fff5e4',
      mutedColor: 'rgba(255, 245, 228, 0.82)',
      title: 'Happy Birthday, {to}',
      message: 'Aapka saath aur aashirwad hamari sabse badi daulat hai. Ishwar aapko hamesha swasth aur khush rakhe.',
      ending: '- {from}',
      sample: { to: 'Papa', from: 'Ananya', hiTo: 'पापा', hiFrom: 'अनन्या' }
    },
    {
      id: 'B4',
      occasion: 'birthday',
      category: 'birthday',
      name: 'Party Balloons',
      tone: 'dark',
      fontStyle: 'clean',
      bgImage: './img/bg/B4.webp',
      fallbackGradient: 'linear-gradient(160deg, #1b1138 0%, #2a1852 55%, #120b28 100%)',
      accentColor: '#ffd479',
      textColor: '#ffffff',
      mutedColor: 'rgba(255, 255, 255, 0.82)',
      title: 'Oye {to}, Happy Birthday!',
      message: 'Ek saal aur bade ho gaye, par dimaag abhi bhi wahi purana hai! Cake bada rakhna, treat hamari pakki hai.',
      ending: '- {from}',
      sample: { to: 'Deepak', from: 'Prem', hiTo: 'दीपक', hiFrom: 'प्रेम' }
    },

    // ==================== ANNIVERSARY (A1-A4) ====================
    {
      id: 'A1',
      occasion: 'anniversary',
      category: 'anniversary',
      name: 'Crimson Velvet Rings',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/A1.webp',
      fallbackGradient: 'linear-gradient(160deg, #3c0814 0%, #580f20 55%, #26040c 100%)',
      accentColor: '#f5d287',
      textColor: '#fff5ec',
      mutedColor: 'rgba(255, 245, 236, 0.82)',
      title: 'Happy Anniversary, {to}',
      message: 'Har guzarte saal ke saath tumhara saath aur bhi khoobsurat lagta hai. Hamesha yun hi saath rehna.',
      ending: '- Hamesha tumhara saathi, {from}',
      sample: { to: 'Neha', from: 'Vikram', hiTo: 'नेहा', hiFrom: 'विक्रम' }
    },
    {
      id: 'A2',
      occasion: 'anniversary',
      category: 'anniversary',
      name: 'Emerald Champagne',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/A2.webp',
      fallbackGradient: 'linear-gradient(160deg, #06281e 0%, #0b3c2d 55%, #041b14 100%)',
      accentColor: '#efd088',
      textColor: '#f5f8f5',
      mutedColor: 'rgba(245, 248, 245, 0.8)',
      title: 'Cheers to Us, {to}',
      message: 'Thodi takraar, dher saara pyaar aur har mushkil mein ek dusre ka haath — yahi hamari kahani hai.',
      ending: '- {from}',
      sample: { to: 'Riya', from: 'Siddharth', hiTo: 'रिया', hiFrom: 'सिद्धार्थ' }
    },
    {
      id: 'A3',
      occasion: 'anniversary',
      category: 'anniversary',
      name: 'Jasmine & Pearls',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/A3.webp',
      fallbackGradient: 'linear-gradient(160deg, #f9f4ea 0%, #efe6d5 55%, #f6efe2 100%)',
      accentColor: '#8d5b1e',
      textColor: '#2d2219',
      mutedColor: 'rgba(45, 34, 25, 0.76)',
      title: 'Happy Anniversary, {to}',
      message: 'Aap dono ka pyaar aur saath hamare liye sabse badi misaal hai. Hamesha khushiyon se bhara rahe aapka aangan.',
      ending: '- {from}',
      sample: { to: 'Mummy & Papa', from: 'Rudra', hiTo: 'मम्मी और पापा', hiFrom: 'रुद्र' }
    },
    {
      id: 'A4',
      occasion: 'anniversary',
      category: 'anniversary',
      name: 'Starlit Candles',
      tone: 'dark',
      fontStyle: 'script',
      bgImage: './img/bg/A4.webp',
      fallbackGradient: 'linear-gradient(160deg, #0b162a 0%, #152442 55%, #081020 100%)',
      accentColor: '#f5cb86',
      textColor: '#f8f2e8',
      mutedColor: 'rgba(248, 242, 232, 0.8)',
      title: 'Ek Aur Saal Saath, {to}',
      message: 'Sitaaron ke neeche bas ek hi dua hai — meri har shaam aur har subah tumhare naam rahe.',
      ending: '- {from}',
      sample: { to: 'Aisha', from: 'Armaan', hiTo: 'आयशा', hiFrom: 'अरमान' }
    },

    // ==================== CONGRATULATIONS (G1-G4) ====================
    {
      id: 'G1',
      occasion: 'congrats',
      category: 'congrats',
      name: 'Golden Laurel',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/G1.webp',
      fallbackGradient: 'linear-gradient(160deg, #091836 0%, #102854 55%, #061026 100%)',
      accentColor: '#f3cf7a',
      textColor: '#f8f4ea',
      mutedColor: 'rgba(248, 244, 234, 0.82)',
      title: 'Congratulations, {to}!',
      message: 'Tumhari mehnat aur lagan rang layi! Yeh toh bas shuruaat hai, aage abhi aur badi kamyabi baaki hai.',
      ending: '- Proud of you, {from}',
      sample: { to: 'Ankit', from: 'Rudra', hiTo: 'अंकित', hiFrom: 'रुद्र' }
    },
    {
      id: 'G2',
      occasion: 'congrats',
      category: 'congrats',
      name: 'Golden Dawn Skyline',
      tone: 'dark',
      fontStyle: 'clean',
      bgImage: './img/bg/G2.webp',
      fallbackGradient: 'linear-gradient(160deg, #101b2e 0%, #1c2d48 55%, #0b1322 100%)',
      accentColor: '#f3cf80',
      textColor: '#f6f7fb',
      mutedColor: 'rgba(246, 247, 251, 0.8)',
      title: 'Well Deserved, {to}!',
      message: 'Naye safar aur nayi zimmedari ke liye dher saari badhai! May this milestone open even bigger doors.',
      ending: '- {from}',
      sample: { to: 'Priya', from: 'Team', hiTo: 'प्रिया', hiFrom: 'टीम' }
    },
    {
      id: 'G3',
      occasion: 'congrats',
      category: 'congrats',
      name: 'Olive & Gold Linen',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/G3.webp',
      fallbackGradient: 'linear-gradient(160deg, #f8f5ec 0%, #ede7d8 55%, #f4f0e4 100%)',
      accentColor: '#5c6b3c',
      textColor: '#2a2b24',
      mutedColor: 'rgba(42, 43, 36, 0.76)',
      title: 'Dil Se Badhai, {to}!',
      message: 'Nayi shuruaat aur is khoobsurat uplabdhi ke liye dher saari shubhkamnayein. Hamesha barkat aur sukoon bana rahe.',
      ending: '- {from}',
      sample: { to: 'Sharma Family', from: 'Prem', hiTo: 'शर्मा परिवार', hiFrom: 'प्रेम' }
    },
    {
      id: 'G4',
      occasion: 'congrats',
      category: 'congrats',
      name: 'Obsidian Gold Foil',
      tone: 'dark',
      fontStyle: 'clean',
      bgImage: './img/bg/G4.webp',
      fallbackGradient: 'linear-gradient(160deg, #111113 0%, #1d1c20 55%, #0a0a0c 100%)',
      accentColor: '#f5d27b',
      textColor: '#ffffff',
      mutedColor: 'rgba(255, 255, 255, 0.8)',
      title: 'You Did It, {to}!',
      message: 'Jo sapna dekha tha use sach kar dikhaya! Ab bina bahaane ke grand celebration banta hai.',
      ending: '- {from}',
      sample: { to: 'Rohan', from: 'Deepak', hiTo: 'रोहन', hiFrom: 'दीपक' }
    },

    // ==================== LOVE & LETTERS (R1-R4) ====================
    {
      id: 'R1',
      occasion: 'loveletters',
      category: 'loveletters',
      name: 'Crimson Silk Letter',
      tone: 'dark',
      fontStyle: 'script',
      bgImage: './img/bg/R1.webp',
      fallbackGradient: 'linear-gradient(160deg, #3a0611 0%, #5c0c1e 55%, #26030b 100%)',
      accentColor: '#f6d198',
      textColor: '#fff5f2',
      mutedColor: 'rgba(255, 245, 242, 0.82)',
      title: 'Sirf Tumhare Naam, {to}',
      message: 'Kabhi kabhi lafz kam pad jaate hain yeh batane ke liye ki tum mere liye kitne khaas ho. Bas hamesha saath rehna.',
      ending: '- Hamesha tumhara saathi, {from}',
      sample: { to: 'Ananya', from: 'Aarav', hiTo: 'अनन्या', hiFrom: 'आरव' }
    },
    {
      id: 'R2',
      occasion: 'loveletters',
      category: 'loveletters',
      name: 'Blush Peony Note',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/R2.webp',
      fallbackGradient: 'linear-gradient(160deg, #fbf3ef 0%, #f3e4df 55%, #f8ede8 100%)',
      accentColor: '#a23e54',
      textColor: '#3a2228',
      mutedColor: 'rgba(58, 34, 40, 0.78)',
      title: 'Ek Chhoti Si Baat, {to}',
      message: 'Jab bhi tum muskurate ho, poora din accha lagne lagta hai. Socha aaj bina kisi mauke ke keh du.',
      ending: '- {from}',
      sample: { to: 'Kavya', from: 'Admirer', hiTo: 'काव्या', hiFrom: 'तुम्हारा दोस्त' }
    },
    {
      id: 'R3',
      occasion: 'loveletters',
      category: 'loveletters',
      name: 'Moonlit Ocean',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/R3.webp',
      fallbackGradient: 'linear-gradient(160deg, #071326 0%, #0f2444 55%, #050c1a 100%)',
      accentColor: '#f3d48c',
      textColor: '#eef4ff',
      mutedColor: 'rgba(238, 244, 255, 0.8)',
      title: 'Missing You, {to}',
      message: 'Shehar alag ho sakte hain, par chaand wahi hai aur yaadein bhi wahi. Jaldi milte hain.',
      ending: '- {from}',
      sample: { to: 'Sana', from: 'Kabir', hiTo: 'सना', hiFrom: 'कबीर' }
    },
    {
      id: 'R4',
      occasion: 'loveletters',
      category: 'loveletters',
      name: 'White Lily Peace',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/R4.webp',
      fallbackGradient: 'linear-gradient(160deg, #f7f6f0 0%, #eceae0 55%, #f4f2ea 100%)',
      accentColor: '#546a52',
      textColor: '#272c26',
      mutedColor: 'rgba(39, 44, 38, 0.76)',
      title: 'Dil Se Sorry, {to}',
      message: 'Meri galti thi aur mujhe iska poora ehsaas hai. Tumhari narazgi se zyada zaroori tumhari muskaan hai. Maaf kar do.',
      ending: '- {from}',
      sample: { to: 'Diya', from: 'Rohan', hiTo: 'दीया', hiFrom: 'रोहन' }
    },

    // ==================== THANK YOU & BEST WISHES (K1-K4) ====================
    {
      id: 'K1',
      occasion: 'thankyou',
      category: 'thankyou',
      name: 'Golden Chamomile',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/K1.webp',
      fallbackGradient: 'linear-gradient(160deg, #faf6ec 0%, #efe7d5 55%, #f7f1e3 100%)',
      accentColor: '#8d6522',
      textColor: '#2f261b',
      mutedColor: 'rgba(47, 38, 27, 0.78)',
      title: 'Dil Se Shukriya, {to}',
      message: 'Aapki madad aur aapke bharose ne mushkil waqt ko aasan bana diya. Hamesha aabhari rahunga.',
      ending: '- With gratitude, {from}',
      sample: { to: 'Sharma Sir', from: 'Rudra', hiTo: 'शर्मा सर', hiFrom: 'रुद्र' }
    },
    {
      id: 'K2',
      occasion: 'thankyou',
      category: 'thankyou',
      name: 'Shooting Star Luck',
      tone: 'dark',
      fontStyle: 'clean',
      bgImage: './img/bg/K2.webp',
      fallbackGradient: 'linear-gradient(160deg, #0b162d 0%, #192b4f 55%, #0a1224 100%)',
      accentColor: '#ffd47e',
      textColor: '#f6f8ff',
      mutedColor: 'rgba(246, 248, 255, 0.82)',
      title: 'All the Very Best, {to}!',
      message: 'Apni mehnat par bharosa rakho — tum zaroor kamyab hoge. Meri saari duaayein tumhare saath hain!',
      ending: '- {from}',
      sample: { to: 'Aditya', from: 'Prem', hiTo: 'आदित्य', hiFrom: 'प्रेम' }
    },
    {
      id: 'K3',
      occasion: 'thankyou',
      category: 'thankyou',
      name: 'Morning Daisies',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/K3.webp',
      fallbackGradient: 'linear-gradient(160deg, #fbf9f1 0%, #f1ecda 55%, #f8f5e9 100%)',
      accentColor: '#6d7a36',
      textColor: '#2c2e22',
      mutedColor: 'rgba(44, 46, 34, 0.76)',
      title: 'Get Well Soon, {to}',
      message: 'Apna poora khayal rakho aur aaram karo. Dua hai ki tum jaldi se bilkul theek hokar phir se muskurao.',
      ending: '- Take care, {from}',
      sample: { to: 'Nani', from: 'Ananya', hiTo: 'नानी', hiFrom: 'अनन्या' }
    },
    {
      id: 'K4',
      occasion: 'thankyou',
      category: 'thankyou',
      name: 'Warm Lantern Bond',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/K4.webp',
      fallbackGradient: 'linear-gradient(160deg, #251710 0%, #3a2419 55%, #190f0a 100%)',
      accentColor: '#f3c677',
      textColor: '#fdf4e6',
      mutedColor: 'rgba(253, 244, 230, 0.8)',
      title: 'Grateful for You, {to}',
      message: 'Bina kisi wajah ke yaad dila raha hoon — tumhari dosti aur tumhara saath meri zindagi ka best hissa hai.',
      ending: '- {from}',
      sample: { to: 'Deepak', from: 'Prem', hiTo: 'दीपक', hiFrom: 'प्रेम' }
    },

    // ==================== INDIAN FESTIVALS (D1-D4) ====================
    {
      id: 'D1',
      occasion: 'festivals',
      category: 'festivals',
      name: 'Diwali Brass Diyas',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/D1.webp',
      fallbackGradient: 'linear-gradient(160deg, #2b0a22 0%, #44122d 55%, #1d0617 100%)',
      accentColor: '#ffd478',
      textColor: '#fff6e8',
      mutedColor: 'rgba(255, 246, 232, 0.84)',
      title: 'Shubh Deepavali, {to}!',
      message: 'Deepakon ki roshni aapke ghar mein sukh, shanti, samriddhi aur dher saari khushiyan lekar aaye.',
      ending: '- {from}',
      sample: { to: 'Parivaar', from: 'Rudra', hiTo: 'परिवार', hiFrom: 'रुद्र' }
    },
    {
      id: 'D2',
      occasion: 'festivals',
      category: 'festivals',
      name: 'Holi Gulal Splash',
      tone: 'light',
      fontStyle: 'script',
      bgImage: './img/bg/D2.webp',
      fallbackGradient: 'linear-gradient(160deg, #fbf7f0 0%, #f5ece0 55%, #faf3e8 100%)',
      accentColor: '#b32864',
      textColor: '#2d2028',
      mutedColor: 'rgba(45, 32, 40, 0.78)',
      title: 'Happy Holi, {to}!',
      message: 'Rangon ka yeh tyohar aapki zindagi mein nayi umang, pyaar aur hamesha rehne wali muskaan bhar de!',
      ending: '- {from}',
      sample: { to: 'Dost', from: 'Prem', hiTo: 'दोस्त', hiFrom: 'प्रेम' }
    },
    {
      id: 'D3',
      occasion: 'festivals',
      category: 'festivals',
      name: 'Eid Crescent Glow',
      tone: 'dark',
      fontStyle: 'editorial',
      bgImage: './img/bg/D3.webp',
      fallbackGradient: 'linear-gradient(160deg, #05282c 0%, #0a4146 55%, #031c1f 100%)',
      accentColor: '#f3d17e',
      textColor: '#f3fbfa',
      mutedColor: 'rgba(243, 251, 250, 0.82)',
      title: 'Eid Mubarak, {to}!',
      message: 'Is mubarak din par dua hai ki aapke ghar mein hamesha barkat, sukoon aur khushiyan bani rahein.',
      ending: '- {from}',
      sample: { to: 'Zoya', from: 'Armaan', hiTo: 'ज़ोया', hiFrom: 'अरमान' }
    },
    {
      id: 'D4',
      occasion: 'festivals',
      category: 'festivals',
      name: 'Raksha Bandhan Silk',
      tone: 'light',
      fontStyle: 'editorial',
      bgImage: './img/bg/D4.webp',
      fallbackGradient: 'linear-gradient(160deg, #fbf4e6 0%, #f2e5ce 55%, #f8efde 100%)',
      accentColor: '#9c2531',
      textColor: '#2f211c',
      mutedColor: 'rgba(47, 33, 28, 0.78)',
      title: 'Happy Raksha Bandhan, {to}!',
      message: 'Ladai-jhagda chahe jitna ho, par yeh pyaar aur saath hamesha sabse mazboot rahega. Hamesha khush raho!',
      ending: '- {from}',
      sample: { to: 'Didi', from: 'Rudra', hiTo: 'दीदी', hiFrom: 'रुद्र' }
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
  const OCCASIONS = [
    {
      id: 'newyear',
      name: 'New Year 2027',
      badge: 'NEW YEAR 2027',
      qrSubtitle: 'A Sealed New Year Wish For',
      effectMode: 'fireworks',
      subtitle: '24 handcrafted designs across 6 relationships'
    },
    {
      id: 'birthday',
      name: 'Birthday',
      badge: 'HAPPY BIRTHDAY',
      qrSubtitle: 'A Birthday Surprise For',
      effectMode: 'confetti',
      subtitle: 'Sparklers, roses, warm lanterns & party vibes'
    },
    {
      id: 'anniversary',
      name: 'Anniversary',
      badge: 'HAPPY ANNIVERSARY',
      qrSubtitle: 'An Anniversary Wish For',
      effectMode: 'hearts',
      subtitle: 'Velvet rings, champagne, jasmine & candlelight'
    },
    {
      id: 'congrats',
      name: 'Congratulations',
      badge: 'CONGRATULATIONS',
      qrSubtitle: 'A Celebration Card For',
      effectMode: 'confetti',
      subtitle: 'Exams, new jobs, milestones & proud moments'
    },
    {
      id: 'loveletters',
      name: 'Love & Letters',
      badge: 'PRIVATE LOVE LETTER',
      qrSubtitle: 'A Heartfelt Letter For',
      effectMode: 'hearts',
      subtitle: 'Love notes, crush confessions, miss you & sorry'
    },
    {
      id: 'thankyou',
      name: 'Thank You',
      badge: 'WITH GRATITUDE',
      qrSubtitle: 'A Special Note For',
      effectMode: 'gold',
      subtitle: 'Gratitude, good luck, get well & appreciation'
    },
    {
      id: 'festivals',
      name: 'Festivals',
      badge: 'FESTIVE GREETINGS',
      qrSubtitle: 'A Festive Wish For',
      effectMode: 'fireworks',
      subtitle: 'Diwali, Holi, Eid & Raksha Bandhan specials'
    }
  ];

  function getOccasionById(id) {
    return OCCASIONS.find((o) => o.id === id) || OCCASIONS[0];
  }

  function getOccasionForTemplate(tpl) {
    return getOccasionById((tpl && tpl.occasion) || 'newyear');
  }

  function getTemplatesByOccasion(occasionId) {
    if (!occasionId || occasionId === 'all') return TEMPLATES.slice();
    return TEMPLATES.filter((t) => (t.occasion || 'newyear') === occasionId);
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
    ],
    birthday: [
      { label: 'Emotional', text: 'Dua hai ki aane wala har saal tumhe woh saari khushiyan de jiske tum haqdar ho. Janamdin ki dher saari badhai!' },
      { label: 'Funny', text: 'Happy Birthday! Umar badh rahi hai par treat dene ka budget kam nahi hona chahiye. Party kab hai?' },
      { label: 'Short', text: 'Wishing you endless smiles, great health, and a truly unforgettable birthday!' }
    ],
    anniversary: [
      { label: 'Emotional', text: 'Waqt badalta raha, par tumhara saath meri zindagi ka sabse sukoon bhara hissa bana raha. Happy Anniversary!' },
      { label: 'Funny', text: 'Ek aur saal bina kisi refund ya exchange ke saath bitane ke liye badhai! Happy Anniversary!' },
      { label: 'Short', text: 'Here is to another beautiful year of love, laughter, and togetherness. Happy Anniversary!' }
    ],
    congrats: [
      { label: 'Emotional', text: 'Tumhari lagan aur mehnat ko salaam! Dil se garv hai tum par — aise hi aage badhte raho.' },
      { label: 'Funny', text: 'Badhai ho! Ab success ki khushi mein grand party aur mithai dono pending hain!' },
      { label: 'Short', text: 'Heartiest congratulations on this well-deserved milestone! Wishing you even bigger wins ahead.' }
    ],
    loveletters: [
      { label: 'Emotional', text: 'Bheed mein bhi meri nazar sirf tumhe dhoondhti hai. Tum saath ho toh sab kuch poora lagta hai.' },
      { label: 'Funny', text: 'Sach kahu toh tumhare bina din thoda boring lagta hai — jaldi milo, warna main phir se text karunga!' },
      { label: 'Short', text: 'No special occasion needed — just wanted to remind you how deeply you matter to me.' }
    ],
    thankyou: [
      { label: 'Emotional', text: 'Aapne jis tarah saath diya aur bharosa dikhaya, uske liye lafz kam hain. Dil se bahut-bahut shukriya.' },
      { label: 'Funny', text: 'Thank you so much! Tum na hote toh aaj kaam bilkul atak jata — ek chai meri taraf se pakki!' },
      { label: 'Short', text: 'Truly grateful for your kindness and support. Wishing you the very best always!' }
    ],
    festivals: [
      { label: 'Emotional', text: 'Is paawan tyohar par dua hai ki aapke parivaar mein hamesha sukh, sehat aur khushiyan bani rahein.' },
      { label: 'Funny', text: 'Tyohar mubarak! Mithai thodi zyada aur tension bilkul zero rakhna is baar!' },
      { label: 'Short', text: 'Wishing you and your loved ones warmth, peace, and joyous festive celebrations!' }
    ]
  };

  function getQuickRewrites(categoryId) {
    return QUICK_REWRITES[categoryId] || QUICK_REWRITES.friends;
  }

  global.WishBoxData = Object.freeze({
    OCCASIONS,
    getOccasionById,
    getOccasionForTemplate,
    getTemplatesByOccasion,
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
