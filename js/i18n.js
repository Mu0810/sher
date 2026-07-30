/* =====================================================================
   दीवान-ए-जॉन · i18n.js
   Interface strings only. The poetry is NEVER translated or transliterated —
   every ग़ज़ल, नज़्म and शेर stays exactly as the book prints it, in both modes.
   The few Devanagari strings kept inside `en` are Jaun's own lines used as
   ornament (the pull quote, the footer line, the loader line).
   ===================================================================== */

window.I18N = {

  hi: {
    /* numerals */
    digits: 'dev',

    /* nav */
    'nav.brand': 'दीवान-ए-जॉन',
    'nav.n1': '०१', 'nav.n2': '०२', 'nav.n3': '०३',
    'nav.diwan': 'दीवान', 'nav.mehfil': 'महफ़िल', 'nav.zaat': 'ज़ात',
    'nav.shuffle': 'कोई भी शेर',
    'nav.theme': 'रौशनी बदलें',
    'nav.lang': 'Switch to English',

    /* hero */
    'hero.eyebrow': 'अमरोहा · कराची · १९३१—२००२',
    'hero.t1': 'जॉन', 'hero.t2': 'एलिया',
    'hero.cta1': 'दीवान खोलिए',
    'hero.cta2': 'कोई भी कलाम',
    'hero.scroll': 'नीचे',

    /* diwan */
    'd.num': '०१ — दीवान',
    'd.title': 'सारा कलाम',
    'd.lede': 'किताब का पूरा सरमाया, सफ़ा-ब-सफ़ा — जैसा छपा है वैसा। जो ग़ज़ल किताब में दो बार आई है वो यहाँ भी दो बार है, अपने-अपने सफ़े के साथ।',
    'd.note': '<b>मतन के बारे में</b> — मतन किताब का है, मशहूर “सही” पाठ का नहीं। जहाँ किताब का लफ़्ज़ मारूफ़ पाठ से अलग है, वहाँ किताब ही चली है (सफ़ा ०८ का “कितने ऐश उड़ाते होंगे” और सफ़ा ३४ का “कितने ऐश से रहते होंगे” — दोनों मौजूद हैं)। स्कैन की टूटी इनकोडिंग, जिसमें “दिल” का “ददि” और “ज़िंदगी” का “लजन्दगी” बन गया था, सिर्फ़ खोली गई है — कोई लफ़्ज़ बदला, जोड़ा या “सुधारा” नहीं गया।',

    /* stats */
    'stat.ghazal': 'ग़ज़लें',
    'stat.nazm': 'नज़्में · क़तए',
    'stat.sher': 'शेर',
    'stat.lines': 'मिस्रे',
    'stat.pages': 'सफ़े',

    /* controls */
    'c.search': 'कोई लफ़्ज़ ढूँढिए … ‘ख़ुशबू’, ‘तन्हाई’, ‘रंज’',
    'c.clear': 'साफ़ कीजिए',
    'chip.all': 'सब', 'chip.ghazal': 'ग़ज़ल', 'chip.nazm': 'नज़्म',
    'chip.qata': 'क़ता', 'chip.sher': 'शेर',
    'c.hidedup': 'मुकर्रर छुपाएँ',
    'c.count': 'कलाम',
    'empty.a': 'इस लफ़्ज़ का कोई निशान नहीं मिला।',
    'empty.b': 'कुछ और ढूँढिए।',

    /* mehfil */
    'm.num': '०२ — महफ़िल',
    'm.title': 'जो सतरें ठहर जाती हैं',
    'm.sign': '— जॉन एलिया',
    'm.next': 'दूसरा शेर',

    /* zaat */
    'z.num': '०३ — ज़ात',
    'z.title': 'वो जो अपने अंदर छुपा',
    'z.p1': '<span class="dropcap">जॉ</span>न एलिया — सय्यद हुसैन सिबतैन — अमरोहा में पैदा हुए और कराची में ख़त्म हुए। उन्होंने ग़ज़ल को दरबार से उठाकर कमरे में ले आया: टूटा फ़र्नीचर, बिखरे काग़ज़, मेज़ पर जमती गर्द, और एक आदमी जो अपने ही आप से रू-ब-रू होने से डरता है।',
    'z.p2': 'उनका लहजा नफ़ीस और बे-रहम दोनों है। वो अपने ऊपर वही ख़ंजर चलाते हैं जो दुनिया पर। इसी वजह से उनका हर शेर एक इक़रार-ए-जुर्म है — और उसी वजह से हम सब उसमें अपना चेहरा पहचान लेते हैं।',
    'z.y1': '१९३१', 'z.d1': 'अमरोहा में पैदाइश — इल्म ओ अदब से भरे घर में।',
    'z.y2': '१९५७', 'z.d2': 'हिजरत — कराची, जहाँ शहर बदला मगर तन्हाई नहीं।',
    'z.y3': '१९९०', 'z.d3': '‘शायद’ — पहला मजमूआ, चालीस बरस की ता\u2019ख़ीर के बाद।',
    'z.y4': '१९९७', 'z.d4': '‘यानी’ — फिर ‘गुमान’, ‘लेकिन’, ‘गोया’।',
    'z.y5': '२००२', 'z.d5': '८ नवम्बर — “कू-ए-जानाँ में सोग बरपा है”।',

    /* reader */
    'r.prev': 'पिछला', 'r.copy': 'नक़ल कीजिए', 'r.next': 'अगला',
    'r.close': 'बंद कीजिए',
    'r.page': 'सफ़ा', 'r.dup': 'मुकर्रर',
    'r.dupTitle': 'किताब में दोबारा छपी है',
    'card.open': 'पढ़िए',

    /* kinds + units */
    'kind.ghazal': 'ग़ज़ल', 'kind.nazm': 'नज़्म', 'kind.qata': 'क़ता', 'kind.sher': 'शेर',
    'unit.sher': 'शेर', 'unit.band': 'बंद',

    /* footer */
    'foot.meta1a': 'सारा मतन किताब «जॉन एलिया» से —',
    'foot.meta1b': 'कलाम,', 'foot.meta1c': 'मिस्रे,', 'foot.meta1d': 'सफ़े।',
    'foot.meta2': 'सफ़ा ४९–५२ की नज़्म «दरख़्त-ए-ज़र्द» स्कैन में इस क़दर टूटी है कि उसे नक़ल नहीं किया गया।',
    'foot.meta3': 'हाथ से लिखा गया — कोई लाइब्रेरी नहीं, सिर्फ़ HTML, CSS, JS।',
    'foot.top': 'ऊपर',

    /* toasts */
    'toast.copy': 'कलाम नक़ल हो गया',
    'toast.copyfail': 'नक़ल नहीं हो सका',
    'toast.day': 'दिन की रौशनी',
    'toast.night': 'रात का सफ़ा',
    'toast.dupOn': 'किताब की दोहराई हुई ग़ज़लें छुपा दीं',
    'toast.dupOff': 'मुकर्रर कलाम वापस आ गए',
    'toast.lang': 'ज़बान बदल गई — कलाम वैसा ही है'
  },

  en: {
    digits: 'latin',

    'nav.brand': 'Diwan-e-Jaun',
    'nav.n1': '01', 'nav.n2': '02', 'nav.n3': '03',
    'nav.diwan': 'The Diwan', 'nav.mehfil': 'The Gathering', 'nav.zaat': 'The Self',
    'nav.shuffle': 'A couplet at random',
    'nav.theme': 'Change the light',
    'nav.lang': 'हिंदी में पढ़िए',

    'hero.eyebrow': 'Amroha · Karachi · 1931—2002',
    'hero.t1': 'JAUN', 'hero.t2': 'ELIA',
    'hero.cta1': 'Open the diwan',
    'hero.cta2': 'Any piece at random',
    'hero.scroll': 'Scroll',

    'd.num': '01 — The Diwan',
    'd.title': 'The Complete Kalaam',
    'd.lede': 'Everything the book holds, page by page, exactly as printed. Where a ghazal appears twice in the book, it appears twice here too — each on its own page.',
    'd.note': '<b>On the text</b> — the text follows the book, not the famous “correct” reading. Where the book’s wording differs from the received one, the book wins (page 08 prints “कितने ऐश उड़ाते होंगे”, page 34 prints “कितने ऐश से रहते होंगे” — both are here). The source scan’s broken encoding, which turned “दिल” into “ददि” and “ज़िंदगी” into “लजन्दगी”, has only been decoded — no word has been changed, added or “improved”.',

    'stat.ghazal': 'Ghazals',
    'stat.nazm': 'Nazms · Qatas',
    'stat.sher': 'Couplets',
    'stat.lines': 'Lines',
    'stat.pages': 'Pages',

    'c.search': 'Search any word … ‘ख़ुशबू’, ‘तन्हाई’, ‘रंज’',
    'c.clear': 'Clear',
    'chip.all': 'All', 'chip.ghazal': 'Ghazal', 'chip.nazm': 'Nazm',
    'chip.qata': 'Qata', 'chip.sher': 'Sher',
    'c.hidedup': 'Hide repeats',
    'c.count': 'pieces',
    'empty.a': 'No trace of that word.',
    'empty.b': 'Try another.',

    'm.num': '02 — The Gathering',
    'm.title': 'Lines That Refuse To Leave',
    'm.sign': '— Jaun Elia',
    'm.next': 'Another couplet',

    'z.num': '03 — The Self',
    'z.title': 'The One Hidden Inside Himself',
    'z.p1': '<span class="dropcap">J</span>aun Elia — Sayyid Hussain Sibtain — was born in Amroha and ended in Karachi. He took the ghazal out of the court and carried it into a room: broken furniture, scattered paper, dust settling on the table, and a man afraid of standing face to face with himself.',
    'z.p2': 'His register is refined and merciless at once. He turns on himself the same blade he turns on the world. That is why every couplet of his reads like a confession — and why all of us recognise our own face in it.',
    'z.y1': '1931', 'z.d1': 'Born in Amroha, into a house full of learning and letters.',
    'z.y2': '1957', 'z.d2': 'Migration — to Karachi, where the city changed but the loneliness did not.',
    'z.y3': '1990', 'z.d3': '‘Shayad’ — the first collection, after forty years of delay.',
    'z.y4': '1997', 'z.d4': '‘Yaani’ — then ‘Gumaan’, ‘Lekin’, ‘Goya’.',
    'z.y5': '2002', 'z.d5': '8 November — “कू-ए-जानाँ में सोग बरपा है”.',

    'r.prev': 'Previous', 'r.copy': 'Copy', 'r.next': 'Next',
    'r.close': 'Close',
    'r.page': 'p.', 'r.dup': 'repeat',
    'r.dupTitle': 'printed a second time in the book',
    'card.open': 'Read',

    'kind.ghazal': 'Ghazal', 'kind.nazm': 'Nazm', 'kind.qata': 'Qata', 'kind.sher': 'Sher',
    'unit.sher': 'couplets', 'unit.band': 'stanzas',

    'foot.meta1a': 'All text from the book «जॉन एलिया» —',
    'foot.meta1b': 'pieces,', 'foot.meta1c': 'lines,', 'foot.meta1d': 'pages.',
    'foot.meta2': 'The nazm «दरख़्त-ए-ज़र्द» on pages 49–52 is too broken in the scan to reproduce, so it is left out.',
    'foot.meta3': 'Written by hand — no libraries, only HTML, CSS and JS.',
    'foot.top': 'Back to top',

    'toast.copy': 'Copied',
    'toast.copyfail': 'Could not copy',
    'toast.day': 'Daylight',
    'toast.night': 'Night page',
    'toast.dupOn': 'The book’s repeated ghazals are hidden',
    'toast.dupOff': 'Repeats are back',
    'toast.lang': 'Interface language changed — the poetry is untouched'
  }
};

/* helpers shared by app.js */
window.I18N.t = function (lang, key) {
  var d = window.I18N[lang] || window.I18N.hi;
  return (key in d) ? d[key] : (window.I18N.hi[key] || key);
};

window.I18N.num = function (lang, n) {
  var s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if ((window.I18N[lang] || {}).digits !== 'dev') return s;
  var DEV = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return s.replace(/\d/g, function (d) { return DEV[+d]; });
};
