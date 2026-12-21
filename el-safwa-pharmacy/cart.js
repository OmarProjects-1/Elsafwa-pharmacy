/* ============================================================
   صيدلية الصفوة — cart.js
   السلة + إتمام الطلب عبر واتساب — بدون أي تعديل على تصميم الموقع
   ============================================================ */
(function(){
'use strict';

var IC = {
  cart:'<svg class="ck-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.6 12h9.8L20 8H6"/></svg>',
  wa:'<svg class="ck-ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.4a9.5 9.5 0 0 0-8.2 14.3L2.4 21.6l5-1.3A9.5 9.5 0 1 0 12 2.4zm0 1.9a7.6 7.6 0 1 1-3.9 14.1l-.4-.2-3 .8.8-2.9-.2-.4A7.6 7.6 0 0 1 12 4.3z"/></svg>',
  plus:'<svg class="ck-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg class="ck-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  x:'<svg class="ck-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  trash:'<svg class="ck-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13"/></svg>',
  check:'<svg class="ck-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 7"/></svg>'
};

var CSS = ''
+ '.ck-ic{width:1em;height:1em;display:block}'
+ '.ck-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:12px;border:1.5px solid var(--line,#e3dac4);background:#fffdf8;color:var(--g700,#14503f);cursor:pointer;transition:.25s}'
+ '.ck-btn:hover{background:var(--g700,#14503f);color:#fff;border-color:var(--g700,#14503f)}'
+ '.ck-btn .ck-ic{width:20px;height:20px}'
+ '.ck-badge{position:absolute;top:-7px;inset-inline-start:-7px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--gold,#c9a445);color:#241a05;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.18)}'
+ '.ck-badge[hidden]{display:none}'
+ '.ck-badge.ck-bump{animation:ckBump .4s ease}'
+ '@keyframes ckBump{40%{transform:scale(1.35)}}'
+ '.ck-addbig{background:linear-gradient(135deg,#e2c26a,var(--gold,#c9a445));color:#0b2f27;box-shadow:0 10px 24px rgba(201,164,69,.35)}'
+ '.ck-addbig:hover{transform:translateY(-2px);box-shadow:0 16px 32px rgba(201,164,69,.42)}'
+ '.ck-addbig .ck-ic{width:18px;height:18px}'
+ '#cartRoot{--ink:#182720;--mut:#5c675f;--line:#e3dac4;--g900:#0b2f27;--g800:#0e3a2f;--g700:#14503f;--g600:#1d6350;--gold:#c9a445;--gold-soft:#e6cf8f;--gold-deep:#8f6d20;--terra:#c65f4a;--cream:#f7f2e5;--cream2:#efe8d5;--wa:#1fae53;--wa-dark:#178f43;--r:18px;--sh:0 14px 40px rgba(11,47,39,.10);--sh-lg:0 24px 60px rgba(11,47,39,.16);--ff-h:"Cairo",sans-serif;--ff-b:"Almarai",sans-serif;--ff-num:"IBM Plex Sans Arabic",sans-serif}'
+ '#cartRoot *,#cartRoot *::before,#cartRoot *::after{box-sizing:border-box;margin:0;padding:0}'
+ '#cartRoot button,#cartRoot input,#cartRoot textarea,#cartRoot select{font:inherit;color:inherit}'
+ '#cartRoot .ck-ic{width:1em;height:1em;display:block}'
+ '#cartRoot .ck-scrim{position:fixed;inset:0;background:rgba(11,47,39,.45);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:opacity .3s;z-index:1100}'
+ '#cartRoot .ck-scrim.ck-open{opacity:1;pointer-events:auto}'
+ '#cartRoot .ck-drawer{position:fixed;top:0;bottom:0;left:0;width:min(420px,100%);background:var(--cream);z-index:1101;display:flex;flex-direction:column;box-shadow:var(--sh-lg);transform:translateX(-102%);transition:transform .38s cubic-bezier(.22,.9,.28,1)}'
+ '#cartRoot .ck-drawer.ck-open{transform:none}'
+ '#cartRoot .ck-head{display:flex;align-items:center;gap:10px;padding:16px 18px;border-bottom:1px solid var(--line);background:#fffdf8}'
+ '#cartRoot .ck-head h3{font-size:17px;font-weight:800;color:var(--g900);flex:1;font-family:var(--ff-h)}'
+ '#cartRoot .ck-x{width:36px;height:36px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--mut);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s}'
+ '#cartRoot .ck-x:hover{color:var(--terra);border-color:var(--terra)}'
+ '#cartRoot .ck-x .ck-ic{width:16px;height:16px}'
+ '#cartRoot .ck-body{flex:1;overflow-y:auto;padding:14px 18px;display:flex;flex-direction:column;gap:12px}'
+ '#cartRoot .ck-line{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:10px}'
+ '#cartRoot .ck-thumb{width:56px;height:64px;flex:none;border-radius:10px;overflow:hidden;background:var(--cream2);display:flex;align-items:center;justify-content:center}'
+ '#cartRoot .ck-thumb img{width:100%;height:100%;object-fit:contain}'
+ '#cartRoot .ck-thumb svg{width:100%;height:100%}'
+ '#cartRoot .ck-info{flex:1;min-width:0}'
+ '#cartRoot .ck-name{font-size:13px;font-weight:700;color:var(--ink);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
+ '#cartRoot .ck-meta{display:flex;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap}'
+ '#cartRoot .ck-chip{font-size:10.5px;font-weight:700;color:#fff;border-radius:999px;padding:3px 9px;font-family:var(--ff-h)}'
+ '#cartRoot .ck-price{font-size:12.5px;font-weight:800;color:var(--g700);font-family:var(--ff-num)}'
+ '#cartRoot .ck-qty{display:flex;align-items:center;gap:2px;border:1px solid var(--line);border-radius:999px;padding:2px;background:#fffdf8}'
+ '#cartRoot .ck-qty button{width:26px;height:26px;border:0;background:transparent;border-radius:999px;cursor:pointer;color:var(--g700);display:flex;align-items:center;justify-content:center}'
+ '#cartRoot .ck-qty button:hover{background:rgba(20,80,63,.08)}'
+ '#cartRoot .ck-qty button .ck-ic{width:13px;height:13px}'
+ '#cartRoot .ck-qty b{min-width:22px;text-align:center;font-size:13px;font-family:var(--ff-num)}'
+ '#cartRoot .ck-rm{width:32px;height:32px;flex:none;border:0;background:transparent;border-radius:10px;color:var(--mut);cursor:pointer;display:flex;align-items:center;justify-content:center}'
+ '#cartRoot .ck-rm:hover{color:var(--terra);background:rgba(198,95,74,.08)}'
+ '#cartRoot .ck-rm .ck-ic{width:16px;height:16px}'
+ '#cartRoot .ck-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;color:var(--mut);padding:30px 20px}'
+ '#cartRoot .ck-empty .ck-ic{width:44px;height:44px;color:var(--g700);opacity:.5}'
+ '#cartRoot .ck-empty p{font-size:14px;font-weight:700;color:var(--ink)}'
+ '#cartRoot .ck-empty span{font-size:12.5px}'
+ '#cartRoot .ck-linkbtn{border:0;background:none;color:var(--g700);font-weight:800;font-size:13px;cursor:pointer;text-decoration:underline;text-underline-offset:4px;font-family:var(--ff-h)}'
+ '#cartRoot .ck-foot{border-top:1px solid var(--line);padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:#fffdf8;display:flex;flex-direction:column;gap:10px}'
+ '#cartRoot .ck-sumrow{display:flex;justify-content:space-between;font-size:13px;color:var(--mut);font-weight:600}'
+ '#cartRoot .ck-sumrow.ck-total{font-size:16px;font-weight:900;color:var(--g900);font-family:var(--ff-h)}'
+ '#cartRoot .ck-note{font-size:11.5px;color:var(--mut);background:rgba(201,164,69,.10);border:1px dashed rgba(201,164,69,.5);border-radius:10px;padding:8px 10px;line-height:1.6}'
+ '#cartRoot .ck-cta{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;border:0;border-radius:999px;padding:14px;background:var(--g700);color:#fff;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 10px 24px rgba(20,80,63,.28);transition:.25s;font-family:var(--ff-h)}'
+ '#cartRoot .ck-cta:hover{background:var(--g900)}'
+ '#cartRoot .ck-cta .ck-ic{width:18px;height:18px}'
+ '#cartRoot .ck-form{display:flex;flex-direction:column;gap:10px}'
+ '#cartRoot .ck-form label{font-size:12px;font-weight:800;color:var(--g900);display:flex;flex-direction:column;gap:5px;font-family:var(--ff-h)}'
+ '#cartRoot .ck-form input,#cartRoot .ck-form textarea,#cartRoot .ck-form select{border:1.5px solid var(--line);border-radius:12px;background:#fff;padding:11px 12px;font-size:14px;outline:none;transition:.2s;width:100%;font-family:var(--ff-b)}'
+ '#cartRoot .ck-form input:focus,#cartRoot .ck-form textarea:focus,#cartRoot .ck-form select:focus{border-color:var(--g700);box-shadow:0 0 0 3px rgba(20,80,63,.12)}'
+ '#cartRoot .ck-form textarea{resize:vertical;min-height:64px}'
+ '#cartRoot .ck-err{border-color:var(--terra) !important;box-shadow:0 0 0 3px rgba(198,95,74,.12) !important}'
+ '#cartRoot .ck-back{align-self:flex-start;border:0;background:none;color:var(--mut);font-size:12.5px;font-weight:700;cursor:pointer;font-family:var(--ff-h)}'
+ '#cartRoot .ck-back:hover{color:var(--g700)}'
+ '#cartRoot .ck-done{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:30px 24px}'
+ '#cartRoot .ck-done .ck-ok{width:64px;height:64px;border-radius:50%;background:rgba(20,80,63,.1);color:var(--g700);display:flex;align-items:center;justify-content:center}'
+ '#cartRoot .ck-done .ck-ok .ck-ic{width:30px;height:30px}'
+ '#cartRoot .ck-done h4{font-size:18px;font-weight:900;color:var(--g900);font-family:var(--ff-h)}'
+ '#cartRoot .ck-done p{font-size:13.5px;color:var(--mut);line-height:1.7}'
+ '#cartRoot .ck-ref{font-size:13px;font-weight:800;color:var(--gold-deep);background:rgba(201,164,69,.18);border-radius:999px;padding:6px 14px;font-family:var(--ff-num)}'
+ '#cartRoot .ck-toast{position:fixed;bottom:24px;right:50%;transform:translate(50%,16px);background:var(--g900);color:#fff;font-size:13.5px;font-weight:700;border-radius:999px;padding:11px 20px;box-shadow:var(--sh-lg);opacity:0;pointer-events:none;transition:.3s;z-index:1200;display:flex;align-items:center;gap:8px;font-family:var(--ff-h)}'
+ '#cartRoot .ck-toast .ck-ic{width:15px;height:15px;color:var(--gold-soft)}'
+ '#cartRoot .ck-toast.ck-show{opacity:1;transform:translate(50%,0)}'
+ '#cartRoot .ck-fab{position:fixed;bottom:18px;inset-inline-start:18px;width:54px;height:54px;border-radius:50%;border:0;background:var(--g700);color:#fff;box-shadow:var(--sh-lg);cursor:pointer;display:none;align-items:center;justify-content:center;z-index:1050}'
+ '#cartRoot .ck-fab .ck-ic{width:24px;height:24px}'
+ '@media (max-width:720px){#cartRoot .ck-fab{display:flex}}';

function h(html){ var t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }
function esc(s){ return String(s||'').replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];}); }
function findP(id){ return PRODUCTS.find(function(x){return x.id===id;}); }
function thumb(p){ if(p.img) return '<img src="'+asset(p.img)+'" alt="'+esc(p.name)+'" loading="lazy">'; try{return productArt(p);}catch(e){return '';} }
function refNo(){ var d=new Date(),p=function(n){return String(n).padStart(2,'0');}; return 'S-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds()); }

var root, badge, fabBadge, fab, scrim, drawer, bodyEl, footEl, toastEl, toastT;
var view='cart', lastRef='', lastOrder=null, checkoutDraft={};

function sync(bump){
  var n=Cart.count;
  if(badge){ badge.textContent=n; badge.hidden=n===0; if(bump){ badge.classList.remove('ck-bump'); void badge.offsetWidth; badge.classList.add('ck-bump'); } }
  if(fabBadge){ fabBadge.textContent=n; fabBadge.hidden=n===0; }
}
function toast(msg){ if(!toastEl)return; toastEl.innerHTML=IC.check+'<span>'+esc(msg)+'</span>'; toastEl.classList.add('ck-show'); clearTimeout(toastT); toastT=setTimeout(function(){toastEl.classList.remove('ck-show');},2200); }
var previousFocus=null;
function open(v){
  previousFocus=document.activeElement;
  view=v||'cart'; render(); drawer.inert=false; drawer.removeAttribute('aria-hidden');
  scrim.classList.add('ck-open'); drawer.classList.add('ck-open');
  document.documentElement.style.overflow='hidden';
  drawer.querySelector('.ck-x').focus();
}
function close(){
  if(!drawer || !drawer.classList.contains('ck-open')) return;
  scrim.classList.remove('ck-open'); drawer.classList.remove('ck-open');
  drawer.inert=true; drawer.setAttribute('aria-hidden','true');
  document.documentElement.style.overflow='';
  if(previousFocus && previousFocus.isConnected) previousFocus.focus();
}

function lineEl(item){
  var c;
  /* منتج مش موجود في الكتالوج (اتمسح/اتغيّر معرّفه) → سطر يمكن حذفه بدل سطر فاضي */
  var p=findP(item.id);
  if(!p){
    return h('<div class="ck-line" data-id="'+esc(item.id)+'">'
      +'<div class="ck-thumb"></div>'
      +'<div class="ck-info"><div class="ck-name">منتج لم يعد متاحًا</div>'
      +'<div class="ck-meta"><span class="ck-chip" style="background:#8f9791">غير متاح</span></div></div>'
      +'<button type="button" class="ck-rm" data-act="rm" aria-label="حذف المنتج">'+IC.trash+'</button>'
      +'</div>');
  }
  c=CATMAP[p.cat]||CATS[0];
  return h('<div class="ck-line" data-id="'+esc(p.id)+'">'
    +'<div class="ck-thumb">'+thumb(p)+'</div>'
    +'<div class="ck-info"><div class="ck-name">'+esc(p.name)+'</div>'
    +'<div class="ck-meta"><span class="ck-chip" style="background:'+c.pill+'">'+esc(c.name)+'</span>'
    +'<span class="ck-price">'+EGP(p.price)+'</span></div>'
    +'<div class="ck-meta"><span class="ck-qty">'
    +'<button type="button" data-act="dec" aria-label="تقليل الكمية">'+IC.minus+'</button>'
    +'<b>'+item.qty+'</b>'
    +'<button type="button" data-act="inc" aria-label="زيادة الكمية">'+IC.plus+'</button>'
    +'</span></div></div>'
    +'<button type="button" class="ck-rm" data-act="rm" aria-label="حذف المنتج">'+IC.trash+'</button>'
    +'</div>');
}

function render(){
  if(!drawer) return;
  if(view==='done'){
    bodyEl.innerHTML='';
    bodyEl.appendChild(h('<div class="ck-done"><div class="ck-ok">'+IC.check+'</div>'
      +'<h4>جهّزنا رسالتك على واتساب 💚</h4>'
      +'<span class="ck-ref">رقم الطلب: '+esc(lastRef)+'</span>'
      +'<p>أرسل الرسالة من محادثة واتساب لإتمام الطلب.<br>لو المحادثة مش ظاهرة، دوس الزر بالأسفل.<br>هنرد عليك في أقرب وقت — إحنا فاتحين 24 ساعة.</p></div>'));
    footEl.innerHTML='<button type="button" class="ck-cta" id="ckReopen">'+IC.wa+' إعادة فتح محادثة الطلب</button>';
    footEl.querySelector('#ckReopen').addEventListener('click',function(){ if(lastOrder) window.open(submitOrder(lastOrder),'_blank'); });
    var clearBtn=h('<button type="button" class="ck-linkbtn">تم إرسال الرسالة، أفرغ السلة</button>');
    clearBtn.addEventListener('click',function(){ Cart.clear(); sync(false); close(); });
    footEl.appendChild(clearBtn);
    return;
  }
  if(view==='form'){
    bodyEl.innerHTML='';
    var f=h('<form class="ck-form" id="ckForm" novalidate>'
      +'<button type="button" class="ck-back">→ الرجوع للسلة</button>'
      +'<label>الاسم بالكامل<input name="name" required placeholder="مثال: محمد أحمد" autocomplete="name"></label>'
      +'<label>رقم الموبايل<input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel"></label>'
      +'<label>العنوان / المنطقة<input name="address" required placeholder="مثال: النزهة — 8 ش بلال بن رباح" autocomplete="street-address"></label>'
      +'<label>طريقة الدفع<select name="payment"><option>كاش عند الاستلام</option><option>فودافون كاش</option><option>إنستا باي</option></select></label>'
      +'<label>ملاحظات (اختياري)<textarea name="notes" placeholder="موعد مناسب للتوصيل، صنف بديل..."></textarea></label>'
      +'</form>');
    bodyEl.appendChild(f);
    Object.keys(checkoutDraft).forEach(function(key){
      var field=f.elements.namedItem(key); if(field) field.value=checkoutDraft[key];
    });
    f.addEventListener('input',function(){
      new FormData(f).forEach(function(value,key){checkoutDraft[key]=String(value);});
    });
    f.addEventListener('change',function(){
      new FormData(f).forEach(function(value,key){checkoutDraft[key]=String(value);});
    });
    f.querySelector('.ck-back').addEventListener('click',function(){ view='cart'; render(); });
    f.addEventListener('submit',function(e){ e.preventDefault(); placeOrder(f); });
    footEl.innerHTML='<div class="ck-sumrow ck-total"><span>الإجمالي</span><span>'+EGP(Cart.total)+'</span></div>'
      +'<button type="button" class="ck-cta" id="ckSend">'+IC.wa+' إرسال الطلب على واتساب</button>';
    footEl.querySelector('#ckSend').addEventListener('click',function(){ if(f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit',{bubbles:true})); });
    return;
  }
  bodyEl.innerHTML='';
  var items=Cart.items;
  if(!items.length){
    bodyEl.appendChild(h('<div class="ck-empty">'+IC.cart+'<p>سلتك فاضية لحد دلوقتي</p><span>ضيف اللي محتاجه وهنجهزهولك في دقائق 💚</span><button type="button" class="ck-linkbtn" id="ckBrowse">كمّل تسوقك</button></div>'));
    bodyEl.querySelector('#ckBrowse').addEventListener('click',close);
    footEl.innerHTML='';
    return;
  }
  items.forEach(function(it){ bodyEl.appendChild(lineEl(it)); });
  footEl.innerHTML='<div class="ck-sumrow"><span>عدد الأصناف</span><span>'+Cart.count+'</span></div>'
    +'<div class="ck-sumrow ck-total"><span>الإجمالي</span><span>'+EGP(Cart.total)+'</span></div>'
    +'<div class="ck-note">التوصيل متاح لكل المناطق — التكلفة حسب المسافة، بتتأكد مع الصيدلي على الواتساب.</div>'
    +'<button type="button" class="ck-cta" id="ckGo">'+IC.check+' إتمام الطلب</button>';
  footEl.querySelector('#ckGo').addEventListener('click',function(){ view='form'; render(); });
}

function bindBody(){
  bodyEl.addEventListener('click',function(e){
    var btn=e.target.closest('button[data-act]'); if(!btn) return;
    var line=btn.closest('.ck-line'); if(!line) return;
    var id=line.getAttribute('data-id');
    var item=Cart.items.find(function(i){return i.id===id;});
    var act=btn.getAttribute('data-act');
    if(act==='rm'){ Cart.remove(id); sync(false); render(); return; }
    if(!item) return;
    if(act==='inc') Cart.setQty(id,item.qty+1);
    if(act==='dec') Cart.setQty(id,item.qty-1);
    sync(false); render();
  });
}

function placeOrder(form){
  var fd=new FormData(form);
  var name=(fd.get('name')||'').toString().trim();
  var phone=(fd.get('phone')||'').toString().trim().replace(/[٠-٩۰-۹]/g,function(c){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)>=0?'٠١٢٣٤٥٦٧٨٩'.indexOf(c):'۰۱۲۳۴۵۶۷۸۹'.indexOf(c));});
  var address=(fd.get('address')||'').toString().trim();
  var payment=(fd.get('payment')||'').toString();
  var notes=(fd.get('notes')||'').toString().trim();
  form.querySelectorAll('.ck-err').forEach(function(el){el.classList.remove('ck-err');});
  var bad=[];
  if(name.length<3) bad.push('name');
  if(!/^01[0-9]{9}$/.test(phone)) bad.push('phone');
  if(address.length<8) bad.push('address');
  if(bad.length){ bad.forEach(function(n){var el=form.querySelector('[name="'+n+'"]'); if(el) el.classList.add('ck-err');}); var first=form.querySelector('.ck-err'); if(first) first.focus(); toast('كمّل البيانات المعلَّمة بالأحمر الأول 🙂'); return; }

  /* تخطّي أي منتج مش موجود بدل ما يكسر الطلب */
  var lines=[];
  Cart.items.forEach(function(i){
    var p=findP(i.id);
    if(p) lines.push({name:p.name, qty:i.qty, price:p.price});
  });
  if(!lines.length){ toast('السلة فاضية — ضيف منتجات الأول'); view='cart'; render(); return; }

  var order={ ref:refNo(), name:name, phone:phone, address:address, payment:payment, notes:notes,
    lines:lines, total:lines.reduce(function(s,l){ return s + l.qty*l.price; },0) };
  lastOrder=order; lastRef=order.ref; checkoutDraft={};
  var url=submitOrder(order);
  sync(false);
  var a=document.createElement('a'); a.href=url; a.target='_blank'; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove();
  view='done'; render(); toast('رسالة الطلب جاهزة 💚');
}

/* زر "أضف للسلة" الذهبي في صفحة المنتج (داخل .pd-actions) */
function injectAddButtons(){
  if(/product\.html/i.test(location.pathname) && !document.getElementById('ckBigAdd')){
    var pid=new URLSearchParams(location.search).get('p'); var p=pid&&findP(pid);
    if(!p) return;
    var actions=document.querySelector('.pd-actions');
    if(actions && !actions.querySelector('#ckBigAdd')){
      var waBtn=actions.querySelector('.btn-wa');
      var big=h('<button type="button" class="btn ck-addbig" id="ckBigAdd" data-add="'+esc(p.id)+'">'+IC.cart+' أضف للسلة</button>');
      if(waBtn) waBtn.insertAdjacentElement('afterend', big); else actions.appendChild(big);
    }
  }
}

/* تفويض عام لأزرار data-add (كروت المنتجات + صفحة المنتج) */
function bindAddDelegation(){
  document.addEventListener('click',function(e){
    var btn=e.target.closest('[data-add]'); if(!btn) return;
    if(btn.closest('#cartRoot')) return;
    e.preventDefault(); e.stopPropagation();
    Cart.add(btn.getAttribute('data-add'),1); sync(true); toast('اتضاف للسلة 💚');
  },true);
}

function mount(){
  root=document.getElementById('cartRoot'); if(!root){ console.warn('[Cart] #cartRoot مش موجود في الصفحة'); return; }
  var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);

  var btn=h('<button type="button" class="ck-btn" id="ckBtn" aria-label="سلة المشتريات">'+IC.cart+'<span class="ck-badge" hidden>0</span></button>');
  var utils=document.querySelector('.nav-utils');
  if(utils) utils.appendChild(btn); else document.body.appendChild(btn);

  /* ما فيش style="display:none" هنا — كان بيخلي الموديل ميت يظهر عمرو */
  fab=h('<button type="button" class="ck-fab" aria-label="سلة المشتريات">'+IC.cart+'<span class="ck-badge" hidden>0</span></button>');
  root.appendChild(fab);
  scrim=h('<div class="ck-scrim"></div>'); root.appendChild(scrim);
  drawer=h('<aside class="ck-drawer" role="dialog" aria-modal="true" aria-label="سلة المشتريات"><div class="ck-head"><h3>سلة المشتريات</h3><button type="button" class="ck-x" aria-label="إغلاق">'+IC.x+'</button></div><div class="ck-body"></div><div class="ck-foot"></div></aside>');
  drawer.inert=true; drawer.setAttribute('aria-hidden','true');
  drawer.addEventListener('keydown',function(e){
    if(e.key!=='Tab') return;
    var nodes=Array.from(drawer.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href]')).filter(function(el){return el.getClientRects().length;});
    if(!nodes.length){e.preventDefault();return;}
    if(e.shiftKey && document.activeElement===nodes[0]){e.preventDefault();nodes[nodes.length-1].focus();}
    else if(!e.shiftKey && document.activeElement===nodes[nodes.length-1]){e.preventDefault();nodes[0].focus();}
  });
  root.appendChild(drawer);
  var siteHeader=document.querySelector('.header');
  if(siteHeader){
    var measureHeader=function(){document.documentElement.style.setProperty('--actual-header-h',siteHeader.offsetHeight+'px');};
    measureHeader();
    if(typeof ResizeObserver!=='undefined') new ResizeObserver(measureHeader).observe(siteHeader);
    else window.addEventListener('resize',measureHeader);
  }
  toastEl=h('<div class="ck-toast" role="status"></div>'); root.appendChild(toastEl);

  badge=btn.querySelector('.ck-badge'); fabBadge=fab.querySelector('.ck-badge');
  bodyEl=drawer.querySelector('.ck-body'); footEl=drawer.querySelector('.ck-foot');

  btn.addEventListener('click',function(){open('cart');});
  fab.addEventListener('click',function(){open('cart');});
  scrim.addEventListener('click',close);
  drawer.querySelector('.ck-x').addEventListener('click',close);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  bindBody(); bindAddDelegation();
  sync(false);

  injectAddButtons();
  new MutationObserver(function(){ injectAddButtons(); }).observe(document.body,{childList:true,subtree:true});
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount); else mount();
})();