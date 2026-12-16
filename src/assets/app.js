(()=>{
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s), C=window.KJ||{};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const d=$('#date'); if(d)d.textContent=new Date().toLocaleDateString('hi-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
let tm; function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tm);tm=setTimeout(()=>t.hidden=true,3500)}

// खबरों की सूची (खोज और सूचना पैनल के लिए) - पहली बार ज़रूरत पड़ने पर लोड होती है
let NEWS=null;
const load=()=>NEWS?Promise.resolve(NEWS):fetch('/news.json').then(r=>r.json()).catch(()=>[]).then(j=>NEWS=j);
const links=l=>l.map(n=>`<a href="${esc(n.u)}">${esc(n.t)}</a>`).join('')||'<p>कोई खबर नहीं मिली।</p>';

const panel=$('#panel'); let open='';
function close(){if(panel){panel.hidden=true;open=''}}
async function show(kind,q=''){
  if(!panel)return; open=kind; panel.hidden=false;
  if(kind==='search'){
    panel.innerHTML='<input id="q" placeholder="खबर खोजें" aria-label="खबर खोजें"><div id="res"></div>';
    const i=$('#q'); i.value=q; const news=await load();
    const run=()=>{const v=i.value.trim().toLowerCase();$('#res').innerHTML=v?links(news.filter(n=>(n.t+' '+n.s+' '+n.c).toLowerCase().includes(v))):''};
    i.oninput=run; run(); i.focus();
  }else if(kind==='bell'){
    panel.innerHTML='<h2><span>ताज़ा खबरें</span></h2><div id="res"></div>';
    $('#res').innerHTML=links((await load()).slice(0,8));
  }else{
    panel.innerHTML='<h2><span>सभी पेज</span></h2>'+($('#allmenu')||{}).innerHTML;
  }
  panel.scrollIntoView({block:'nearest'});
}

document.addEventListener('click',e=>{
  const p=e.target.closest('[data-panel]'), dr=e.target.closest('[data-drop]'), q=e.target.closest('[data-q]'),
        sc=e.target.closest('[data-scroll]'), v=e.target.closest('[data-video]'), tb=e.target.closest('[data-tab]'), cp=e.target.closest('[data-copy]');
  all('[data-drop]').forEach(b=>{const on=b===dr&&b.nextElementSibling.hidden;b.nextElementSibling.hidden=!on;b.setAttribute('aria-expanded',on)});
  if(p){e.preventDefault();open===p.dataset.panel?close():show(p.dataset.panel)}
  if(q)show('search',q.dataset.q);
  if(sc)$('#chips').scrollBy({left:sc.dataset.scroll*240,behavior:'smooth'});
  if(v){e.preventDefault();toast('इस वीडियो का लिंक अभी नहीं जोड़ा गया है।')}
  if(e.target.closest('#bx'))$('#brk').hidden=true;
  if(tb){const box=tb.closest('.box');
    box.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b===tb));
    box.querySelectorAll('.tabpanel').forEach(x=>x.hidden=x.id!==tb.dataset.tab)}
  if(cp)navigator.clipboard.writeText(cp.dataset.copy).then(()=>toast('लिंक कॉपी हो गया।'),()=>toast('लिंक कॉपी नहीं हो सका।'));
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();all('.menu').forEach(m=>m.hidden=true)}});

// संपर्क / विज्ञापन फ़ॉर्म: WhatsApp नंबर हो तो सीधे WhatsApp खुलता है, वरना संदेश कॉपी करने को मिलता है
all('[data-form]').forEach(f=>{
  const out=f.querySelector('.out'),text=out.querySelector('textarea');
  f.onsubmit=e=>{e.preventDefault();const [n,m,t]=f.querySelectorAll('input,textarea');
    text.value=`${f.dataset.form}\nनाम: ${n.value}\nमोबाइल: ${m.value}\n${t.value}`;
    if(C.whatsapp){location.href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(text.value);return}
    out.hidden=false;toast('संदेश तैयार है। कॉपी करके हमें भेजें।')};
  f.querySelector('.copy').onclick=()=>navigator.clipboard.writeText(text.value).then(()=>toast('कॉपी हो गया।'),()=>{text.select();toast('चुने हुए text को कॉपी करें।')});
});
})();
