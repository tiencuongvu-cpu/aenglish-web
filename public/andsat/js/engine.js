/* ADSAT engine: question lookup, test assembly, adaptive routing, scoring, saved progress. No page code here. */
(function (root) {
'use strict';
const MG = root.MathGen || require('./mathgen.js'), CT = root.Content || require('./content.js');
let RW = [], RI = {}; const cache = new Map();
const setRW = a => { RW = a; RI = Object.fromEntries(a.filter(q => !q.lock).map(q => [q.id, q])); };
const setOf = q => q.id.split('.')[1];
const isMock = q => /^t\d/.test(setOf(q));
/* The browser gets a light list of every question first, and the full text in parts when a page needs it (Bank in js/sync.js):
   one part for each mock test, each Reading & Writing skill, and all written Math questions together. */
const partOf = q => isMock(q) ? setOf(q).match(/^t\d+/)[0] : q.sec === 'M' ? 'M' : q.skill;
/* whole bank -> { q: the light list, parts: { name: questions with their text } }; used by the server and the book printer */
const split = a => { const parts = {}; a.forEach(q => { if (!q.lock) (parts[partOf(q)] = parts[partOf(q)] || []).push(q); }); return { q: a.map(q => [q.id, q.skill, q.d, q.v || 0, q.type || 0, q.lock || 0]), parts }; };
const fill = a => a.forEach(q => { if (RI[q.id]) Object.assign(RI[q.id], q); });
function get(id) {
  if (id[0] === 'v') return root.Videos && root.Videos.q ? root.Videos.q(id) || null : null;
  if (id[0] === 'r') return RI[id] || null;
  if (!cache.has(id)) { const [, t, s, spr] = id.split('.'); let q = null; try { q = MG.make(t, +s, !!spr); } catch (e) {} if (cache.size > 800) cache.clear(); cache.set(id, q); }
  return cache.get(id);
}
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
/* The bank grows, but a code or a test must keep its questions. BANK[v] = how many math templates release v has;
   a Reading & Writing question added after release 1 carries its release in `v`. Written by scripts/andsat/freeze.js. */
const BANK = [0, 281, 281, 281, 378, 378, 378, 467, 582, 582], NOW = BANK.length - 1; const TIX = {}; MG.templates.forEach((t, i) => { TIX[t.id] = i; });
/* from release RET on, sets leave out the templates in MathGen.retired */
const RET = 7;
const TB = {}; MG.templates.forEach(t => { (TB[t.skill] = TB[t.skill] || []).push(t); });
const ORDER = 'EMHX';
/* one math question id for a skill; tries to give a student-produced response when asked */
function mathId(tpl, seed, spr) { const id = `m.${tpl}.${seed}`; if (spr) { const q = MG.make(tpl, seed, true); if (q.type === 'spr') return id + '.s'; } return id; }
const PLAN = {
  1: { sk: ['LE1', 'LE1', 'LE2', 'LF', 'LF', 'SYS', 'SYS', 'INQ', 'EQV', 'EQV', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P1', 'P2', 'P3', 'P4', 'G1', 'G2', 'G3'], d: 'EEEEEEEEMMMMMMMMMHHHHH' },
  E: { sk: ['LE1', 'LE2', 'LE2', 'LF', 'SYS', 'INQ', 'LF', 'EQV', 'EQV', 'NLE', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P5', 'P6', 'P7', 'G1', 'G2', 'G3', 'G4'], d: 'EEEEEEEEEEMMMMMMMMMMHH' },
  H: { sk: ['LE1', 'LE2', 'LE2', 'LF', 'SYS', 'INQ', 'LF', 'EQV', 'EQV', 'NLE', 'NLE', 'NLE', 'NLF', 'NLF', 'NLF', 'P5', 'P6', 'P7', 'G1', 'G2', 'G3', 'G4'], d: 'MMMMMMMHHHHHHHHHHHXXXX' }
};
/* harder than the real test, same skills and places: mock tests 9 to 12, then every even one from 14; the others stay at real-test level. app.js writes the label from hardMock */
const hardMock = k => (k >= 9 && k <= 12) || (k > 12 && k < 100 && k % 2 === 0);
const HARDER = { 1: 'EEEEMMMMMMMMHHHHHHHHXX', E: 'EEEEEEMMMMMMMMMMHHHHHH', H: 'MMHHHHHHHHHHXXXXXXXXXX' }, harder = seed => seed > 100 && seed < 200 && hardMock(seed - 100);
/* Math of mock tests from MOCK1 on: fixed lists of templates (two characters each: place in the template list, base 36), in the order Module 1, easier and harder Module 2.
   Written by scripts/andsat/mock-math.js, which only adds tests; a test that is in the list never changes. All were chosen again on 2 January 2027, before the first class, so that question types come back less often. The math tests (math:N) still draw from bank release 1. */
const MOCK1 = 1;
const MOCKM = {
  1: '5v130m52fr0b006440fhe60d9qe229dn6a8e9v4lad8n f40rfodf2653145e3h04e88448g4e34uek6u3idk119k ddf6ele949fs3i0z5a9b0e7c9icg9k8u2d03bb972l3w',
  2: '3rey4s0g061x3qg0948o0nd316fl39ej0s41ab8la64k d8dl22em0xea0ad1e162fy3s6t9s1015dhdudx19ag8i 3zg1dx85ewfq961kaa8v8d6w178x8g0p0v9y5kb786am',
  3: 'g2d7eh1pe5fkdj5f9offdg8sdzdv590i388wco90983a 6sdmdc7m1m471i4v4h6g9282fz8q9pe4d28pdb0c758k ev9ff90ye4fx258k4dbk7u189laf878c9u8zb0ap5d6x',
  4: 'dyfa1td01b694ifi553k8395814302fw4y577n99a18m esen71cz7j533y0r1efv3ufn54di8r934t08de4c8y9n di5x58ft93dw1f0w9dae7e3mbr121acf9x91anb13x5c',
  5: 'eb14dsdfd51y0kegg5079rdoe74jfgeo7d4w4x9w3t8j ez2a0xet6rdpfof5e14ve884dh154n3jd67b0t0h8h89 ex191s2ef31z0t7v883ccma97z098h9m9aa0b22i4zb3',
  6: '5m6s0qdl53fb37dme04ue373f027014m8q568a7x0fc3 5e3y13em0b524sfu4h3h108pdrd4fpd97l5465217t9j er23dr4t10dad46vb89j2b8y807wbta88b0l2n30b6b5',
  7: '1i040ae57a0r62d13s92fj7odq9e5nf28r7y119n8i9c 267m3qcz0xfe52e13rd80o9seea7e99p9ge2fm743l5a 9pfz156h1cde828uag246o3l7t9i0542ch4bb42f5b8t',
  8: '4h6m4vcz47fvdc7j4ne8dk8p0c543b0h3u0za21g5y76 4idy06djfu6rdp00d7ea960d94e60yf77k168o720j1o 3j7be9efdt7kd28xc28n0e8v5acn660j20899t3vaz51',
  9: '0b645e52406ufsdn1h84e2dd9z037c9k8g4l1r9v2g2l f40mfr00130ge63i0dg39q95fc4y59298e7u170vcgbl fpd99bc82d176j8z8l184abmaiaq50978f4qar4ocvcl',
  10: 'g04s3r1mecfq85166t0s968o1a410p9y4k1kbe8d46ak 1xey0g223h3qfydx8sdbfl4894dhd39sa5578mad8w90 e6946w0v8ka4908eaaadc9a5aj2p4r3w44craxb33ob7',
  11: 'fkd8g214dgf8dze459259fdu9u989l3aa3bs8w7ucd5d d75fdj0xdf5v8s5o393z9o0y9qfx582ccg4d758c8j91 ep8s911d4d8c7512575qaf87ap7fck2q3e4p864zb05c',
  12: '4i0menfi55588193389502di3m9d0wae6c7e8ma6456q d0dy1e3q53e1dx19e708fn493k5h4y837nbrco4x99ab 0y835p9m8h99br5j4w7n8j9x6zcq3xb17iao4fb23p2i',
  13: 'd50kf5es3y26ds2a1q0t5g1ze74j4y07194x7v3c7z56 7adf0rfa711yehe5134vd62edo8q4tdb159reqdw3t09 9r4tg1dh9o4ufd8i3ta9cf9a88bf8ybla09w77b5b63n',
  14: '6sdl530qe0e3d42710436deucac37w9j8b808ncmal30 egfoeb0xdm14g4015u8q92da217d4m8r7x8u0fa18a9i 4m8q6v09co0l7xbk0fa18ub9am8t2mb45b3f2n7r2j2f',
  15: '6ge17m37ete50a1b159g9p9s8rf174820i117t4b05a8 fu4s5m6rem221352d106923se99ede7l6n0oe84n7y9n ft5wfm0o3s92d65a7y3l189i9n2b6o8lab8xas51anbh',
  16: 'dj7jdp4h63ei0h8pfz3j544n8v0z245y5i428g0e3g3d 4vfedy47ezdce97bdke86ifjd20c3u238z1a124lag89 3u3b898z0j178a90ch8k1ac2cwazctcs9t6e3vav50cb',
  17: '0g040x0bf4fvfr52e2el1n0ddtd99qe9g3038h9cbm9k 0r6m7aea003r694i3h136u8o7k4c96164084dde4cn8i 6be80c9608dxfx4a9v4l579b2dc820b891cn8f2lar97',
  18: 'd7czdm4se68oflf3851694f7aa9yc90v9z41764kaqba 3q141i3rdy4vew72d33i590s55dnekfy4w8w0pad8d6w da721k9l8d0p6w7c12be8jagbv9h2pb7aj3w2g4qb35c',
  19: 'g20rfkdfd85v1471ed1v8sdze439590n3z5q988w7u9u g0e11p3q061tfu4hdc62588p6t0s7393dg540y9f4d3a do93dg588401f9a4af8m1o87cg564w4d758ccu4z4p4o',
  20: '3h1353fb95fp81dv2c1j9edi6j1d7e9d8n9m0w9x2iai d0ey0m1edj4i0y5583fw4u25e7dk3kfn8yae9jbt3m18 550y3ma9bt7z8eae8y8i5p3a86ci4rb2b1cpc1auay5d',
  21: 'd53ye51yen262a0k9r9o1f19ex4t38dhf67v5a884xa0 fod14vg0fi0b0x525fdsfce7290tdb074y4j156a3t9a 4u4y6nfw7l0t485j8b3ccf091r8ucm9a3t8lb0b53xb6',
  22: 'eh0q7a534me0eveee38q10027w7n0l996v9w80bk8tao ez6sdlf500dye2g4de7ddd948rfs95dw7x179j8k0fca e7a70f057xa3coca18ad8x9j3natb42n5b704g2fac3p',
  23: '0afu6g7me11x37dl159g8r9pefd6ft92dr7y8g7t9i66 e54sd0225m690x14em06829sg1273i493s4j21431157 23827b9sd243fmbf172b114b9n1a8k6cbl3lap51503o',
  24: 'djdp7jfe3u3b1l0i4n8p1c548z8h0ja5a8898vch3e9t fo4h6r4v1mdc0h3jd4e8dxe92efzdq831g0e0za2908j 4j6590aba20e578j8a1g0z242y303f3v2zaz44an97cj',
  25: 'fv0g3r044i1p475296fd9q7408e95u0ce89bb9912d03 0b0rd1d7egfr13es0xdye60dd94c1s8ofjfxg5e25642 e29f0dd9de5ofy9v9kc24a20564lcn12bs4w2l2harb7',
  26: '4s144vdm5h85ekd36bda160o9l6wbmaa9yag0v9c2p5c 3q4hczetfid794du7oe43sff6he6fq404k8m8i8w8d7c e63s8y9z7c8d4kc36o768m8iaq2g9h8faj4q36ckb3cy',
  27: 'df1i000r1eea2664588s5993do7k0se473a141877u9u g2fkd8e13qe5faey71ds8o2919dz01dgdx6i3z4t8w8c 7294dg84db8ofnaf8ca68n0pc88l429x8wa44p7g4z4o',
  28: '625m5v3hdz0y3955didn2c955acg7z3a9ma9c99daw5d d0130m0b531t9rdk7d811q4u3k1zg38q758u0w185i3m 1z838u0wb818986j758x4d3mak2iam2m4rb2c03w7qb6',
  29: '0x0k3y1ye56md5f44y19e77l0tfw489o5w097v3c3t5j eg1mdyez06dcdj2ad152dh274t6u9e2515dt9r4u4x1a d44u4t5n2edh6dcm1ocf1a7wa0888k4x7e8bb0b5asb1',
  30: '537ad80qfp1002e06t81e3eibt175y9a9j1d80055b2q 13f56s22g0e18q384m928r0h8pdwfz078eca9i7xa30f f14m7x8g119wae8e0l6v0fca8t2fc52nb43p784e30cu',
  31: 'dl376rese16gfueb15929g9pd2823i238r8h4b7y1r9n 4s0a4v147m4hem3rfifb1h43969s7bftdd5449d6577t fx21dxfhdq8q013l998j9i8v577tco8zbl2b503n3xbj',
  32: 'dpfedc1tec8pfsfm3b0i4j548la84l0z0e0j90bk3d3v 06djcz524ifof293e90n3z633j4ng43ubfchab128n91 fj3u5p8a568ibrab2412ad8mauap51az2u97al3o2y9t',
  33: '47endyeh521xfv0g0ce2e89q089fe90d1n9v204wcn03 13f5690b14fr7j0x043r4c58fledfy9s1696ded99b9k 4cdefy85f09r9689ch918y18769kc25i2d9bb72lar3g',
  34: 'd74sd071g5dv4ne616403s5g9c9y1k6w9l5q8x6o5c86 d1143q4vdm1p8s84drda6ue465g1fq590v4k8d11a57c da650v8n6c4a8u8da5cf5a4k3facaq7p2patb3b6cs2g',
  35: 'df000rfads1i3q268odo7o0s588s72941c8w87a69x42 fk4h4ie522g2dmeyet4vdg93dbdu593k295oe4d37u8k dg59du5o7493e48k66af9m7uaaa41a8c419u8fcj4o4z',
  36: '0mfbcz1355ef0ydkdz397d833m9dbm7zagcg0w6j2i5d 533h6s4h0a0b9of3g319die795ejeu4y759z988za93a 84959z8g1798a28j75bs4x7n4p7fbi4q3wb2aianaocl',
  37: '1ed5062aeze5141y190t9edtdn9o4t4uew7e3c7wc87v dyg0040kf43h4i5v5e0xe70o1507dhe84y2710fncm3t e7dh8q4y9seq3z88a9a0c39j3t8vcmb9118bah3ecib5',
  38: '4h7a3y534m1ze3d46i0hel251o8h0p055y09807xb430 e16m0qd8fo0x8r5hfz6t2ee08110dx8p8l8e9w0fa30l dw108z8e0f57a30lb89w6v7y6p3p2f7s4rb1ctcp5b8t',
  39: '6mdl377mem6re1526h7315826d4992d28r9n3l9a7t9i 0kfu4sfi4v5fdj1m7j3r01dd5ne2549pe6233idx4b56 3jdqdi8121549p5j7c120zco2b3a56be8mbtb0463n50',
  40: '69fe4id1g49g3uft8pd90nd6908i0e8l99bl1d4l6z51 131tegdcdj64fx853b94fm4j43fsdbe0185a8y4d8nae db018yaebr4w180j5a5p8a24c7ap707g2n97b7az4e3x',
  41: 'f5en0gg20b1bfrdye996487b38e8160cev9v899b9k91 1pfv3r1x525m22g00x0afj0858e2020d4c9r9q9f1a8x 9rfx853ke2de0dc98xbf208ka18u8n761r03cx2l9tas',
  42: 'd04sdm713sd3e684drda8s635i1g2da89l0v9cc2b3b6 14d74vdf13476ng10i8oflf14n83550ybk4k9ycn8dab epdx1a8d8gcncf9y4x4k8vad7iax3o44cear2g2p5cbz',
  43: 'fkeafaete50r003q9359fwdo58du40e4dgaf8c9m1k9x d8fo0kdcdf4v6gds04eh7kf26u8o94298q160s4j7u8w dd8ofq7o9f6a0s9uaa4a87ch8w17118j5qa54o4z86aq',
  44: '26egczdj1qdkf895ee0ydz553c9z7n3m757z0w422i5d 1idp3h4h7j6s9q19eu83724u39fy4tfg9d578z8b8h7u 9483ag4d57ab8h7u566o668z2takam4pat4q8f786xb2',
  45: '2ad514f4040m2206e74y9s8qejfn4tdh3za4b97w9j98 0a5362g01y373re5fb0x074udt270te39e195x9o7vcm 197ler3b0te04u8m8812a9bs7vcmc8a0413t2fanckb5',
  46: 'fo3y531e4m10eq2e0h1vd46t097y6j8l8i050p804rb4 7a4h0qd7eb52f0e3749215g58rex4n1z7x0l8e0f0z9w 4jfy4b0z4wb86v7x0f8b6c9wcyau8t5b30ao7750bub1',
  47: '1m37em7mezdle113di54821f3jfzdq9p8r8k3a9n9a6w 5f4s6mfu524vd8e5fi4i81151s23d2dwdng33i929i7t fpf915e39281219i7t2b183l5j5a8y0l8eca4fb0cval',
  48: '4ies5md12cfcd63u8pa7fm43908a4l0e8u8g0j7eb7av 0b5vdc0x5e6re9db739g9og44901dx858n7c91a28j8v 08g1cg8n998x24917c1a17a2bdbp4gap3n3g2n513xaz',
  49: 'fren3rg2dy0g470k96fje81602e20c383k5p9k1o1r56 0bfv1td03h0xds527jfe9r0de99q93e4de8sfted209b 23e99rde7b7k8589a19v8v9b1d8j4x20c9c33v2l979t',
  50: '0a1xd04s84e63s0ifs6b8s0ocfc29l9c8ma85i0v2gaj 14d76sdmdf4vd30d1h4cep25587d4n5911adbr8d4k12 4cdx4kbf9dbrco1157blae8d3p3fb3b6cjar5c2m4z3w',
  51: 'fkdmeh00dp3q0rfa931j9f8o58ewdgddfx9x189maf8w dfe171e51b13f5dj1yeydvd9590s7odae44029dz8l9u 0s59075hdve49e2d87aa9u8h76a38zch12a686b52p4o',
  52: 'etdjczea551l9q6u0yfq95390w424a7z8i6o8c7n2i9h d8694hegg00qfldz729483dk8qd2e7f74w7u3m5a8yab f7943m3c5acnabad4d88be7u4qby4pb26x2f45aq5d5b',
  53: '2606eb4h2ad50m144tei3b19e065e74ufn417w3tbk98 dc0x1p0422fb53e5fi7a4y10dt0t3z7l3i8qdhf69j7v dbdh8q0t1s4ydwcm4wa4a98kc89j037v8lagat70503o',
  54: '6m044v53f25g4mdofyg50h109w7y80bm6v8ba0178tb1 3y52640b6g7j48d94j9s54e3271z5o8r7x0z09058x75 9s6i0z0l8y4b0f7x1a098g05b47i30cqclcw4rbw5sam',
  55: '7mfu62dlf437e1ez823j15di92dq9p545x9n6w569a9y fo133h52fed7e51efv4s21dne3d4g3818r9oec0n7t9i 9odn21e3fw838rca3l5q2b7t9z9i8x8e8n8ucrb7ai5l',
  56: 'e54i6rd1fzfdg18p5nf33u9g0e8a3a0j910p4lbs512l 7a1t3rd8dfdy0801er43efe8494ng4169024cg8j8v4x 967ob88j8m908va599cg247c2napazay3ganbo3xb6ao',
  57: 'fr0xg20k0bfv525m6n9rd6e985e8f93ke29k9v669ba1 3rdy5f140gdsem136sdcf07k16e60cfp4j937b384x89 fpdr3z3i294j0c574x12185j6c201k898h117ral3vb0',
  58: '5v1x473y848sdx3sd3ex7de68d9lco8zae9d8wbf3d5c 4s0a3q4vg00q5874defm9555020d0ia7a28i0v4k7eb9 1674cfb9a20v4w5a9c8i874k7pcu974zc63w3fawar8f',
  59: 'd0dp1idm13f55edff12ce48o590s9e07dgch8k9m9u76 00eh3qe13hdj0r7j711yddfhdu58eu93fxdz9f0y178g 0893dddkfj73497z0w179xbtaac98y5paf8g2g2p4ob5',
  60: '4sdj0reyd2fl554cedeo9q403c7uab88c3cn1a425bb2 d7534hfk22cz1n949581e74n43fgek0d2da84a8l8c8u 01ffbebr8l8c8x3m2d5675a886ax2i2faq4p4q44cib3',
  61: 'fb1b14262ad5060m6t4u194tdh0ie00t8q1o1g417w03 foe50x4h5369000genfidw27dbe76h4ydz2e0yda7v3t 1ze758dbda4ydwag0z9ja9987vcmbl3t8na43e509t6l',
  62: 'eb0471fa3b4m1s10fy9s54630f6v124d8b800l9a8t30 1peg534i4v3r7l39d97294fn15dt7bdo915y099n8m7y 1hdt8u5yad8m7ya37x098j8v4rcvb1cs45clb4ak3o5d',
  63: 'd8dl7mdse1fe1mfu838rdne3di15d4259p5q051r189i dc370b4vdy526s226geag30h9ofw928pe95u48967t3l 820y9o9592814n6j3l6w4a572b9w1d8e8hbkcqb72q7g',
  64: '3q6rd17a6ael8p5w0n96383u4l7n5a99c2908a0jb62n 0q0ae5646mdf9ge221e89rfz8sg1ft3j9n9y0e91b811 94210ec87t4b9n91178g7ebs3p51aubc782l2zamazai',
  65: '1e0kcz1tem3r525fe985e83kfqdr294je29k9v4x209b 1yg20bfr0xfvdy3hes141q1v3z0c3i9re616d6dv114w 0og49rde0c6u0d8k6c114w3a667c6o24898zb5465cb0',
  66: 'ez3ye537dx848sevf87kfm3sa09l9ybm8i87co8w97as g0d7530b130g0223e4e67d1c1fdqfc160v8d4k7zcf8y e6160v8y1a8dcf8xcaae9x4kbbctataparay5r4z3ncr',
  67: '5edm69137jd000470s59epfx078odgej939c7z569mch df4sdcdpfietfv1x4vf455dz7o8q9fe408d373dh8n0w 08d3f6e4fwdv3j8laf0w9d0z768nbtcg8jc92g3v4o3x',
  68: 'dj62g04s9e9q55duerfffs279u8va69j883c7u425b2i eyeafk5m0r3q494t82584ue0g50143dd8c125718aacn 5hdkcn8u8c3m2dbea28m57124p4q3f2f3w8tck2y86ac',
  69: '6s4h0xf506fb140gd2dw0t742e4y19eoe7987w037vbr 264idfehd51b532a0m0r8q406b4u4tfjdbfpda103t8h 8q4t58e0dh3i725j8ha93t8bag419zbfa49w509tb3ci',
  70: 'g24i53049sdtdo1039fg547bb97x0l8gbl6v7ya58fb2 ege164fo1p4vd90i4m15dzfn3bdd8r4c17800fa88zad 4m4ucmaaa35p91090f1o189a7s6z4g303o4r5daqb4aj',
  71: '5222dl1md5fueb6gd4e315di4n0y5u830h4a9i3l5a2b 7m0kfe5md81ye10a713r9o8r9548f08p819pfy92058k 95819o3z8rfh9205808ead1g9nab6w179075ao4fbzb7',
  72: 'dy7ad16rft385x3u9694ekeu0e4l991a8j8ab84b2q2l 4vfi3h0q0re59p6da7db256n828pd67l8x4x8i7e0j7t 238p4w0j8z6ja17e8k8i7t1razb12pam3pak7q51cccj',
  73: 'd75f0kfv14frcz5v4je885e21qe90o5o0c113a9b7n9k 26fk0x4h0be1ds1tfaesde3k939g9r0dfq8s02g38l56 9r8s0dg301821nc34x4d89208y247cc88x8n45anb0b5',
  74: 'e5fo1e1be62cdn84213seq16879xa09v8w9l660v444z 13523q3ydc3729f7g14y59flf21v0ydxco0p8m4k7z8d 7ddxca0z8d8mcf9yc2ae8u6c97b6ar4e3nap5ccp2nau',
  75: 'd0dmdfdp3r5e13ete40s73f99f8o3j1zd3a86o9m568l 691i470b004s7jdy5371fw59dg93436u071h08550w8v 6b5907dz3bd9dq1k7z0waf768vcg57129d8h7f3xbg2g',
  76: '374sdj4v1lfzfddkdv6t55ee8g9jcn4k9c3c887u678t 3q0aey3h3yf4fxfme3dr9q96e0dgfsei18915a2d9u8j 1f93co3m9ucha6180p91a28c2m3v5b4q9h3w4pcx2f2i',
  77: '2a0r0meh0g62260xecd24t0tdh58fj198q7w9w418ba4 0q00en06144hg0536m6se7fp834ydae06i9e4u103ta9 f6e7e072defc4y3t0390a9179z423lagbk7v30504o70',
  78: '4i041xfi3i396h9s545n0n6acm0l4w7xaa0f8z9a5db7 e1fueaemd864g5dd4ud615di74494m10981a7y6v9i8n fq1j091a5i8k6v989n7y5a2d869tcv3oaxb3b2b43gbx'
};
const MIX2 = { 1: 0, E: 1, H: 2 };
/* template list -> question ids; at most 6 of them with a typed answer */
const seal = (tpls, seed, which, r) => { const ids = tpls.map((t, i) => mathId(t, seed * 100 + i + (which === 1 ? 0 : 40), true)); const s = ids.map((id, i) => id.endsWith('.s') ? i : -1).filter(i => i >= 0); const keep = new Set(r.sh(s).slice(0, 6)); return ids.map((id, i) => id.endsWith('.s') && !keep.has(i) ? id.slice(0, -2) : id); };
function buildMath(seed, which, used = new Set()) {
  const fix = seed >= 100 + MOCK1 && seed < 200 && MOCKM[seed - 100];
  if (fix) return seal(fix.split(' ')[MIX2[which]].match(/../g).map(c => MG.templates[parseInt(c, 36)].id), seed, which, MG.kit(MG.rng(seed * 31 + MIX2[which])));
  const r = MG.kit(MG.rng(seed * 31 + ORDER.length + (which === 1 ? 1 : which === 'E' ? 2 : 3))), P = PLAN[which];
  const ps = MG.kit(MG.rng(seed * 77 + 5)).sh(['RAT', 'PCT', 'DAT1', 'DAT2', 'PRB', 'INFS', 'CLM']), gs = r.sh(['ARV', 'ANG', 'TRI', 'CIR']);
  const slots = r.sh(P.sk.map(s => s[0] === 'P' && s.length === 2 ? ps[+s[1] - 1] : s[0] === 'G' && s.length === 2 ? gs[+s[1] - 1] : s)), ds = (harder(seed) ? HARDER[which] : P.d).split('');
  /* the skills with the fewest free templates choose first */
  const out = [], easyX = which !== 'H' && !(which === 1 && harder(seed)); const want = r.sh(ds);
  slots.forEach((sk, i) => {
    const all = TB[sk].filter(t => TIX[t.id] < BANK[1]), free = all.filter(t => !used.has(t.id)); const pool = free.length ? free : all; const w = ORDER.indexOf(want[i]);
    const best = Math.min(...pool.map(t => Math.abs(ORDER.indexOf(t.d) - w) + (easyX && t.d === 'X' ? 3 : 0))); const t = r.p(pool.filter(t => Math.abs(ORDER.indexOf(t.d) - w) + (easyX && t.d === 'X' ? 3 : 0) === best)); used.add(t.id); out.push(t);
  });
  out.sort((a, b) => ORDER.indexOf(a.d) - ORDER.indexOf(b.d));
  return seal(out.map(t => t.id), seed, which, r);
}
const LIM = { R: 32 * 60, M: 35 * 60 };
const mod = (sec, title, qs, limit) => ({ sec, title, qs, limit, ans: {}, mark: {}, elim: {}, time: {}, left: limit });
/* College Board's order: the two Standard English Conventions skills are mixed, easiest first; every other skill keeps its own group. */
const isSEC = q => CT.SKILLS[q.skill][1] === 'Standard English Conventions';
const rwSet = s => { const L = RW.filter(q => setOf(q) === s), c = L.filter(isSEC).sort((a, b) => ORDER.indexOf(a.d) - ORDER.indexOf(b.d)); return L.map(q => (isSEC(q) ? c.shift() : q).id); };
let mockFor = null, mockList = [];
const mocks = () => { if (mockFor === RW) return mockList.slice(); const n = [...new Set(RW.filter(isMock).map(q => setOf(q).match(/^t\d+/)[0]))]; const sets = new Set(RW.map(setOf)); mockFor = RW; mockList = n.filter(s => ['a', 'e', 'h'].every(x => sets.has(s + x))).sort((a, b) => a.slice(1) - b.slice(1)); return mockList.slice(); };
function start(kind, key) {
  const base = { kind, key, id: kind + '-' + key + '-' + Date.now().toString(36), began: Date.now(), mi: 0, qi: 0, practice: false, phase: 'intro' };
  if (kind === 'full') return { ...base, name: `Mock test ${key}`, mods: [mod('R', 'Reading and Writing, Module 1', rwSet('t' + key + 'a'), LIM.R)] };
  if (kind === 'rw') return { ...base, name: `Reading and Writing ${key}`, mods: [mod('R', 'Reading and Writing, Module 1', rwSet('t' + key + 'a'), LIM.R)] };
  if (kind === 'math') return { ...base, name: `Math test ${key}`, mods: [mod('M', 'Math, Module 1', buildMath(200 + +key, 1), LIM.M)] };
  throw new Error('kind');
}
const right = (q, a) => { if (!q || a === undefined || a === null || a === '') return false; if (q.type === 'spr') { const v = parseSpr(a); return v !== null && sprOk(q.ans, v, a); } return +a === q.ans; };
function parseSpr(s) { s = String(s).trim().replace(',', '.'); if (!/^-?(\d+\.?\d*|\.\d+)(\/(\d+\.?\d*|\.\d+))?$/.test(s)) return null; const [a, b] = s.split('/'); if (b !== undefined && +b === 0) return null; return b === undefined ? +a : +a / +b; }
/* exact, or a decimal that fills the box: truncated or rounded at the last digit that fits */
function sprOk(ans, v, raw) { if (Math.abs(v - ans) < 1e-9) return true; raw = String(raw).trim().replace(',', '.'); if (raw.includes('/') || !raw.includes('.')) return false; const body = raw.replace('-', ''); if (body.replace(/^0(?=\.)/, '').length < 5 && !(body[0] === '0' && body.length >= 5)) return false; const d = body.split('.')[1].length, k = 10 ** d; return Math.abs(v - Math.round(ans * k) / k) < 1e-9 || Math.abs(v - Math.trunc(ans * k) / k) < 1e-9; }
const sprErr = s => { s = String(s).trim(); if (!s) return ''; if (/[^\d./-]/.test(s.replace(',', '.'))) return 'Chỉ nhập số, dấu trừ, dấu chấm và dấu /'; if (s.replace('-', '').length > 5) return 'Tối đa 5 ký tự (6 nếu là số âm)'; return parseSpr(s) === null ? 'Chưa phải là một số hợp lệ' : ''; };
const B = { E: -1.3, M: 0, H: 1.2, X: 2 };
/* As on the real test, two questions in every full module are tryouts and earn no points; which ones is only told after the test. */
const trial = m => (m.qs.length === 27 || m.qs.length === 22) ? m.qs.filter(id => { const q = get(id); return q && q.d !== 'E' && q.d !== 'X'; }).sort((a, b) => hash('tr' + a) - hash('tr' + b)).slice(0, 2) : [];
const real = m => { const t = trial(m); return m.qs.filter(id => !t.includes(id)); };
const count = m => m.qs.filter(id => right(get(id), m.ans[id])).length;
/* Our own rule: weighted share of module 1. College Board does not publish its threshold. */
const route = m => { let a = 0, b = 0; real(m).forEach(id => { const q = get(id), w = { E: 1, M: 1.15, H: 1.3, X: 1.4 }[q.d]; b += w; if (right(q, m.ans[id])) a += w; }); return a / b >= .6 ? 'H' : 'E'; };
function next(S) {
  const m = S.mods[S.mi], n = S.mods.length, k = S.kind;
  if (k === 'full') {
    if (n === 1) { S.rR = route(m); S.mods.push(mod('R', 'Reading and Writing, Module 2', rwSet('t' + S.key + (S.rR === 'H' ? 'h' : 'e')), LIM.R)); return 'module'; }
    if (n === 2) { S.mods.push(mod('M', 'Math, Module 1', buildMath(100 + +S.key, 1), LIM.M)); return 'break'; }
    if (n === 3) { S.rM = route(m); const u = new Set(S.mods[2].qs.map(id => id.split('.')[1])); S.mods.push(mod('M', 'Math, Module 2', buildMath(100 + +S.key, S.rM, u), LIM.M)); return 'module'; }
    return 'end';
  }
  if (k === 'rw' && n === 1) { S.rR = route(m); S.mods.push(mod('R', 'Reading and Writing, Module 2', rwSet('t' + S.key + (S.rR === 'H' ? 'h' : 'e')), LIM.R)); return 'module'; }
  if (k === 'math' && n === 1) { S.rM = route(m); S.mods.push(mod('M', 'Math, Module 2', buildMath(200 + +S.key, S.rM, new Set(m.qs.map(id => id.split('.')[1]))), LIM.M)); return 'module'; }
  return 'end';
}
function eap(items) { let a = 0, b = 0; for (let t = -4; t <= 4.001; t += .1) { let l = -t * t / (2 * 1.7 * 1.7); for (const [d, c, ok] of items) { const p = c + (1 - c) / (1 + Math.exp(-1.25 * (t - d))); l += Math.log(ok ? p : 1 - p); } const w = Math.exp(l); a += t * w; b += w; } return a / b; }
/* estimate on the 200-800 scale: 800 needs every question right on the harder route */
function score(mods, hard) {
  const it = mods.flatMap(m => real(m).map(id => { const q = get(id); return [B[q.d], q.type === 'spr' ? .02 : .2, right(q, m.ans[id])]; }));
  const all = n => Array.from({ length: n }, (_, i) => i); const N = real(mods[0]).length, lo = -4.3;
  const ref = all(N).map(i => [i < N * .32 ? -1.3 : i < N * .75 ? 0 : 1.2, .18, true]).concat(all(N).map(i => [i < N * .3 ? 0 : i < N * .82 ? 1.2 : 2, .18, true])); const hi = eap(ref);
  const th = eap(it), n = it.filter(x => x[2]).length; let s = 200 + 600 * (th - lo) / (hi - lo);
  if (n === it.length && hard) s = 800; else if (hard) s = Math.min(s, 790); else s = Math.min(s, 620); if (n === 0) s = 200;
  return Math.max(200, Math.min(800, Math.round(s / 10) * 10));
}
function result(S) {
  const R = { id: S.id, kind: S.kind, key: S.key, name: S.name, date: Date.now(), mods: S.mods.map(m => ({ sec: m.sec, title: m.title, qs: m.qs, ans: m.ans, time: m.time, n: count(m) })), rR: S.rR, rM: S.rM };
  const r = S.mods.filter(m => m.sec === 'R'), m = S.mods.filter(m => m.sec === 'M');
  if (['full', 'rw'].includes(S.kind)) R.rw = score(r, S.rR === 'H'); if (['full', 'math'].includes(S.kind)) R.math = score(m, S.rM === 'H'); if (R.rw && R.math) R.total = R.rw + R.math; 
  const sk = R.sk = {}; S.mods.forEach(m => m.qs.forEach(id => { const q = get(id); if (!q) return; const o = sk[q.skill] = sk[q.skill] || [0, 0]; o[1]++; if (right(q, m.ans[id])) o[0]++; })); if (S.was) R.free = 1; return R;
}
/* practice sets */
const poolRW = (sk, D, v) => RW.filter(q => !q.lock && !isMock(q) && (q.v || 1) <= v && sk.includes(q.skill) && D.includes(q.d));
function pick(o) { /* {skills, diff:'MIX'|'E'..|'X'|'HX', n, seed, v, avoid:Set} : stable for one seed and bank release v */
  const v = o.v || NOW, TV = s => TB[s].filter(t => TIX[t.id] < BANK[v] && !(v >= RET && MG.retired.has(t.id)));
  const D = o.diff === 'MIX' ? 'EMH' : o.diff === 'ALL' ? 'EMHX' : o.diff; const sk = o.skills, out = [], used = new Set(); const rs = sk.filter(s => CT.SKILLS[s][0] === 'R'), ms = sk.filter(s => CT.SKILLS[s][0] === 'M');
  const rp = {}; rs.forEach(s => { rp[s] = poolRW([s], D, v).map(q => q.id).sort((a, b) => { const x = o.avoid ? (o.avoid.has(a) ? 1 : 0) - (o.avoid.has(b) ? 1 : 0) : 0; return x || hash(o.seed + a) - hash(o.seed + b); }); });
  const mp = {}; ms.forEach(s => { let c = TV(s).filter(t => D.includes(t.d)); if (!c.length) c = TV(s).filter(t => t.d === 'H'); mp[s] = c.sort((a, b) => hash(o.seed + a.id) - hash(o.seed + b.id)); });
  let i = 0, miss = 0; const ord = sk.slice().sort((a, b) => hash(o.seed + a) - hash(o.seed + b));
  while (out.length < o.n && miss < ord.length * 2) { const s = ord[i % ord.length], round = Math.floor(i / ord.length); i++; if (rp[s]) { const id = rp[s][round]; if (id) { out.push(id); miss = 0; } else miss++; } else { const t = mp[s][round % mp[s].length]; const id = mathId(t.id, 1000 + (hash(o.seed + ':' + s + round) % 89999), hash('s' + o.seed + round) % 4 === 0); if (!used.has(id)) { used.add(id); out.push(id); } miss = 0; } }
  const rank = id => { const q = get(id); return (q.sec === 'R' ? 0 : 100) + ORDER.indexOf(q.d); }; return out.sort((a, b) => rank(a) - rank(b));
}
function practice(name, ids, o = {}) { return { kind: o.kind || 'practice', key: o.key || '', code: o.code || '', id: 'p-' + Date.now().toString(36), began: Date.now(), name, mi: 0, qi: 0, practice: !o.timed, phase: 'run', shown: {}, mods: [mod('P', name, ids, o.timed || 0)] }; }
const codeOf = o => [...o.skills, o.diff, o.n, o.seed, ...((o.v || NOW) > 1 ? ['V' + (o.v || NOW)] : [])].join('-');
function readCode(s) { const p = String(s).trim().toUpperCase().replace(/^#?(SET-)?/, '').split('-').filter(Boolean); const v = /^V\d+$/.test(p[p.length - 1]) ? +p.pop().slice(1) : 1; if (p.length < 4 || v < 1 || v > NOW) return null; const seed = +p.pop(), n = +p.pop(), diff = p.pop(); if (!Number.isInteger(seed) || seed < 0 || seed > 999999 || !(n > 0 && n <= 40) || !['MIX', 'ALL', 'E', 'M', 'H', 'X', 'HX', 'EM', 'MH'].includes(diff) || !p.length || p.some(x => !CT.SKILLS[x])) return null; return { skills: [...new Set(p)], diff, n, seed, v }; }

/* ---------- saved progress (this browser) ---------- */
let KEY = 'andsat.v1'; const blank = () => ({ v: 1, name: '', att: {}, log: {}, err: {}, tests: [], cur: null, voc: {}, days: {}, plan: null, off: {}, read: {}, wk: {}, qt: {}, vid: {}, sv: {}, myv: {}, wu: {}, ep: 0, ct: 0, ci: '' });
let D = blank(), okStore = true;
const load = () => { D = blank(); try { const s = root.localStorage.getItem(KEY); if (s) D = { ...blank(), ...JSON.parse(s) }; } catch (e) { okStore = false; } return D; };
const save = () => { const c = D.cur ? D.cur.id : ''; if (c || c !== D.ci) { D.ci = c; D.ct = Date.now(); } if (api.onsave) api.onsave(); return put(); };
const put = () => { try { root.localStorage.setItem(KEY, JSON.stringify(D)); okStore = true; } catch (e) { okStore = false; } };
const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const plus = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return day(d.getTime()); };
const STEP = [2, 7, 21];
/* ans = the answer given, src = where the question was met; a wrong answer keeps both in the error log */
function record(id, ok, secs, ans, src) {
  const q = get(id); if (!q) return; const a = D.att[id] || { n: 0, c: 0 }; a.n++; if (ok) a.c++; a.ok = ok; a.t = Date.now(); if (secs) a.s = Math.round(secs); D.att[id] = a;
  const L = D.log[q.skill] = D.log[q.skill] || []; L.push([ORDER.indexOf(q.d), ok ? 1 : 0, Math.round(secs || 0), Date.now()]); if (L.length > 40) L.shift();
  D.days[day()] = (D.days[day()] || 0) + 1; const e = D.err[id];
  if (!ok) D.err[id] = { cause: e ? e.cause : null, note: e ? e.note : '', box: 0, due: plus(STEP[0]), u: Date.now(), t: e ? e.t : Date.now(), back: e ? (e.back || 0) + 1 : 0, w: ans, src: src ? String(src).slice(0, 80) : e ? e.src : '', sec: Math.round(secs || 0) };
  else if (e && !e.done && e.due <= day()) { e.u = Date.now(); e.box++; if (e.box >= STEP.length) e.done = true; else e.due = plus(STEP[e.box]); }
}
/* right, but only by guessing: it goes into the error log like a wrong answer */
function guessed(id, src) { const q = get(id); if (!q) return; const e = D.err[id]; D.err[id] = { cause: 5, note: e ? e.note : '', box: 0, due: plus(STEP[0]), u: Date.now(), t: e ? e.t : Date.now(), back: e ? e.back || 0 : 0, src: src ? String(src).slice(0, 80) : '', sec: 0 }; save(); }
/* % right per week, oldest first, from the last 40 answers of each skill: [monday, answers, right] */
function weeks() { const o = {}; Object.values(D.log).flat().forEach(x => { if (!x[3]) return; const d = new Date(x[3]); d.setDate(d.getDate() - (d.getDay() + 6) % 7); const k = day(d.getTime()), r = o[k] = o[k] || [k, 0, 0]; r[1]++; r[2] += x[1]; }); return Object.values(o).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-8); }
const W = [.6, .85, 1.1, 1.25];
function mastery(s) { const L = (D.log[s] || []).slice(-20); if (L.length < 4) return { n: L.length, p: null, lv: 0 }; let a = 0, b = 0; L.forEach(([d, ok], i) => { const w = W[d] * (.5 + .5 * (i + 1) / L.length); a += ok ? w : 0; b += ok ? w : 1.7 - W[d] > .4 ? (1.7 - W[d]) * (.5 + .5 * (i + 1) / L.length) : .4; }); const p = a / b, hard = L.filter(x => x[0] >= 2 && x[1]).length; let lv = p < .5 ? 1 : p < .7 ? 2 : p < .87 ? 3 : 4; if (lv === 4 && hard < 3) lv = 3; return { n: L.length, p, lv }; }
const LV = ['Mới', 'Yếu', 'Đang lên', 'Khá', 'Vững'];
const due = () => Object.entries(D.err).filter(([id, e]) => !e.done && e.due <= day() && get(id)).map(([id]) => id);
const streak = () => { let n = 0; const d = new Date(); if (!D.days[day(d)]) d.setDate(d.getDate() - 1); while (D.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
/* A skill with one to three answers has no level yet, but those answers already count here (pulled towards .62, the value of a skill never tried),
   so the diagnostic, one question a skill, really decides what to study first. */
const early = s => { const L = D.log[s] || []; return (L.reduce((a, x) => a + x[1], 0) + .62 * 3) / (L.length + 3); };
const weakest = (sec, n = 3) => Object.keys(CT.SKILLS).filter(s => !sec || CT.SKILLS[s][0] === sec).map(s => ({ s, ...mastery(s) })).sort((a, b) => (a.p === null ? early(a.s) : a.p) - (b.p === null ? early(b.s) : b.p)).slice(0, n);
/* joins two copies of one person's progress (this device and the account), so studying on two devices loses nothing.
   A copy that was wiped on purpose has a higher ep and wins whole. */
function merge(a, b) {
  a = { ...blank(), ...a }; b = { ...blank(), ...b }; if ((a.ep || 0) !== (b.ep || 0)) return (a.ep || 0) > (b.ep || 0) ? a : b;
  const by = (x, y, f) => { const o = { ...x }; for (const k in y) o[k] = k in o ? f(o[k], y[k]) : y[k]; return o; }, last = (x, y) => ((y.u || y.t || 0) > (x.u || x.t || 0) ? y : x);
  const o = { ...a, ...b }; o.name = b.name || a.name;
  o.att = by(a.att, b.att, (x, y) => { const n = last(x, y); return { ...n, n: Math.max(x.n, y.n), c: Math.max(x.c, y.c) }; });
  o.log = by(a.log, b.log, (x, y) => { const s = new Set(), L = []; [...x, ...y].forEach((r, i) => { const k = r[3] ? r.join() : 'i' + i; if (!s.has(k)) { s.add(k); L.push(r); } }); const old = x.filter(r => !r[3]).length >= y.filter(r => !r[3]).length ? x : y; return [...old.filter(r => !r[3]), ...L.filter(r => r[3]).sort((p, q) => p[3] - q[3])].slice(-40); });
  o.vid = by(a.vid, b.vid, (x, y) => { const n = (y.at || 0) > (x.at || 0) ? y : x; return { ...n, done: x.done || y.done }; });
  o.sv = by(a.sv, b.sv, last); o.myv = by(a.myv, b.myv, last);
  o.err = by(a.err, b.err, (x, y) => { const n = last(x, y), m = n === x ? y : x; return { ...n, cause: n.cause ?? m.cause, note: n.note || m.note }; });
  const T = {}; [...a.tests, ...b.tests].forEach(t => { T[t.id] = { ...T[t.id], ...t }; }); o.tests = Object.values(T).sort((x, y) => x.date - y.date).slice(-60);
  o.voc = by(a.voc, b.voc, (x, y) => (y.due > x.due ? y : x)); o.days = by(a.days, b.days, Math.max); o.off = by(a.off, b.off, (x, y) => ((y.t || '') >= (x.t || '') ? y : x)); o.read = { ...b.read, ...a.read };
  o.wu = by(a.wu, b.wu, Math.max); o.wk = by(a.wk, b.wk, (x, y) => (+y > +x ? y : x || y)); Object.keys(o.wu).forEach(k => { if (o.wu[k] > +o.wk[k]) o.wk[k] = false; }); /* a tick is the time it was made (true in old data); wu = when it was taken off, so the other device does not bring it back */ o.plan = !a.plan ? b.plan : !b.plan ? a.plan : (a.plan.u || 0) > (b.plan.u || 0) ? a.plan : b.plan;
  const c = (a.ct || 0) > (b.ct || 0) ? a : b; o.cur = c.cur; o.ct = c.ct; o.ci = c.ci; if (o.cur && T[o.cur.id]) o.cur = null; return o;
}
/* what the error log says, in plain sentences: used on the student's page and on the teacher's. [level, text, skill] */
const CAUSE_FIX = ['Mở bài học của kỹ năng đó, đọc lại "Cách làm từng bước", rồi mới làm thêm câu.', 'Trước khi chọn, nói lại bằng lời mình: đề hỏi gì, có mấy điều kiện. Gạch chân chữ quyết định.', 'Viết từng bước ra giấy, thử lại đáp số vào đề. Câu có máy tính đồ thị thì kiểm bằng đồ thị.', 'Với mỗi câu, nói được vì sao ba đáp án kia sai rồi mới chuyển câu.', 'Luyện bộ 10 câu có tính giờ. Quá 90 giây chưa có hướng thì đánh dấu và đi tiếp.', 'Câu đoán vẫn phải vào sổ lỗi, kể cả khi đoán đúng. Coi như chưa biết và học lại.'];
function insight(data) {
  const keep = D; D = { ...blank(), ...data }; try {
    const out = [], er = Object.entries(D.err).map(([id, e]) => ({ id, e, q: get(id) })).filter(x => x.q), open = er.filter(x => !x.e.done), by = (L, f) => { const o = {}; L.forEach(x => { const k = f(x); if (k !== null && k !== undefined) o[k] = (o[k] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
    if (!er.length) return out;
    const cz = by(open, x => x.e.cause), nc = open.filter(x => x.e.cause === null || x.e.cause === undefined).length, tot = open.length - nc;
    if (tot >= 4 && cz[0][1] / tot >= .3) out.push(['cause', `Nguyên nhân hay gặp nhất là "${CT.CAUSES[cz[0][0]]}" (${cz[0][1]} trên ${tot} câu đã ghi). ${CAUSE_FIX[cz[0][0]]}`]);
    by(open, x => x.q.skill).slice(0, 2).filter(x => x[1] >= 3).forEach(([s, n]) => out.push(['skill', `${n} câu sai chưa sửa xong ở ${CT.SKILLS[s][2]}.`, s]));
    const back = open.filter(x => x.e.back >= 1).length; if (back >= 2) out.push(['back', `${back} câu làm lại vẫn sai. Đừng làm lại ngay lần nữa: đọc lời chữa, viết quy tắc "khi thấy… thì…", hôm sau mới thử.`]);
    const easy = open.filter(x => x.q.d === 'E').length; if (easy >= 3) out.push(['easy', `${easy} câu sai là câu mức Dễ. Đây là điểm lấy lại nhanh nhất: chậm lại ở Module 1 và soát trước khi nộp.`]);
    const slow = Object.entries(D.log).map(([s, L]) => [s, L.length >= 6 ? L.reduce((a, x) => a + x[2], 0) / L.length : 0]).filter(([s, t]) => t > (CT.SKILLS[s][0] === 'M' ? 130 : 100)).sort((a, b) => b[1] - a[1])[0]; if (slow) out.push(['slow', `Kỹ năng chậm nhất là ${CT.SKILLS[slow[0]][2]}, trung bình ${Math.round(slow[1])} giây một câu.`, slow[0]]);
    const late = open.filter(x => x.e.due < day()).length; if (late >= 5) out.push(['late', `${late} câu đã quá hẹn làm lại. Mỗi ngày làm 10 câu là hết sau ${Math.ceil(late / 10)} ngày.`]);
    if (nc >= 5) out.push(['nocause', `${nc} câu chưa ghi nguyên nhân. Ghi nguyên nhân thì sổ lỗi mới chỉ ra được thói quen sai.`]);
    const fixed = er.length - open.length; if (fixed) out.push(['good', `Đã sửa xong ${fixed} câu, tức là làm đúng ba lần cách ngày.`]); return out;
  } finally { D = keep; }
}
/* ---------- the weeks of a course ----------
   Steps of a week: a and b lessons, r and m sets, o review set, v vocabulary, e error log, t test or c end-of-week check. Ticks in wk: "a0.r" one step, "a0" the whole week;
   prefix a = Basic, none = Intensive, n = foundation stage. */
const PLANS = [['n', CT.COURSE10], ['a', CT.COURSE15], ['', CT.COURSE]], PASSED = .8;
const parts = w => ['a', 'r', 'b', 'm', ...(w.rev ? ['o'] : []), ...(w.voc ? ['v'] : []), 'e', w.mock ? 't' : 'c'];
const WK = /^WK:([an]?)(\d+):([rmoc])$/;
/* finished sets and tests become ticks, with the day they were done; true when something was added to o.wk */
function ticks(o, P) {
  const wk = o.wk; let ch = false; const on = (k, t) => { if (!wk[k]) { wk[k] = t || true; ch = true; } };
  (o.tests || []).forEach(t => { const m = WK.exec(t.key || ''); if (!m || m[1] !== P) return; const [ok, n] = t.mods.reduce((a, x) => [a[0] + x.n, a[1] + x.qs.length], [0, 0]); if (m[3] === 'c' ? ok / n >= PASSED : n >= 8) on(`${P}${m[2]}.${m[3]}`, t.date); });
  PLANS.find(x => x[0] === P)[1].weeks.forEach((w, i) => { const k = P + i, L = parts(w); if (w.mock) { const [a, b] = w.mock.split(':'), t = (o.tests || []).find(x => x.kind === a && String(x.key) === b); if (t) on(k + '.t', t.date); } if (!wk[k] && L.every(p => wk[`${k}.${p}`])) on(k, Math.max(...L.map(p => +wk[`${k}.${p}`]))); });
  return ch;
}
/* for reports: per started course, the steps done in each week ("*" = the whole week was ticked by hand) and the time of the last one (0 = not known) */
function courses(d) {
  const o = {}, raw = d.wk || {}, tests = d.tests || [];
  for (const [P, K] of PLANS) {
    const own = k => (/^([an]?)\d/.exec(k) || [])[1] === P, set = tests.filter(t => (WK.exec(t.key || '') || [])[1] === P);
    if (!set.length && !Object.keys(raw).some(k => raw[k] && own(k) && !k.endsWith('.t'))) continue;
    const wk = { ...raw }; ticks({ wk, tests }, P);
    const w = K.weeks.map((x, i) => { const L = parts(x), s = L.filter(p => wk[`${P}${i}.${p}`]).join(''); return wk[P + i] && s.length < L.length ? s + '*' : s; });
    o[P || 'x'] = { w, t: Math.max(0, ...Object.keys(wk).filter(k => own(k) && !k.endsWith('.t') && +wk[k] > 1).map(k => +wk[k]), ...set.map(t => t.date || 0)) };
  }
  return o;
}
/* small summary for teachers' and parents' pages; uses a copy, never the open progress */
function summary(data) {
  const keep = D; D = { ...blank(), ...data }; try {
    const sk = {}; Object.keys(CT.SKILLS).forEach(s => { const m = mastery(s); if (m.n) { const L = D.log[s]; sk[s] = [m.lv, m.p === null ? null : Math.round(m.p * 100), m.n, Math.round(L.reduce((a, x) => a + x[2], 0) / L.length)]; } });
    const er = Object.values(D.err).filter(e => !e.done), cz = {}; er.forEach(e => { if (e.cause !== null && e.cause !== undefined) cz[e.cause] = (cz[e.cause] || 0) + 1; });
    const ds = Object.entries(D.days).sort((a, b) => (a[0] < b[0] ? -1 : 1)); const att = Object.values(D.att);
    return { sk, fixed: Object.values(D.err).length - er.length, err: er.length, due: er.filter(e => e.due <= day()).length, cz, days: Object.fromEntries(ds.slice(-60)), n: att.reduce((a, x) => a + x.n, 0), c: att.reduce((a, x) => a + x.c, 0), voc: Object.values(D.voc).filter(v => v.box >= 3).length, plan: D.plan, off: D.off, read: Object.keys(D.read).length, prog: courses(D) };
  } finally { D = keep; }
}
const useKey = k => { KEY = k; return load(); }, drop = k => { try { root.localStorage.removeItem(k); } catch (e) { /* storage blocked */ } };
/* one number for each thing that must never change once it is live: every math module of each mock test, math tests 1 to 20, and sample practice codes of each bank release */
function fingerprints() {
  const o = {}, f = (k, a) => { o[k] = hash(a.join()); }, both = (k, s) => { const m = buildMath(s, 1), u = new Set(m.map(i => i.split('.')[1])); f(k + '-1', m); f(k + '-E', buildMath(s, 'E', u)); f(k + '-H', buildMath(s, 'H', u)); };
  mocks().forEach(t => both('full' + t.slice(1), 100 + +t.slice(1))); for (let k = 1; k <= 20; k++) both('math' + k, 200 + k);
  for (let v = 1; v <= NOW; v++) for (const c of ['LE1-LE2-LF-SYS-INQ-MIX-30-7', 'EQV-NLE-NLF-HX-30-8', 'ARV-ANG-TRI-CIR-PRB-ALL-30-9', 'WIC-CID-INF-BOU-TRA-SYN-ALL-30-10']) f('code-' + c + '-V' + v, pick(readCode(c + (v > 1 ? '-V' + v : ''))));
  return o;
}
const api = { parts, ticks, courses, partOf, split, fill, mockMath: { FIRST: MOCK1, PLAN, HARDER, table: MOCKM }, fingerprints, hardMock, trial, merge, insight, guessed, weeks, summary, useKey, drop, put, onsave: null, isDirty: false, setRW, get, buildMath, start, next, route, score, result, right, parseSpr, sprErr, pick, practice, codeOf, readCode, mocks, count, load, save, record, mastery, LV, due, streak, weakest, day, plus, blank, hash, TB, get D() { return D; }, set D(x) { D = { ...blank(), ...x }; save(); }, set raw(x) { D = { ...blank(), ...x }; put(); }, get ok() { return okStore; }, get RW() { return RW; }, isMock, setOf };
if (typeof module !== 'undefined') module.exports = api; else root.Eng = api;
})(typeof window !== 'undefined' ? window : globalThis);
