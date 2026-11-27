/* =========================================================
   MODULE RELEASE — every module moves Tech → Preview →
   Approved → Live. Tech decides who previews; the client
   approves; tech takes it live; live access = Roles & Access.
   ========================================================= */
const REL_FIXED=['gtdesk','modules'];             // always tech-only
const REL_STAGES=['Tech','Preview','Approved','Live'];
const REL_PILL={Tech:'p-vio',Preview:'p-warn',Approved:'p-blue',Live:'p-ok'};
const REL_DATA={stucheck:['stuChecks'],leaves:['leaves'],payroll:['payslips'],equipreq:['equipReq'],purchase:['purchases'],notices:['notices'],groups:['groupMsgs'],support:['tickets'],certs:['certs'],speech:[],import:[]};
function ensureRelease(){db.modStage=db.modStage||{};
  if(!db.relSeeded){db.relSeeded=1;const set=(k,stage,to)=>db.modStage[k]={stage,previewTo:to||[],history:[{s:stage,d:today(),by:'G Tech'}]};
    ['officer','liveshow'].forEach(k=>set(k,'Tech'));['speech','certs','import'].forEach(k=>set(k,'Preview',['Admin']))}}
const stageOf=k=>REL_FIXED.includes(k)?'Tech':(db.modStage?.[k]?.stage||'Live');
const techOnly=k=>REL_FIXED.includes(k)||stageOf(k)==='Tech';
function inPreview(k){const m=db.modStage?.[k];return !!(m&&me&&(m.previewTo||[]).some(x=>x===me.role||x===me.id))}
function relPerm(k,base){if(isTech())return'edit';const st=stageOf(k);if(st==='Tech')return'none';if(st==='Preview'||st==='Approved')return inPreview(k)?'edit':'none';return base(k)}
function audKeys(m){const k=new Set();(m.previewTo||[]).forEach(x=>db.users.filter(u=>u.id===x||u.role===x).forEach(u=>{k.add('u:'+u.id);if(u.staff)k.add('t:'+u.staff)}));return[...k]}
const audLabel=m=>(m.previewTo||[]).map(x=>byId('users',x)?.name||x).join(', ')||'—';
function relLog(k,s,note){const m=db.modStage[k]=db.modStage[k]||{stage:'Live',previewTo:[],history:[]};m.history=m.history||[];m.history.push({s,d:today(),by:me.name,note:note||''})}

/* ---------- banner inside a module that is not live yet ---------- */
function releaseBanner(k){const st=stageOf(k);const old0=$('#relbar');if(old0)old0.remove();if(st==='Live'||REL_FIXED.includes(k)||!$('#view'))return;const m=db.modStage[k]||{};const old=$('#relbar');if(old)old.remove();
  const b=document.createElement('div');b.id='relbar';b.className='note';b.style.cssText='display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:2px dashed '+(st==='Tech'?'#6b4fa3':'#b7791f');
  b.innerHTML=st==='Tech'?`<span>🧑‍💻 <b>In development</b> — only the tech team can see this module.</span>`
    :`<span>🧪 <b>PREVIEW · test data</b> — not live yet. Visible to: <b>${esc(audLabel(m))}</b>${st==='Approved'?` · ✅ approved by ${esc(m.approvedBy)} on ${m.approvedOn} — G Tech will take it live`:''}.</span>${st==='Preview'&&!isTech()?`<span><button class="btn sm t" onclick="relApprove('${k}')">✓ Approve for live</button> <button class="btn sm g" onclick="relChanges('${k}')">✎ Ask for changes</button></span>`:''}`;
  $('#view').prepend(b)}
function relApprove(k){const m=db.modStage[k];m.stage='Approved';m.approvedBy=me.name;m.approvedOn=today();relLog(k,'Approved');notify('gtech','Module approved — '+(PAGES.find(p=>p.key===k)?.title||k),'Approved by '+me.name+' · ready to go live');save();toast('✓ Approved — G Tech has been notified');go(k)}
function relChanges(k){const t=prompt('What should change before this module goes live?');if(!t)return;relLog(k,'Changes requested',t);notify('gtech','Changes requested — '+(PAGES.find(p=>p.key===k)?.title||k),t);
  db.tickets.push({id:uid(),no:'KK-T-'+String(db.tickets.length+1).padStart(3,'0'),type:'Change',priority:'Important',title:'Preview feedback — '+(PAGES.find(p=>p.key===k)?.title||k),desc:t,page:'OS — '+(PAGES.find(p=>p.key===k)?.title||k),raisedBy:me.name,date:today(),status:'Pending',target:addDays(7),assignee:'',charge:0,disc:100,timeline:[{s:'Pending',d:today(),by:me.name}]});save();toast('Sent to G Tech as a change request')}
function relNavPills(){$$('#nav button').forEach(btn=>{const k=(btn.getAttribute('onclick')||'').match(/go\('([^']+)'\)/)?.[1];if(!k)return;const st=stageOf(k);const old=btn.querySelector('.relp');if(old)old.remove();if(st==='Live'||REL_FIXED.includes(k))return;
  const s=document.createElement('span');s.className='relp';s.textContent=st==='Tech'?'DEV':st==='Preview'?'PREVIEW':'APPROVED';s.style.cssText=`margin-left:auto;font-size:9.5px;font-weight:800;letter-spacing:.06em;padding:2px 6px;border-radius:6px;background:${st==='Tech'?'#6b4fa3':st==='Preview'?'#b7791f':'#2f5d9a'};color:#fff`;btn.appendChild(s)})}

