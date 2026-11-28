/* =========================================================
   KALA KENDRA OS — core: data, helpers, form engine, CRUD
   engine, messaging dispatch, AI, roles & login, router
   ========================================================= */
const K='kalakendra_os_v2';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,9);
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const nowTime=()=>new Date().toTimeString().slice(0,5);
const addDays=(n,base)=>{const d=base?new Date(base):new Date();d.setDate(d.getDate()+n);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const ym=(d)=>(d||today()).slice(0,7);
const monthName=m=>new Date(m+'-01').toLocaleString('en-IN',{month:'long',year:'numeric'});
const inr=n=>'₹'+Math.round(Number(n||0)).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=(a,f)=>a.reduce((s,x)=>s+Number(f?f(x):x||0),0);
const pct=(a,b)=>b?Math.round(a/b*100):0;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('s');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('s'),2200)}
function dl(t,n,m){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;a.click()}
function csv(rows){return rows.map(r=>r.map(x=>`"${String(x??'').replace(/"/g,'""')}"`).join(',')).join('\n')}
function words(n){n=Math.round(n);if(!n)return'Zero';const a=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],b=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  const t=x=>x<20?a[x]:b[Math.floor(x/10)]+(x%10?' '+a[x%10]:'');const h=x=>x>=100?a[Math.floor(x/100)]+' Hundred'+(x%100?' '+t(x%100):''):t(x);
  let s='';const cr=Math.floor(n/1e7);n%=1e7;const l=Math.floor(n/1e5);n%=1e5;const th=Math.floor(n/1e3);n%=1e3;
  if(cr)s+=h(cr)+' Crore ';if(l)s+=t(l)+' Lakh ';if(th)s+=t(th)+' Thousand ';if(n)s+=h(n);return s.trim()}
