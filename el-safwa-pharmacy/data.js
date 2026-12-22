/* ============================================================
   صيدلية الصفوة — ملف البيانات الموحد (v4)
   الأقسام الستة كاملة — المنتجات الحالية بصور حقيقية فقط.
   كل تعديل على المنتجات والأقسام يتم هنا فقط.
   ============================================================ */

/* بيانات التواصل */
const CONFIG = { waNumber:'201033207500' };
const waLink = txt => 'https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent(txt || 'مرحبًا صيدلية الصفوة 👋');

/* تحويل مسار الصورة إلى URL آمن (مسافات/أقواس/٪) بدون إعادة تسمية الملفات */
const asset = s => String(s).split('/').map(encodeURIComponent).join('/');

/* الأقسام */
const CATS = [
  {id:'meds',     name:'الأدوية',           line:'الأصناف الأساسية — ولو مش لاقي صنف، كلمنا ونوفره', cls:'t-meds',     pill:'var(--g700)',  main:'#14503f', lite:'#1d6350', deep:'#0b2f27', icon:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/>'},
  {id:'skin',     name:'العناية بالبشرة',   line:'مرطبات، واقي شمس، سيرومات — من ماركات ثقة',        cls:'t-skin',     pill:'var(--terra)', main:'#c65f4a', lite:'#d4796a', deep:'#a94434', icon:'<path d="M12 3.5s6 6.2 6 10.2a6 6 0 1 1-12 0C6 9.7 12 3.5 12 3.5z"/>'},
  {id:'hair',     name:'العناية بالشعر',    line:'شامبو، زيوت، ماسكات — لكل نوع شعر',                cls:'t-hair',     pill:'var(--sage)',  main:'#5f7d58', lite:'#7a9570', deep:'#46603f', icon:'<path d="M3 9c3-3 6 3 9 0s6 3 9 0"/><path d="M3 15c3-3 6 3 9 0s6 3 9 0"/>'},
  {id:'body',     name:'العناية بالجسم',    line:'لوشن، كريمات، وجل استحمام — عناية يومية لكل الجسم', cls:'t-body',     pill:'var(--plum)',  main:'#8a5a6b', lite:'#a37488', deep:'#6d4253', icon:'<path d="M12 3.5s6 6.2 6 10.2a6 6 0 1 1-12 0C6 9.7 12 3.5 12 3.5z"/>'},
  {id:'baby',     name:'الأم والطفل',       line:'كل اللي يحتاجه الصغار والماما',                    cls:'t-baby',     pill:'var(--steel)', main:'#5b7d99', lite:'#7a99b5', deep:'#43607a', icon:'<path d="M12 20s-7-4.6-7-9.7A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10.3C19 15.4 12 20 12 20z"/>'},
  {id:'vitamins', name:'فيتامينات ومكملات', line:'دعم يومي للمناعة والطاقة والصحة العامة',           cls:'t-vitamins', pill:'var(--amber)', main:'#b08a2e', lite:'#c7a34a', deep:'#8a6a1c', icon:'<g transform="rotate(-30 12 12)"><rect x="4.5" y="8.5" width="15" height="7" rx="3.5"/><path d="M12 8.5v7"/></g>'}
];
const CATMAP = Object.fromEntries(CATS.map(c => [c.id, c]));

/* المنتجات — بصور حقيقية فقط
   عند إضافة منتج جديد: انسخ بلوك وأضفه هنا (img بمسار الصورة الحقيقية)
*/
const PRODUCTS = [
  {cat:'skin',     name:'ذا أورديناري هيالورونيك أسيد 2% + بي 5', brand:'The Ordinary', art:'drops',  img:'images/transparent/the ordinary Hyaluronic Acid 2% + B5 (with Ceramides).webp', price:520, old:null, desc:'سيروم مرطب مكثف بحمض الهيالورونيك متعدد الأوزان الجزيئية والسيراميد لترطيب عميق وطويل الأمد.'},
  {cat:'skin',     name:'ذا أورديناري نياسينامايد 10% + زنك 1%',  brand:'The Ordinary', art:'drops',  img:'images/transparent/the ordinary niacinamide + zinc.webp', price:480, old:null, desc:'سيروم مركز لتقليل ظهور المسام الواسعة وحب الشباب وتنظيم إفراز الدهون وتوحيد لون البشرة.'},
  {cat:'skin',     name:'ذا أورديناري ساليسيليك أسيد 2%',         brand:'The Ordinary', art:'drops',  img:'images/transparent/the ordinary Salicylic Acid 2% Solution.webp', price:420, old:null, desc:'محلول تقشير لطيف بحمض الساليسيليك 2% لتنظيف المسام بعمق وتقليل الرؤوس السوداء.'},
  {cat:'skin',     name:'ستارفيل غسول جل للبشرة الدهنية والمعرضة للحبوب | 100 مل', brand:'Starville', art:'pump', img:'images/transparent/starville-acne-prone-skin-facial-cleanser-100ml-fcq8-01703061854.webp', price:95,  old:null, desc:'غسول جل يومي للبشرة الدهنية والمعرضة للحبوب — ينظف بعمق دون جفاف.'},
  {cat:'skin',     name:'غسول ستارفيل للحبوب | 200 مل',           brand:'Starville',    art:'pump',   img:'images/transparent/star-ville-facial-cleanser-01674476919.webp', price:140, old:null, desc:'غسول رغوي للبشرة الدهنية والمختلطة — يتحكم بالزيوت ويمنع انسداد المسام.'},
  {cat:'skin',     name:'ستارفيل غسول جل للبشرة الدهنية والمعرضة للحبوب | 400 مل', brand:'Starville', art:'pump', img:'images/transparent/starville-acne-prone-skin-facial-cleanser-gel-400ml-ejeh-01703074220.webp', price:225, old:null, desc:'غسول جل بحجم عائلي للبشرة الدهنية والمعرضة للحبوب — تنظيف عميق وترطيب متوازن.'},
  {cat:'skin',     name:'Capixy Lashes Treatment Serum 10ml',     brand:'Capixy',       art:'bottle', img:'images/transparent/Capixy Lashes Treatment Serum 10ml.webp', price:550, old:null, desc:'سيروم Capixy للعناية بالرموش بحجم 10 مل.'},
  {cat:'hair',     name:'Capixy Anti-Dandruff Hair Conditioner 250ml', brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Anti-Dandruff Hair conditioner 250ml.webp', price:350, old:null, desc:'بلسم Capixy مضاد للقشرة بحجم 250 مل للعناية بالشعر.'},
  {cat:'hair',     name:'Capixy Anti-Dandruff Hair Shampoo 250ml',     brand:'Capixy',  art:'pump',   img:'images/transparent/Capixy Anti-Dandruff Hair Shampoo 250ml.webp', price:320, old:null, desc:'شامبو Capixy مضاد للقشرة بحجم 250 مل للعناية بالشعر وفروة الرأس.'},
  {cat:'hair',     name:'Capixy Advance Repair Conditioner 250ml',     brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Advance Repair Conditioner 250ml.webp', price:350, old:null, desc:'بلسم Capixy Advanced Repair بحجم 250 مل للعناية بالشعر.'},
  {cat:'hair',     name:'Capixy Advance Repair Shampoo 250ml',         brand:'Capixy',  art:'pump',   img:'images/transparent/Capixy Advance Repair Shampoo 250ml.webp', price:320, old:null, desc:'شامبو Capixy Advanced Repair بحجم 250 مل للعناية بالشعر.'},
  {cat:'hair',     name:'Capixy Anti-Dandruff Serum Spray 120ml',      brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Anti-Dandruff Serum Spray 120ml.webp', price:375, old:null, desc:'بخاخ سيروم Capixy مضاد للقشرة بحجم 120 مل.'},
  {cat:'hair',     name:'Capixy Intense Dry Foam 120ml',               brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Intense Dry Foam 120ml.webp', price:575, old:null, desc:'Capixy Intense Dry Foam بحجم 120 مل للعناية بالشعر.'},
  {cat:'hair',     name:'Capixy Hair Serum 120ml',                     brand:'Capixy',  art:'drops',  img:'images/transparent/Capixy Hair Serum 120ml.webp', price:475, old:null, desc:'سيروم Capixy للشعر بحجم 120 مل للعناية اليومية.'},
  {cat:'hair',     name:'Capixy Hydrating Conditioner 250ml',          brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Hair Hydrating Conditioner 250ml.webp', price:350, old:null, desc:'بلسم Capixy المرطب للشعر بحجم 250 مل.'},
  {cat:'hair',     name:'Capixy Hair Mask 250ml',                      brand:'Capixy',  art:'jar',    img:'images/transparent/Capixy Hair Mask 250ml.webp', price:450, old:null, desc:'ماسك Capixy للشعر بحجم 250 مل للعناية المكثفة.'},
  {cat:'hair',     name:'Capixy Hair Tonic Spray 250ml',               brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Tonic Spray 250ml.webp', price:420, old:null, desc:'بخاخ تونك Capixy للشعر بحجم 250 مل.'},
  {cat:'hair',     name:'Capixy Intense Tonic Spray 125ml',            brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Intense Tonic Spray 125ml.webp', price:700, old:null, desc:'بخاخ Capixy Intense Tonic بحجم 125 مل للعناية بالشعر.'},
  {cat:'hair',     name:'Capixy Anti-Hair Loss Cream 120ml',           brand:'Capixy',  art:'tube',   img:'images/transparent/Capixy Cream 120ml.webp', price:320, old:null, desc:'كريم Capixy لمقاومة تساقط الشعر بحجم 120 مل.'},
  {cat:'hair',     name:'Capixy Anti-Hair Loss Vials 70ml',            brand:'Capixy',  art:'bottle', img:'images/transparent/Capixy Anti Hair Loss Vials 70ml.webp', price:995, old:null, desc:'أمبولات Capixy لمقاومة تساقط الشعر بحجم 70 مل.'},
  {cat:'hair',     name:'Clary Fresh Scalp Spray',                     brand:'Clary',   art:'bottle', img:'images/transparent/Clary Fresh Scalp Spray 120ml.png', price:320, old:null, desc:'سبراي منعش لفروة الرأس بدون شطف لتنظيفها وتنظيم الدهون.'},
  {cat:'hair',     name:'Clary Hair Fall Control Spray',               brand:'Clary',   art:'bottle', img:'images/transparent/Clary Hair Fall Control Spray 200ml.png', price:375, old:null, desc:'سبراي يومي لفروة الرأس لدعم كثافة الشعر وتقليل التساقط.'},
  {cat:'hair',     name:'Clary Anti-Dandruff Shampoo',                 brand:'Clary',   art:'pump',   img:'images/transparent/Clary Anti-Dandruff Shampoo 300ml.png', price:320, old:null, desc:'شامبو مضاد للقشرة لتنظيف فروة الرأس وتقوية الشعر.'},
  {cat:'hair',     name:'Clary Hair Shampoo',                          brand:'Clary',   art:'pump',   img:'images/transparent/Clary Hair Shampoo 300ml.png', price:300, old:null, desc:'شامبو كلاري للعناية اليومية وتقوية الشعر من الجذور.'},
  {cat:'hair',     name:'Clary Hair Mist 200ml',                       brand:'Clary',   art:'bottle', img:'images/transparent/Clary Hair Mist 200ml.png', price:200, old:null, desc:'ميست خفيف للشعر يمنح انتعاشًا وترطيبًا يوميًا.'},
  {cat:'hair',     name:'Clary Hair Mist SPF50 120ml',                 brand:'Clary',   art:'bottle', img:'images/transparent/Clary Hair Mist SPF50 120ml.png', price:320, old:null, desc:'ميست للشعر بحماية SPF50 من الشمس والحرارة.'},
  {cat:'hair',     name:'Clary Hair Fresh Scalp Scrub',                brand:'Clary',   art:'jar',    img:'images/transparent/Clary Hair Fresh Scalp Scrub 300ml.png', price:370, old:null, desc:'سكراب لتنقية فروة الرأس وإزالة الزيوت والشوائب.'},
  {cat:'hair',     name:'Clary Hair Mask',                             brand:'Clary',   art:'jar',    img:'images/transparent/Clary Hair Mask 300ml.png', price:360, old:null, desc:'ماسك مغذٍ لإصلاح الشعر الجاف والتالف ومنحه لمعانًا.'},
  {cat:'hair',     name:'Clary Hair Conditioner',                      brand:'Clary',   art:'bottle', img:'images/transparent/Clary Hair Conditioner 300ml.png', price:320, old:null, desc:'بلسم كلاري لترطيب الشعر وتنعيمه وفك التشابك.'},
  {cat:'hair',     name:'Clary Hair Booster Shot',                     brand:'Clary',   art:'drops',  img:'images/transparent/Clary Hair Booster Shot 30ml.png', price:450, old:null, desc:'بوستر مركز لفروة الرأس لدعم قوة البصيلات وتقليل التساقط.'},
  {cat:'body',     name:'ديرم أكتيف سويت كونترول إنتينس ديودرانت',     brand:'Dermactive', art:'bottle', img:'images/transparent/INTENSE-800x1152.webp', price:169, old:null, desc:'مزيل عرق قوي للتحكم في التعرق الشديد — حماية تدوم طويلاً برائحة منعشة.'}
];

/* معرفات ثابتة للروابط (لا تعدّل هذا السطر) */
PRODUCTS.forEach((p,i) => { p.id = p.cat + '-' + i; });

/* أداة البحث العربية: تتجاهل الهمزات والتشكيل وتوحّد الحروف */
const normAr = s => (s||'').toLowerCase()
  .replace(/[\u064B-\u0652\u0640\u0670]/g,'')
  .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');

/* Alternate spellings for catalog search. */
const SEARCH_BRANDS = {
  'The Ordinary':'ذا اورديناري اوردينري اورديناري',
  'Capixy':'كابيكسى كابيكسي كابيكسى كابيكسي',
  'Starville':'ستارفيل ستار فيل',
  'Dermactive':'ديرم اكتيف ديرمأكتيف'
};
const SEARCH_CATS = {
  meds:'medicine medicines medication drugs',
  skin:'skin skincare face', hair:'hair haircare',
  body:'body bodycare', baby:'baby mother childcare',
  vitamins:'vitamins supplements'
};
/* رسّام الموك-أب (يُستخدم الآن كشبكة أمان لأي صورة تفشل في التحميل) */
const GOLD='#c9a445', LABEL='#fffdf6';
function productArt(p){
  const c = CATMAP[p.cat], g = 'grad-'+p.cat;
  const sh = '<ellipse cx="70" cy="157" rx="34" ry="5.5" fill="rgba(24,39,32,.12)"/>';
  const lbl = (x,y,w,h) =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+LABEL+'" opacity=".96"/>'+
    '<rect x="'+(x+6)+'" y="'+(y+7)+'" width="'+(w-12)+'" height="4" rx="2" fill="'+c.deep+'" opacity=".4"/>'+
    '<rect x="'+(x+9)+'" y="'+(y+15)+'" width="'+(w-20)+'" height="3" rx="1.5" fill="'+c.deep+'" opacity=".22"/>'+
    '<circle cx="'+(x+w/2)+'" cy="'+(y+h-7)+'" r="2.2" fill="'+GOLD+'"/>';
  const pill = (x,y) =>
    '<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+LABEL+'"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="3.6" fill="'+c.lite+'"/>';
  let s = '';
  switch(p.art){
    case 'box':
      s = '<path d="M42 66 L56 58 L100 58 L86 66 Z" fill="'+c.deep+'"/>'+
          '<rect x="42" y="66" width="44" height="86" rx="3" fill="url(#'+g+')"/>'+
          '<path d="M86 66 L100 58 L100 144 L86 152 Z" fill="'+c.deep+'" opacity=".85"/>'+
          '<path d="M64 92 v20 M54 102 h20" stroke="'+LABEL+'" stroke-width="6" stroke-linecap="round"/>'+
          '<rect x="52" y="126" width="24" height="3.5" rx="1.75" fill="'+LABEL+'" opacity=".55"/>'+
          '<rect x="56" y="134" width="16" height="3" rx="1.5" fill="'+LABEL+'" opacity=".35"/>';
      break;
    case 'blister':
      s = '<rect x="36" y="62" width="68" height="88" rx="12" fill="url(#'+g+')"/>'+
          '<rect x="36" y="62" width="68" height="20" rx="12" fill="'+c.deep+'"/>'+
          '<rect x="56" y="69" width="28" height="4.5" rx="2.25" fill="'+LABEL+'" opacity=".6"/>'+
          pill(53,104)+pill(70,104)+pill(87,104)+
          pill(53,130)+pill(70,130)+pill(87,130);
      break;
    case 'syrup':
      s = '<rect x="59" y="38" width="22" height="13" rx="4" fill="'+c.deep+'"/>'+
          '<rect x="63" y="51" width="14" height="9" fill="'+c.deep+'" opacity=".65"/>'+
          '<rect x="48" y="60" width="44" height="92" rx="11" fill="url(#'+g+')"/>'+
          '<rect x="48" y="76" width="44" height="4" fill="'+GOLD+'" opacity=".75"/>'+
          lbl(54,88,32,42);
      break;
    case 'jar':
      s = '<rect x="34" y="66" width="72" height="24" rx="10" fill="'+c.deep+'"/>'+
          '<circle cx="70" cy="78" r="3" fill="'+GOLD+'"/>'+
          '<rect x="40" y="88" width="60" height="62" rx="14" fill="url(#'+g+')"/>'+
          lbl(48,104,44,30);
      break;
    case 'tube':
      s = '<rect x="55" y="141" width="30" height="14" rx="5" fill="'+c.deep+'"/>'+
          '<path d="M56 139 L84 139 L80 58 L60 58 Z" fill="url(#'+g+')"/>'+
          '<rect x="57" y="50" width="26" height="9" rx="2" fill="'+c.deep+'"/>'+
          '<rect x="61" y="84" width="18" height="3" fill="'+GOLD+'" opacity=".85"/>'+
          lbl(60,94,20,28);
      break;
    case 'drops':
      s = '<rect x="63" y="30" width="14" height="12" rx="5" fill="'+c.deep+'"/>'+
          '<rect x="61" y="42" width="18" height="18" rx="4" fill="'+c.deep+'"/>'+
          '<rect x="50" y="60" width="40" height="90" rx="11" fill="url(#'+g+')"/>'+
          '<rect x="50" y="74" width="40" height="3.5" fill="'+GOLD+'" opacity=".75"/>'+
          lbl(56,86,28,32);
      break;
    case 'pump':
      s = '<rect x="84" y="40" width="14" height="7" rx="3.5" fill="'+c.deep+'"/>'+
          '<path d="M62 40 h24 v7 h-16 v9 h-8 z" fill="'+c.deep+'"/>'+
          '<rect x="58" y="56" width="24" height="9" rx="3" fill="'+c.deep+'"/>'+
          '<rect x="46" y="65" width="48" height="87" rx="12" fill="url(#'+g+')"/>'+
          lbl(54,94,32,36);
      break;
    case 'bottle':
      s = '<rect x="58" y="44" width="24" height="15" rx="4" fill="'+c.deep+'"/>'+
          '<rect x="62" y="59" width="16" height="8" fill="'+c.deep+'" opacity=".7"/>'+
          '<rect x="44" y="67" width="52" height="85" rx="13" fill="url(#'+g+')"/>'+
          '<rect x="44" y="80" width="52" height="4" fill="'+GOLD+'" opacity=".75"/>'+
          lbl(54,94,32,36);
      break;
    case 'pack':
      s = '<path d="M38 72 q32 -16 64 0 l-3 76 q-29 12 -58 0 z" fill="url(#'+g+')"/>'+
          '<path d="M38 72 q32 -16 64 0 l-1.4 15 q-30.5 -14 -61.2 0 z" fill="'+c.deep+'"/>'+
          '<path d="M70 112 c-8 -7 -13 -12 -13 -18 a6.5 6.5 0 0 1 13 -1.5 a6.5 6.5 0 0 1 13 1.5 c0 6 -5 11 -13 18 z" fill="'+LABEL+'" opacity=".92"/>'+
          '<rect x="56" y="124" width="28" height="3.5" rx="1.75" fill="'+LABEL+'" opacity=".55"/>';
      break;
  }
  return '<svg viewBox="0 0 140 170" aria-hidden="true" focusable="false">'+sh+s+'</svg>';
}

/* حقن تدرجات الأقسام تلقائيًا في أي صفحة */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('gradRoot')){
    document.body.insertAdjacentHTML('afterbegin',
      '<svg id="gradRoot" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
      CATS.map(c => '<linearGradient id="grad-'+c.id+'" x1="0" y1="0" x2="0" y2="1">'+
                    '<stop offset="0" stop-color="'+c.lite+'"/><stop offset="1" stop-color="'+c.main+'"/></linearGradient>').join('') +
      '</defs></svg>');
  }
});

/* ============================================================
   🛒 السلة والطلبات — Cart core
   ============================================================ */
const CART_KEY = 'safwa_cart_v1';
const EGP = n => (Number(n)||0).toLocaleString('en-US') + ' ج.م';

const Cart = {
  read(){ try{ const r = JSON.parse(localStorage.getItem(CART_KEY)); return Array.isArray(r)? r : []; }catch(e){ return []; } },
  write(items){ try{ localStorage.setItem(CART_KEY, JSON.stringify(items)); }catch(e){} },
  get items(){ return this.read(); },
  get count(){ return this.read().reduce((s,i)=>s+i.qty,0); },
  get total(){ return this.read().reduce((s,i)=>{ const p=PRODUCTS.find(x=>x.id===i.id); return s+(p?p.price*i.qty:0); },0); },
  add(id, qty){
    const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
    const items = this.read(); const line = items.find(i=>i.id===id);
    if(line) line.qty = Math.min(99, line.qty + (qty||1)); else items.push({id, qty: Math.min(99, qty||1)});
    this.write(items);
  },
  setQty(id, qty){
    let items = this.read();
    if(qty <= 0) items = items.filter(i=>i.id!==id);
    else items = items.map(i=> i.id===id ? {...i, qty: Math.min(99, qty)} : i);
    this.write(items);
  },
  remove(id){ this.write(this.read().filter(i=>i.id!==id)); },
  clear(){ this.write([]); }
};

/* تذكرة الطلب الموحّدة (واتساب) */
function submitOrder(o){
  const L = [];
  L.push('🧾 طلب جديد من موقع صيدلية الصفوة');
  L.push('🔖 رقم الطلب: ' + o.ref);
  L.push('👤 الاسم: ' + o.name);
  L.push('📞 الموبايل: ' + o.phone);
  L.push('📍 العنوان: ' + o.address);
  L.push('―――― الأصناف ――――');
  o.lines.forEach((ln,i)=> L.push((i+1)+') ' + ln.name + ' ×' + ln.qty + ' = ' + EGP(ln.qty*ln.price)));
  L.push('―――― الإجمالي ――――');
  L.push('💰 الإجمالي: ' + EGP(o.total) + ' (+ تكلفة التوصيل حسب المسافة)');
  L.push('💳 الدفع: ' + o.payment);
  if(o.notes) L.push('📝 ملاحظات: ' + o.notes);
  return waLink(L.join('\n'));
}

/* 🛡️ شبكة أمان الصور: أي صورة تفشل → موك-أب فخم + تنبيه بالكونسول */
document.addEventListener('error', function(e){
  const img = e.target;
  if(!img || img.tagName !== 'IMG') return;
  console.warn('[صورة مش موجودة — صحّح الاسم في data.js]:', img.getAttribute('src'));
  if(img.closest('.ad-slide')){ img.style.display = 'none'; return; }
  let pid = null;
  const card = img.closest('.p-card[data-pid]');
  const rel  = img.closest('.rel-card');
  const art  = img.closest('.pd-art');
  const th   = img.closest('.ck-thumb');
  if(card){ pid = card.getAttribute('data-pid'); }
  else if(rel){ const m = (rel.getAttribute('href')||'').match(/[?&]p=([^&]+)/); if(m) pid = m[1]; }
  else if(art){ pid = new URLSearchParams(location.search).get('p'); }
  else if(th){ const line = th.closest('.ck-line'); if(line) pid = line.getAttribute('data-id'); }
  if(!pid) return;
  const p = PRODUCTS.find(x => x.id === decodeURIComponent(pid));
  if(!p) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = productArt(p);
  const svg = wrap.firstElementChild;
  if(svg && img.parentNode) img.parentNode.replaceChild(svg, img);
}, true);