/* ---------- Release manager (tech only) ---------- */
function relAudience(k){const m=db.modStage[k]=db.modStage[k]||{stage:stageOf(k),previewTo:[],history:[]};const roles=[...new Set(db.users.map(u=>u.role))];
  info('Who sees the preview — '+(PAGES.find(p=>p.key===k)?.title||k),`<p class="s">Pick roles (everyone with that role) and / or individual people.</p><div class="sec">Roles</div>${roles.map(r=>`<label style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="checkbox" class="ra" value="${esc(r)}" style="width:auto" ${m.previewTo.includes(r)?'checked':''}>${esc(r)}</label>`).join('')}<div class="sec" style="margin-top:12px">People</div>${db.users.map(u=>`<label style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="checkbox" class="ra" value="${u.id}" style="width:auto" ${m.previewTo.includes(u.id)?'checked':''}>${esc(u.name)} <small style="color:var(--muted)">· ${esc(u.role)}</small></label>`).join('')}`,
  {extra:[['Save',()=>{m.previewTo=$$('.ra:checked').map(x=>x.value);relLog(k,'Audience',audLabel(m));save();$('#dlg').close();rerender()},'t']]})}
function relMove(k,to){const m=db.modStage[k]=db.modStage[k]||{stage:stageOf(k),previewTo:[],history:[]};const title=PAGES.find(p=>p.key===k)?.title||k;
  if(to==='Preview'){if(!m.previewTo.length){toast('Pick who sees the preview first');return relAudience(k)}m.stage='Preview';relLog(k,'Preview');notify(audKeys(m),'New module to preview — '+title,'Please check it with test data and approve or ask for changes.');save();toast('In preview — '+audLabel(m)+' notified');return rerender()}
  if(to==='Live'){const cols=REL_DATA[k]||[];const n=sum(cols,c=>(db[c]||[]).length);
    info('Take live — '+title,`<p>After go-live, access follows <b>Team → Roles & Access</b>.</p>${n?`<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="relclr" style="width:auto"> Remove ${n} test record${n>1?'s':''} entered during preview</label>`:''}`,{extra:[['🚀 Go live',()=>{if($('#relclr')?.checked)cols.forEach(c=>db[c]=[]);m.stage='Live';m.liveOn=today();relLog(k,'Live');notify('mgmt',title+' is now live','Access follows Roles & Access.');save();$('#dlg').close();toast('🚀 '+title+' is live');rerender()},'t']]});return}
  m.stage=to;relLog(k,to);save();rerender()}
page('modules','🚦','Module Release','Tech → Preview (test data) → Approved → Live · who previews, who approves, who gets access','System');
V.modules=()=>{const st=ST.modules=ST.modules||{f:''};const L=PAGES.filter(p=>!REL_FIXED.includes(p.key)&&(!st.f||stageOf(p.key)===st.f));const cnt=s=>PAGES.filter(p=>!REL_FIXED.includes(p.key)&&stageOf(p.key)===s).length;
  return`<div class="note v">🔒 Tech team only. Every module follows: <b>🧑‍💻 Tech</b> (only us) → <b>🧪 Preview</b> (people you pick, test data, banner with Approve / Ask for changes) → <b>✅ Approved</b> (client said yes) → <b>🚀 Live</b> (access as per Roles & Access).</div>
  <div class="kpis">${REL_STAGES.map(s=>`<div class="kpi" style="cursor:pointer;${st.f===s?'border-color:var(--deep)':''}" onclick="ST.modules.f=ST.modules.f==='${s}'?'':'${s}';rerender()"><span>${s}</span><b>${cnt(s)}</b><small>${st.f===s?'filtered ✕':'tap to filter'}</small></div>`).join('')}</div>
  <div class="tbl"><table><tr><th>Module</th><th>Stage</th><th>Preview visible to</th><th>Approval</th><th>Move to</th></tr>${L.map(p=>{const s=stageOf(p.key),m=db.modStage[p.key]||{};const nx={Tech:['Preview'],Preview:['Tech','Live'],Approved:['Preview','Live'],Live:['Tech','Preview']}[s];
    return`<tr><td>${p.icon} <b>${esc(p.title)}</b><br><small>${esc(p.group)}</small></td><td><span class="pill ${REL_PILL[s]}">${s}</span></td><td><small>${esc(audLabel(m))}</small> <button class="btn sm g" onclick="relAudience('${p.key}')">👥</button></td><td><small>${m.approvedBy?'✅ '+esc(m.approvedBy)+' · '+m.approvedOn:s==='Preview'?'⏳ waiting':'—'}</small></td><td style="white-space:nowrap">${nx.map(t=>`<button class="btn sm ${t==='Live'?'t':t==='Tech'?'g':''}" onclick="relMove('${p.key}','${t}')">${t==='Live'?'🚀 ':t==='Preview'?'🧪 ':'🧑‍💻 '}${t}</button>`).join(' ')}</td></tr>`}).join('')}</table></div>`};