function haversine(a,b,c,d){const R=6371e3,r=x=>x*Math.PI/180;const dl=r(c-a),dn=r(d-b);const x=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
function printHTML(title,body,css=''){const w=window.open('','_blank');if(!w){toast('Allow pop-ups to print');return}
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><link href="https://fonts.googleapis.com/css2?family=Yatra+One&family=Tiro+Devanagari+Hindi&family=DM+Sans:wght@400;700&display=swap" rel="stylesheet"><style>body{font-family:'DM Sans',sans-serif;color:#1a1310;margin:0;padding:24px}h1,h2,.y{font-family:'Yatra One';font-weight:400;color:#7a1f1f}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ccb;padding:7px 9px;text-align:left;font-size:13px}th{background:#f3e7d2}.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #7a1f1f;padding-bottom:10px;margin-bottom:16px}.r{text-align:right}@page{margin:12mm}${css}</style></head><body>${body}<script>setTimeout(()=>print(),700)<\/script></body></html>`);w.document.close()}
const letterhead=()=>`<div class="hd"><div><h1 style="margin:0;font-size:28px">कला केंद्र रायपुर</h1><div style="font-size:12px">${esc(S().org)} · ${esc(S().addr)}<br>☎ ${esc(S().phone)} ${S().email?'· '+esc(S().email):''} ${S().gstin?'· GSTIN '+esc(S().gstin):''}</div></div><div style="font-size:11px;text-align:right">An initiative of<br>District Administration, Raipur</div></div>`;

/* ---------------- DATA ---------------- */
let db;
const S=()=>db.settings;
const COLLS=['courses','batches','students','charges','payments','remlog','staff','users','punches','leads','bookings','events','guests','gifts','giftLog','campaigns','inbox','blogs','invoices','instruments','maint','uniforms','universities','exams','assess','kpiDefs','exits','achievers'];
function load(){
  try{db=JSON.parse(localStorage.getItem(K))}catch(e){}
  if(!db)db=seed();
  COLLS.forEach(c=>db[c]=db[c]||[]);db.attendance=db.attendance||{};db.tkpi=db.tkpi||{};db.roles=db.roles||defaultRoles();
  fixBlogDates();ensureTech();importWebsite();if(typeof ensureOps==='function')ensureOps();if(typeof ensureExtras==='function')ensureExtras();if(typeof ensureRelease==='function')ensureRelease();if(typeof ensureMedia==='function')ensureMedia();if(typeof ensurePnl==='function')ensurePnl();if(typeof ensureGrowth==='function')ensureGrowth();save();
}
const BLOG_FIX={'Why every child should learn one art form':'2026-06-15','Inside the Kala Kendra recording studio':'2026-07-20'};
function fixBlogDates(){(db.blogs||[]).forEach(b=>{if(BLOG_FIX[b.title])b.date=BLOG_FIX[b.title]})}
const byDateDesc=(a,b)=>String(b.date||'').localeCompare(String(a.date||''));
function save(){try{localStorage.setItem(K,JSON.stringify(db))}catch(e){toast('⚠️ Storage full — download a backup and remove photos')}
  // share public data with the website (same domain)
  try{localStorage.setItem('kk_public',JSON.stringify({
    blogs:db.blogs.filter(b=>b.status==='Published').sort(byDateDesc).map(b=>({title:b.title,cat:b.cat,date:b.date,cover:b.cover,art:b.art||'',body:b.body,source:b.source||'',source2:b.source2||''})),
    fees:db.courses.map(c=>({name:c.name,cat:c.cat,photo:c.photo||'',admission:c.admission,monthly:c.monthly,quarterly:c.quarterly,half:c.half,annual:c.annual,sibling:c.sibling||0})),
    achievers:db.achievers.filter(a=>a.show!=='No').map(a=>({name:a.name,seg:a.seg,title:a.title,org:a.org,place:a.place,year:a.year,course:a.course,photo:a.photo||''})),
    org:{phone:S().phone,name:S().org},pkg:S().pkg,group:S().group,kala:typeof kalaSabke==='function'&&db.scholar?kalaSabke():null,special:(db.specialClasses||[]).map(x=>({title:x.title,for:x.for,days:x.days,time:x.time,start:x.start,fee:x.fee,note:x.note})),
    certs:(db.certs||[]).map(c=>({code:c.code,name:c.name,type:c.type,detail:c.detail,date:c.date})),
    today:{checkins:(db.stuChecks||[]).filter(c=>c.date===today()).length,learners:db.students.filter(s=>s.status==='Active').length,batches:db.batches.length,staff:(db.punches||[]).filter(p=>p.date===today()&&p.in).length,date:today()},
    events:db.events.filter(e=>e.date>=today()&&e.public!=='No').sort((a,b)=>a.date.localeCompare(b.date)).slice(0,6)}))}catch(e){}}
function importWebsite(){
  try{const w=JSON.parse(localStorage.getItem('kk_web_enquiries')||'[]');w.forEach(x=>db.leads.push({id:uid(),name:x.name,phone:x.phone,course:x.course,source:'Website',stage:'New',note:x.msg||'',date:(x.date||today()).slice(0,10)}));localStorage.removeItem('kk_web_enquiries')}catch(e){}
  try{const w=JSON.parse(localStorage.getItem('kk_web_admissions')||'[]');w.forEach(x=>db.students.push({...x,id:uid(),admNo:nextAdm(),status:'Pending',source:'Website form'}));localStorage.removeItem('kk_web_admissions')}catch(e){}
}
const byId=(c,id)=>db[c].find(x=>x.id===id);
const courseImg=n=>(db.courses.find(c=>c.name===n)||{}).photo||artURI(n);
const batchOf=id=>byId('batches',id);
const stuOf=id=>byId('students',id);
const staffOf=id=>byId('staff',id);
const courseOf=name=>db.courses.find(c=>c.name===name);
const bLabel=b=>b?`${b.course} · ${b.days} ${b.time}`:'—';
function nextAdm(){const y=new Date().getFullYear();const n=db.students.filter(s=>(s.admNo||'').includes('/'+y+'/')).length+1;return`KK/${y}/${String(n).padStart(4,'0')}`}
function fy(){const d=new Date();const y=d.getMonth()>=3?d.getFullYear():d.getFullYear()-1;return`${y}-${String(y+1).slice(2)}`}

/* ---------------- FORM ENGINE ----------------
 field: {k,l,t,opts,req,d,full,ph,sec}
 t: text|tel|email|number|date|month|time|select|textarea|check|file|sec|html  */
let _formObj=null;
function form(title,fields,obj,onSave,onDel,opt={}){
  const f=$('#df'),d=$('#dlg');obj=obj||{};_formObj=obj;d.className=opt.wide?'wide':'';
  f.innerHTML=`<h2>${esc(title)}</h2>${opt.intro||''}<div class="fg">`+fields.map(x=>{
    if(x.t==='sec')return`<div class="sec">${esc(x.l)}</div>`;
    if(x.t==='html')return`<div style="grid-column:1/-1">${x.html}</div>`;
    const full=(x.full||x.t==='textarea')?'style="grid-column:1/-1"':'';
    const raw=obj[x.k]??(typeof x.d==='function'?x.d():x.d)??'';const v=esc(raw);
    if(x.t==='select'){const opts=typeof x.opts==='function'?x.opts():x.opts;return`<label ${full}>${esc(x.l)}<select name="${x.k}" ${x.req?'required':''}>${x.blank?'<option value="">—</option>':''}${opts.map(o=>{const[val,lab]=Array.isArray(o)?o:[o,o];return`<option value="${esc(val)}" ${String(raw)===String(val)?'selected':''}>${esc(lab)}</option>`}).join('')}</select></label>`}
    if(x.t==='textarea')return`<label ${full}>${esc(x.l)}<textarea name="${x.k}" rows="${x.rows||3}" placeholder="${esc(x.ph||'')}">${v}</textarea></label>`;
    if(x.t==='check')return`<label ${full} style="display:flex;gap:8px;align-items:center;flex-direction:row"><input type="checkbox" name="${x.k}" ${raw===true||raw==='on'||raw==='Yes'?'checked':''}> ${esc(x.l)}</label>`;
    if(x.t==='file')return`<label ${full}>${esc(x.l)}<input type="file" accept="image/*" data-k="${x.k}"></label>`;
    return`<label ${full}>${esc(x.l)}<input name="${x.k}" type="${x.t||'text'}" value="${v}" placeholder="${esc(x.ph||'')}" ${x.req?'required':''} ${x.t==='number'?'step="any"':''}></label>`}).join('')+
    `</div><div class="acts">${onDel&&E()?'<button type="button" class="btn r" id="dd">Delete</button>':''}${(opt.extra||[]).map((b,i)=>`<button type="button" class="btn g" data-x="${i}">${b[0]}</button>`).join('')}<button type="button" class="btn g" id="dc">Close</button>${onSave&&(E()||opt.allowView)?`<button class="btn">${opt.saveLabel||'Save'}</button>`:''}</div>`;
  d.showModal();f.scrollTop=0;
  $('#dc').onclick=()=>d.close();
  (opt.extra||[]).forEach((b,i)=>f.querySelector(`[data-x="${i}"]`).onclick=()=>b[1](obj));
  if(onDel&&$('#dd'))$('#dd').onclick=()=>{if(confirm('Delete this record?')){onDel();save();d.close();toast('Deleted');rerender()}};
  const files={};f.querySelectorAll('input[type=file]').forEach(inp=>inp.onchange=()=>{const fl=inp.files[0];if(!fl)return;resizeImg(fl,220).then(u=>files[inp.dataset.k]=u)});
  f.onsubmit=e=>{e.preventDefault();const o=Object.fromEntries(new FormData(f));
    fields.forEach(x=>{if(x.t==='number')o[x.k]=Number(o[x.k]||0);if(x.t==='check')o[x.k]=!!o[x.k]});Object.assign(o,files);
    const r=onSave(o);if(r===false)return;save();d.close();toast('Saved ✓');rerender()};
}
function resizeImg(file,max){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const s=Math.min(1,max/Math.max(im.width,im.height));c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};im.src=r.result};r.readAsDataURL(file)})}
function info(title,html,opt={}){const f=$('#df'),d=$('#dlg');d.className=opt.wide?'wide':'';f.innerHTML=`<h2>${esc(title)}</h2>${html}<div class="acts">${(opt.extra||[]).map((b,i)=>`<button type="button" class="btn ${b[2]||'g'}" data-x="${i}">${b[0]}</button>`).join('')}<button type="button" class="btn g" id="dc">Close</button></div>`;d.showModal();$('#dc').onclick=()=>d.close();(opt.extra||[]).forEach((b,i)=>f.querySelector(`[data-x="${i}"]`).onclick=b[1]);f.onsubmit=e=>e.preventDefault()}

