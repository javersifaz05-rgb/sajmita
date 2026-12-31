// ===== গয়নার তালিকা =====
// দাম বসাতে: price: null বদলে সংখ্যা লিখুন, যেমন price: 590
// স্টক শেষ হলে: price-এর পাশে sold: true লিখুন
// লেখা সব জায়গায় ['বাংলা', 'English'] এই নিয়মে।
// photos: ['img ফোল্ডারের ছবির নাম', 'রঙ (থাকলে)']
const PAGE = 'sajmitabd';

const PRODUCTS = [
  { id: 'set', type: 'set', price: null,
    name: ['পাথরের কমপ্লিট সেট', 'Stone complete set'],
    has: ['হার, একজোড়া দুল আর টিকলি', 'Necklace, a pair of earrings and a tikli'],
    colours: {
      red: ['#d8301f', 'লাল', 'Red'], green: ['#0d5a3c', 'সবুজ', 'Green'], feroza: ['#4fb9b8', 'ফিরোজা', 'Turquoise'],
      pink: ['#e9bcc4', 'হালকা গোলাপি', 'Light pink'], magenta: ['#c22a63', 'ম্যাজেন্টা', 'Magenta'], purple: ['#4b1f57', 'বেগুনি', 'Purple']
    },
    photos: [['g7641', 'red'], ['x-set', 'red'], ['g7640', 'green'], ['g7639', 'feroza'], ['g7638', 'feroza'], ['g7637', 'pink'], ['g7643', 'magenta'], ['g7642', 'purple']] },
  { id: 'jhumka', type: 'set', price: null,
    name: ['গোল্ডেন ঝুমকা সেট', 'Golden jhumka set'],
    has: ['ছোট-বড় দুটি হার আর একজোড়া ঝুমকা', 'A short and a long necklace with jhumka earrings'],
    photos: [['g7644'], ['x-jhumka'], ['x-jhumka2']] },
  { id: 'moyur', type: 'set', price: null,
    name: ['গোল্ডেন ময়ূর সেট', 'Golden peacock set'],
    has: ['ময়ূর নকশার দুটি হার আর একজোড়া দুল', 'Two peacock necklaces and a pair of earrings'],
    photos: [['g7645'], ['x-moyur']] },
  { id: 'choker', type: 'choker', price: null,
    name: ['ক্রিস্টাল চোকার', 'Crystal choker'],
    has: ['চোকার আর একজোড়া টপ দুল', 'Choker with a pair of stud earrings'],
    colours: {
      blue: ['#1233c4', 'নীল', 'Blue'], red: ['#8f1440', 'মেরুন', 'Maroon'], green: ['#0b7a58', 'সবুজ', 'Green'], purple: ['#3f1470', 'বেগুনি', 'Purple'],
      sky: ['#2f9fc4', 'আকাশি', 'Sky blue'], black: ['#3d4440', 'ছাই-কালো', 'Smoky black'], white: ['#eef0f2', 'সাদা', 'Clear white']
    },
    photos: [['g7616', 'blue'], ['x-choker', 'blue'], ['g7617', 'red'], ['g7613', 'green'], ['g7615', 'purple'], ['g7618', 'sky'], ['g7614', 'black'], ['g7619', 'white'], ['g7620', 'white'], ['g7612']] },
  { id: 'silver', type: 'choker', price: null,
    name: ['সিলভার চোকার', 'Silver choker'],
    has: ['গোলাপি আর সবুজাভ পাথর ঝোলানো চোকার, সাথে একজোড়া দুল', 'Choker with pink and sea-green drops, plus a pair of earrings'],
    photos: [['g7622'], ['x-silver'], ['g7621']] },
  { id: 'ghungur', type: 'churi', price: null,
    name: ['গোল্ডেন ঘুঙুর চুড়ি', 'Golden ghungroo bangles'],
    has: ['ছোট ছোট ঘুঙুর ঝোলানো চুড়ি', 'Bangles with tiny hanging bells'],
    photos: [['g7633'], ['g7624'], ['g7626'], ['g7625'], ['g7634'], ['g7623']] },
  { id: 'rongin', type: 'churi', price: null,
    name: ['রঙিন পাথরের চুড়ি', 'Colourful stone bangles'],
    has: ['নানা রঙের চুড়ির গোছা', 'A stack of bangles in many colours'],
    photos: [['g7636'], ['g7635']] },
  { id: 'combo', type: 'churi', price: null,
    name: ['চুড়ির কম্বো', 'Bangle combo'],
    has: ['ঘুঙুর চুড়ি আর রঙিন চুড়ি একসাথে', 'Ghungroo and colourful bangles together'],
    video: 'asol',
    photos: [['g7628'], ['g7627'], ['g7629']] }
];

const KINDS = { '': ['সব', 'All'], set: ['সেট', 'Sets'], choker: ['চোকার', 'Chokers'], churi: ['চুড়ি', 'Bangles'] };

// শাড়ির রঙ: [রঙ, লেখার রঙ, [নাম], [পরামর্শ], [গয়না, রঙ], [গয়না, রঙ]]
const SAREES = [
  ['#a3172a', '#fff', ['লাল', 'Red'], ['লালের সাথে গোল্ডেন সবচেয়ে জমকালো। একটু আলাদা চাইলে সবুজ পাথর নিন।', 'Gold looks richest on red. For something different, choose green stones.'], ['jhumka'], ['set', 'green']],
  ['#0f5a41', '#fff', ['সবুজ', 'Green'], ['গাঢ় সবুজে ফিরোজা পাথর ফুটে ওঠে। উৎসবে লাল-সোনালি ময়ূর সেটও সুন্দর।', 'Turquoise stands out on deep green. For a festive day, try the red and gold peacock set.'], ['set', 'feroza'], ['moyur']],
  ['#1c3f8f', '#fff', ['নীল', 'Blue'], ['নীলের সাথে ঠান্ডা রঙ মানায়, তাই সিলভার বা সাদা পাথর নিন।', 'Cool tones suit blue, so go for silver or clear stones.'], ['silver'], ['choker', 'white']],
  ['#f0b429', '#3a0d22', ['হলুদ', 'Yellow'], ['হলুদের দিনে হাতভর্তি রঙিন চুড়ি আর সবুজ পাথরের সেট।', 'For a holud day, an armful of bright bangles and a green stone set.'], ['combo'], ['set', 'green']],
  ['#e59aac', '#3a0d22', ['গোলাপি', 'Pink'], ['হালকা গোলাপিতে সিলভার নরম দেখায়। একই রঙের পাথরও মানায়।', 'Silver looks soft on light pink. Stones in the same shade work too.'], ['silver'], ['set', 'pink']],
  ['#f6efe2', '#3a0d22', ['সাদা', 'White'], ['সাদা শাড়িতে একটা গাঢ় রঙই যথেষ্ট। নীল চোকার বা লাল সেট।', 'One deep colour is enough on white: a blue choker or a red set.'], ['choker', 'blue'], ['set', 'red']],
  ['#1b1719', '#fff', ['কালো', 'Black'], ['কালোতে লাল পাথর আর গোল্ডেন দুটোই খুব স্পষ্ট দেখা যায়।', 'Red stones and gold both show up clearly on black.'], ['set', 'red'], ['jhumka']]
];

const CLIPS = [
  ['nil', 'choker', 'blue', ['সাদা শাড়িতে নীল চোকার', 'Blue choker, white saree']],
  ['feroza', 'set', 'feroza', ['সবুজ শাড়িতে ফিরোজা সেট', 'Turquoise set, green saree']],
  ['combo', 'combo', '', ['লাল ব্লাউজে চুড়ির কম্বো', 'Bangle combo, red blouse']],
  ['rongin', 'rongin', '', ['ফিরোজা শাড়িতে রঙিন চুড়ি', 'Colourful bangles, teal saree']]
];