/* ---------------- CRUD ENGINE ---------------- */
const ST={};// per-page UI state
function crud(def){
  const st=ST[cur]=ST[cur]||{q:'',f:''};
  let rows=db[def.coll].slice();
  if(def.filter)rows=rows.filter(def.filter);
  if(st.q)rows=rows.filter(r=>(def.search?def.search(r):JSON.stringify(r)).toLowerCase().includes(st.q.toLowerCase()));
  if(def.facet&&st.f)rows=rows.filter(r=>def.facet.get(r)===st.f);
  if(def.sort)rows.sort(def.sort);
  return`${def.top||''}<div class="tools"><input type="search" placeholder="Search…" value="${esc(st.q)}" oninput="ST[cur].q=this.value;rerender(true)">
   ${def.facet?`<select onchange="ST[cur].f=this.value;rerender()"><option value="">${def.facet.label}</option>${(typeof def.facet.opts==='function'?def.facet.opts():def.facet.opts).map(o=>`<option ${st.f===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`:''}
   ${def.tools||''}<span style="color:var(--muted);font-size:12.5px">${rows.length} records</span></div>
   <div class="tbl"><table><tr>${def.cols.map(c=>`<th>${c[0]}</th>`).join('')}<th></th></tr>
   ${rows.map(r=>`<tr>${def.cols.map(c=>`<td>${c[1](r)}</td>`).join('')}<td style="white-space:nowrap;text-align:right">${def.actions?def.actions(r):''} <button class="btn sm g" onclick="crudEdit('${def.coll}','${r.id}')">${E()?'Edit':'View'}</button></td></tr>`).join('')}</table>${rows.length?'':'<div class="empty">Nothing here yet</div>'}</div>`;
}
const DEFS={};// coll -> {title, fields, onNew}
function crudAdd(coll,preset={}){const D=DEFS[coll];form('New '+D.title,D.fields(),{...(D.defaults?D.defaults():{}),...preset},o=>{const r={id:uid(),...o};if(D.beforeAdd&&D.beforeAdd(r)===false)return false;db[coll].push(r);D.afterSave&&D.afterSave(r)},null,{wide:D.wide,intro:D.intro})}
function crudEdit(coll,id){const D=DEFS[coll],r=byId(coll,id);form((E()?'Edit ':'')+D.title,D.fields(),r,o=>{Object.assign(r,o);D.afterSave&&D.afterSave(r)},()=>db[coll]=db[coll].filter(x=>x.id!==id),{wide:D.wide,extra:D.extra?D.extra(r):[]})}

/* ---------------- MESSAGING ----------------
 Without a webhook: opens WhatsApp / email one by one.
 With a webhook (n8n / Make / Zapier / AiSensy / Interakt / WATI):
 every message is POSTed as JSON and sent automatically.            */
const waLink=(p,m)=>`https://wa.me/91${String(p||'').replace(/\D/g,'').slice(-10)}?text=${encodeURIComponent(m)}`;
async function dispatch(channel,to,msg,meta={}){
  if(S().webhook){try{await fetch(S().webhook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({channel,to,message:msg,subject:meta.subject||'',email:meta.email||'',name:meta.name||'',type:meta.type||'',category:meta.category||'',media:meta.media||'',mediaType:meta.mediaType||'',org:S().org})});return true}catch(e){toast('Webhook failed — opening manually');}}
  if(channel==='sms'){window.open(`sms:${String(to||'').replace(/[^\d+]/g,'')}?&body=${encodeURIComponent(msg)}`,'_blank');return false}
  if(channel==='email')window.open(`mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(meta.subject||S().org)}&body=${encodeURIComponent(msg)}`);
  else window.open(waLink(to,msg),'_blank');
  return false;
}
function bulkSend(title,list,onSent){// list: [{to,name,msg,channel,email,subject,ref}]
  list=list.filter(x=>x.to);
  if(!list.length)return toast('No recipients with a number / email');
  if(S().webhook){(async()=>{let n=0;for(const x of list){await dispatch(x.channel||'whatsapp',x.to,x.msg,x);onSent&&onSent(x);n++}save();toast(`✓ ${n} messages sent via automation`);rerender()})();return}
  info(title,`<div class="note b">Automation not connected — tap each <b>Send</b> to open WhatsApp/Mail. Connect a webhook in <b>Settings → Automation</b> to send all automatically.</div><div class="list" style="max-height:50vh;overflow:auto">${list.map((x,i)=>`<div class="it"><span><b>${esc(x.name)}</b><br><small>${esc(x.msg.slice(0,90))}…</small></span><button class="btn sm" id="bs${i}">Send</button></div>`).join('')}</div>`);
  list.forEach((x,i)=>$('#bs'+i).onclick=e=>{dispatch(x.channel||'whatsapp',x.to,x.msg,x);onSent&&onSent(x);save();e.target.textContent='Sent ✓';e.target.className='btn sm g'});
}
const fill=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]??'');

/* ---------------- AI ----------------
 With a Claude API key in Settings → AI, calls Claude directly.
 Without a key, uses the built-in smart templates (works offline). */
async function ai(prompt,fallback,json=false){
  if(!S().aiKey){return fallback()}
  try{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':S().aiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
    body:JSON.stringify({model:S().aiModel||'claude-sonnet-5-5',max_tokens:2500,system:`You are the assistant inside the operating system of Kala Kendra Raipur, an arts training centre (music, dance, fine arts) and recording studio run as an initiative of District Administration Raipur, Chhattisgarh, India. Today is ${today()}. Be practical, culturally aware (Chhattisgarh & Indian festivals, folk forms) and concise.${json?' Reply with valid JSON only, no prose, no code fences.':''}`,messages:[{role:'user',content:prompt}]})});
    const j=await r.json();if(!r.ok)throw new Error(j.error?.message||r.status);let t=j.content.map(c=>c.text||'').join('');
    if(json){t=t.replace(/^```(json)?|```$/g,'').trim();return JSON.parse(t)}return t;
  }catch(e){toast('AI error: '+e.message+' — using built-in');return fallback()}
}
const aiBadge=()=>'';

/* ---------------- ROLES & LOGIN ---------------- */
const ROLE_NAMES=['Admin','Manager','Office','Accountant','Teacher','Studio Manager'];
function defaultRoles(){const r={};const P=PAGES_ALL();
  ROLE_NAMES.forEach(n=>{r[n]={};P.forEach(p=>r[n][p]='none')});
  P.forEach(p=>{r.Admin[p]='edit';r.Manager[p]=['roles','settings'].includes(p)?'view':'edit'});
  ['dashboard','enquiries','admissions','batches','attendance','exams','kpi','exits','fests','invitations','gifting','inbox','marketing','blogs','content','achievers','studio','uniforms','punch'].forEach(p=>r.Office[p]='edit');['feestructure','ledger','reminders','staff','reports','instruments'].forEach(p=>r.Office[p]='view');
  ['dashboard','feestructure','ledger','reminders','invoices','reports','gifting','punch'].forEach(p=>r.Accountant[p]='edit');['admissions','staff','instruments','studio','exits'].forEach(p=>r.Accountant[p]='view');
  ['dashboard','attendance','kpi','punch'].forEach(p=>r.Teacher[p]='edit');['admissions','batches','exams','events','fests','instruments','tkpi'].forEach(p=>r.Teacher[p]='view');
  ['dashboard','studio','instruments','invoices','punch'].forEach(p=>r['Studio Manager'][p]='edit');['events','fests'].forEach(p=>r['Studio Manager'][p]='view');
  return r}
let me=null;
function sess(v){try{if(v===undefined)return sessionStorage.getItem('kk_user');if(v===null)sessionStorage.removeItem('kk_user');else sessionStorage.setItem('kk_user',v)}catch(e){return window._kkuser}window._kkuser=v}
let perm=p=>me?(db.roles[me.role]?.[p]||'none'):'none';
/* ---- hidden Tech Manager (separate password, invisible to Admin & everyone) ---- */
function hsh(str,seed=7){let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36)}
function ensureTech(){db.tech=db.tech||{};db.tech.users=db.tech.users||[{id:'tech_1',name:'Tech Manager',hash:hsh('GTech@2026')}];db.tech.keys=db.tech.keys||[]}
const isTech=()=>!!(me&&me.role==='Tech Manager');
const techMe=id=>{const t=(db.tech?.users||[]).find(x=>x.id===id);return t?{id:t.id,name:t.name,role:'Tech Manager',staff:'',tech:true}:null};
const E=()=>perm(cur)==='edit';
function showLogin(){const L=$('#login');L.style.display='grid';
  if(/tech/i.test(location.hash)){L.innerHTML=`<div class="bx"><div class="brand" style="padding:0"><div class="m" style="background:#26365c">⚙</div><div><h2>Tech Console</h2></div></div><p style="color:var(--muted)">Kala Kendra OS · technical team</p>
    <select id="lu">${db.tech.users.map(u=>`<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select><input id="lp" type="password" placeholder="Tech password" autocomplete="current-password"><button class="btn" id="lb" style="background:#26365c">Sign in</button><a href="#" onclick="resetFlow(true);return false" style="color:#26365c;font-size:13px;text-align:center">Forgot password?</a></div>`;
    const go_=()=>{const t=db.tech.users.find(x=>x.id===$('#lu').value);if(typeof loginGuard==='function'&&!loginGuard(!!(t&&t.hash===hsh($('#lp').value))))return;if(t&&t.hash===hsh($('#lp').value)){me=techMe(t.id);sess(t.id);L.style.display='none';boot()}else toast('Wrong password')};
    $('#lb').onclick=go_;$('#lp').onkeydown=e=>{if(e.key==='Enter')go_()};setTimeout(()=>$('#lp').focus(),100);return}
  L.innerHTML=`<div class="bx"><div class="brand" style="padding:0"><div class="m">क</div><div><h2>Kala Kendra OS</h2></div></div><p style="color:var(--muted)">Sign in to continue</p>
  <select id="lu">${db.users.map(u=>`<option value="${u.id}">${esc(u.name)} — ${esc(u.role)}</option>`).join('')}</select><input id="lp" type="password" inputmode="numeric" placeholder="PIN"><button class="btn" id="lb">Sign in</button>
  <a href="#" onclick="resetFlow(false);return false" style="color:var(--deep);font-size:13px;text-align:center;font-weight:700">Forgot PIN? Reset via SMS / WhatsApp / Email</a><small style="color:var(--muted)">First time? Admin PIN is <b>1234</b> — change it in Team → Roles & Access.</small></div>`;
  const go_=()=>{const u=byId('users',$('#lu').value);if(typeof loginGuard==='function'&&!loginGuard(!!(u&&String(u.pin)===$('#lp').value)))return;if(u&&String(u.pin)===$('#lp').value){me=u;sess(u.id);L.style.display='none';boot()}else toast('Wrong PIN')};
  $('#lb').onclick=go_;$('#lp').onkeydown=e=>{if(e.key==='Enter')go_()};setTimeout(()=>$('#lp').focus(),100)}
function logout(){me=null;sess(null);showLogin()}
/* ---------- PIN / password reset via SMS, WhatsApp or Email (every attempt is logged) ---------- */
const maskTo=(c,v)=>!v?'—':c==='email'?String(v).replace(/^(.).*(@.*)$/,'$1***$2'):'••••••'+String(v).replace(/\D/g,'').slice(-4);
function contactOf(u,tech){if(tech)return{phone:u.phone||'',email:u.email||''};const s=staffOf(u.staff)||{};return{phone:u.phone||s.phone||'',email:u.email||s.email||''}}
function logReset(e){db.resetLog=db.resetLog||[];db.resetLog.unshift({id:uid(),date:today(),time:nowTime(),...e});db.resetLog=db.resetLog.slice(0,500);save()}
function resetFlow(tech){const L=$('#login'),list=tech?db.tech.users:db.users;
  L.innerHTML=`<div class="bx"><h2>${tech?'Reset tech password':'Reset PIN'}</h2><p style="color:var(--muted);font-size:13px">A 6-digit code will be sent to the mobile / email saved for this account.</p>
   <select id="ru">${list.map(u=>`<option value="${u.id}">${esc(u.name)}${tech?'':' — '+esc(u.role)}</option>`).join('')}</select>
   <div id="rch" style="display:grid;gap:8px"></div><a href="#" onclick="showLogin();return false" style="font-size:13px;text-align:center;color:var(--muted)">← Back to sign in</a></div>`;
  const draw=()=>{const u=list.find(x=>x.id===$('#ru').value),c=contactOf(u,tech);
    $('#rch').innerHTML=[['whatsapp','💬 WhatsApp',c.phone],['sms','📱 Text message (SMS)',c.phone],['email','✉️ Email',c.email]].map(([ch,l,to])=>`<button class="btn ${to?'g':''}" ${to?'':'disabled style="opacity:.45"'} data-ch="${ch}">${l} ${to?'· '+maskTo(ch,to):'· not saved'}</button>`).join('')+(!c.phone&&!c.email?`<small style="color:var(--bad)">No mobile or email saved for this account — ask ${tech?'another tech member':'the Admin'} to reset it.</small>`:'');
    $$('#rch [data-ch]').forEach(b=>b.onclick=()=>sendOtp(u,tech,b.dataset.ch,b.dataset.ch==='email'?c.email:c.phone))};
  $('#ru').onchange=draw;draw()}
let _otp=null;
function sendOtp(u,tech,ch,to){const code=String(Math.floor(100000+Math.random()*900000));_otp={code,uid:u.id,tech,ch,to,exp:Date.now()+10*60e3,tries:0};
  const msg=`Kala Kendra OS: your ${tech?'password':'PIN'} reset code is ${code}. Valid for 10 minutes. If you did not ask for this, ignore this message.`;
  dispatch(ch,to,msg,{subject:'Kala Kendra OS — reset code',email:ch==='email'?to:'',name:u.name,type:'otp'});
  logReset({user:u.name,role:tech?'Tech Manager':u.role,tech:!!tech,channel:ch,to:maskTo(ch,to),status:'Code sent',by:'Self (login screen)'});
  const L=$('#login');L.innerHTML=`<div class="bx"><h2>Enter code</h2><p style="color:var(--muted);font-size:13px">Code sent by ${ch==='sms'?'SMS':ch==='email'?'email':'WhatsApp'} to ${maskTo(ch,to)}.</p>
   <input id="r1" inputmode="numeric" maxlength="6" placeholder="6-digit code" autocomplete="one-time-code"><input id="r2" type="password" placeholder="${tech?'New password (min 8 characters)':'New PIN (4–6 digits)'}"><input id="r3" type="password" placeholder="Confirm"><button class="btn" id="rgo">Set new ${tech?'password':'PIN'}</button>
   <a href="#" onclick="resetFlow(${tech});return false" style="font-size:13px;text-align:center;color:var(--muted)">Resend / change method</a></div>`;
  setTimeout(()=>$('#r1').focus(),100);
  $('#rgo').onclick=()=>{const o=_otp;if(!o||Date.now()>o.exp){toast('Code expired — request a new one');return resetFlow(tech)}
    if($('#r1').value.trim()!==o.code){o.tries++;if(o.tries>=3){logReset({user:u.name,role:tech?'Tech Manager':u.role,tech:!!tech,channel:ch,to:maskTo(ch,to),status:'Failed (3 wrong codes)',by:'Self'});_otp=null;toast('Too many wrong codes');return resetFlow(tech)}return toast('Wrong code')}
    const p1=$('#r2').value,p2=$('#r3').value;if(p1!==p2)return toast('Does not match');
    if(tech){if(p1.length<8)return toast('Use at least 8 characters');db.tech.users.find(x=>x.id===u.id).hash=hsh(p1)}else{if(!/^\d{4,6}$/.test(p1))return toast('PIN must be 4–6 digits');byId('users',u.id).pin=p1}
    logReset({user:u.name,role:tech?'Tech Manager':u.role,tech:!!tech,channel:ch,to:maskTo(ch,to),status:'Reset done',by:'Self'});_otp=null;save();toast('✓ Updated — sign in now');showLogin()}}
function adminReset(id){const u=byId('users',id),c=contactOf(u);form('Reset PIN — '+u.name,[{k:'ch',l:'Send new PIN by',t:'select',opts:[...(c.phone?[['whatsapp','WhatsApp · '+maskTo('whatsapp',c.phone)],['sms','SMS · '+maskTo('sms',c.phone)]]:[]),...(c.email?[['email','Email · '+maskTo('email',c.email)]]:[]),['none','Don\'t send — I will tell them']]}],{},o=>{const pin=String(Math.floor(1000+Math.random()*9000));u.pin=pin;
  if(o.ch!=='none')dispatch(o.ch,o.ch==='email'?c.email:c.phone,`Kala Kendra OS: your new PIN is ${pin}. Please change it after you sign in.`,{subject:'Kala Kendra OS — new PIN',email:o.ch==='email'?c.email:'',name:u.name,type:'pin_reset'});
  logReset({user:u.name,role:u.role,tech:false,channel:o.ch,to:o.ch==='none'?'—':maskTo(o.ch,o.ch==='email'?c.email:c.phone),status:'Reset by admin',by:me.name});if(o.ch==='none')setTimeout(()=>info('New PIN',`<p style="font-size:28px;font-weight:700;text-align:center">${pin}</p><p class="s">Tell this PIN to ${esc(u.name)}. It is saved in the reset log (without the PIN).</p>`),200)})}
const resetTable=rows=>`<div class="tbl"><table><tr><th>Date</th><th>Time</th><th>Account</th><th>Role</th><th>Sent by</th><th>To</th><th>Status</th><th>Done by</th></tr>${rows.map(r=>`<tr><td>${r.date}</td><td>${r.time}</td><td><b>${esc(r.user)}</b></td><td>${esc(r.role)}</td><td>${esc({whatsapp:'WhatsApp',sms:'SMS',email:'Email',none:'Told in person'}[r.channel]||r.channel)}</td><td><small>${esc(r.to)}</small></td><td><span class="pill ${/done|admin/i.test(r.status)?'p-ok':/Fail/.test(r.status)?'p-bad':'p-warn'}">${esc(r.status)}</span></td><td><small>${esc(r.by)}</small></td></tr>`).join('')}</table>${rows.length?'':'<div class="empty">No resets yet</div>'}</div>`;

/* ---------------- ROUTER ---------------- */
const V={};const PAGES=[];// [key,icon,title,sub,group,addFn]
function page(key,icon,title,sub,group,add){PAGES.push({key,icon,title,sub,group,add})}
function PAGES_ALL(){return PAGES.map(p=>p.key)}
let cur='dashboard';
function go(p){if(perm(p)==='none'){p=PAGES.find(x=>perm(x.key)!=='none')?.key||'dashboard'}cur=p;const pg=PAGES.find(x=>x.key===p);
  let g='';$('#nav').innerHTML=PAGES.filter(x=>perm(x.key)!=='none').map(x=>{const h=x.group!==g?`<div class="grp">${x.group}</div>`:'';g=x.group;const b=badge(x.key);return h+`<button class="${x.key===p?'on':''}" onclick="go('${x.key}');side.classList.remove('open')"><span>${x.icon}</span>${x.title}${b?`<span class="n">${b}</span>`:''}</button>`}).join('');
  $('#me').innerHTML=`<b>${esc(me.name)}</b>${esc(me.role)} · <a href="#" onclick="logout();return false" style="color:#fff">Sign out</a>`;
  $('#pt').textContent=pg.title;$('#ps').innerHTML=pg.sub+(perm(p)==='view'?' · <span class="pill">View only</span>':'');
  $('#pa').innerHTML='';if(pg.add&&E()){const b=document.createElement('button');b.className='btn';b.textContent='+ Add';b.onclick=pg.add;$('#pa').appendChild(b)}
  (pg.actions&&E())&&pg.actions().forEach(([l,fn,c])=>{const b=document.createElement('button');b.className='btn '+(c||'g');b.textContent=l;b.onclick=fn;$('#pa').appendChild(b)});
  $('#view').innerHTML=V[p]();window.scrollTo(0,0)}
function rerender(keepFocus){const a=document.activeElement,pos=a&&a.type==='search'?a.selectionStart:null;$('#view').innerHTML=V[cur]();if(keepFocus&&pos!==null){const i=$('#view input[type=search]');if(i){i.focus();i.setSelectionRange(pos,pos)}}}
function badge(k){if(k==='enquiries')return db.leads.filter(l=>l.stage==='New').length;if(k==='inbox')return db.inbox.filter(m=>m.status==='Unread').length;if(k==='reminders')return reminderQueue().length;if(k==='admissions')return db.students.filter(s=>s.status==='Pending').length;return 0}
const side=document.getElementById('side');
