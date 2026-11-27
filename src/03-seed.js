/* ---------------- SAMPLE DATA (clear from Settings) ---------------- */
function seed(){
  const d={demo:true,settings:{org:'Kala Kendra Raipur',addr:'Nalanda Parisar, Behind International Swimming Pool, GE Road, Raipur (C.G.)',phone:'0771-4023443',email:'',gstin:'',invPrefix:'KK/INV',
    lat:21.2514,lng:81.6296,geoSet:false,radius:100,officeStart:'10:00',grace:10,dueDay:10,remRules:'-3,0,5,15',
    remTpl:'Namaste {guardian} ji 🙏\n{name} ({course}) ki fees ka balance {balance} hai. Due date: {due}.\nKripya Kala Kendra office me ya UPI se jama karein.\n— Kala Kendra Raipur, 0771-4023443',
    webhook:'',aiKey:'',aiModel:'claude-sonnet-5-5',festTarget:12,autoRem:true,lastAutoRem:''}};
  const C=(name,cat,adm,mon,ex,uni)=>({id:uid(),name,cat,admission:adm,monthly:mon,quarterly:mon*3*0.95,half:mon*6*0.9,annual:mon*12*0.85,exam:ex,uniform:uni,sibling:10});
  d.courses=[C('Singing','Music',500,1000,800,600),C('Tabla','Music',500,1000,800,600),C('Harmonium','Music',500,1000,800,600),C('Guitar','Music',500,1200,800,600),C('Keyboard','Music',500,1200,800,600),C('Drums','Music',500,1200,800,600),C('Flute','Music',500,1000,800,600),C('Classical Dance','Dance',500,1000,800,900),C('Western Dance','Dance',500,1000,0,700),C('Odissi','Dance',500,1200,800,1200),C('Drawing & Painting','Fine Arts',500,800,600,500),C('Sculpture','Fine Arts',500,900,600,500),C('Art & Craft','Fine Arts',500,800,0,500),C('Pandwani','Chhattisgarhi Folk',300,600,0,500),C('Panthi Nritya','Chhattisgarhi Folk',300,600,0,800),C('Karma Nritya','Chhattisgarhi Folk',300,600,0,800),C('Dhokra Art','Chhattisgarhi Folk',300,900,0,500),C('Godna Art','Chhattisgarhi Folk',300,700,0,500)];
  d.staff=[
    {id:uid(),code:'T01',name:'Vocal Guru (sample)',role:'Teacher',phone:'9800000001',email:'',subjects:'Singing, Harmonium',qual:'Sangeet Visharad',type:'Full-time',salary:25000,joined:'2024-03-15',status:'Active'},
    {id:uid(),code:'T02',name:'Tabla Guru (sample)',role:'Teacher',phone:'9800000002',email:'',subjects:'Tabla',qual:'M.P.A. Tabla',type:'Full-time',salary:24000,joined:'2024-03-15',status:'Active'},
    {id:uid(),code:'T03',name:'Guitar & Keys Instructor (sample)',role:'Teacher',phone:'9800000003',email:'',subjects:'Guitar, Keyboard',qual:'Trinity Grade 8',type:'Part-time',salary:15000,joined:'2024-06-01',status:'Active'},
    {id:uid(),code:'T04',name:'Kathak Guru (sample)',role:'Teacher',phone:'9800000004',email:'',subjects:'Classical Dance',qual:'Nritya Visharad',type:'Full-time',salary:24000,joined:'2024-03-15',status:'Active'},
    {id:uid(),code:'T05',name:'Fine Arts Teacher (sample)',role:'Teacher',phone:'9800000005',email:'',subjects:'Drawing & Painting, Sculpture',qual:'BFA',type:'Full-time',salary:22000,joined:'2024-04-01',status:'Active'},
    {id:uid(),code:'S01',name:'Office Coordinator (sample)',role:'Office',phone:'9800000006',email:'',subjects:'',qual:'MBA',type:'Full-time',salary:20000,joined:'2024-03-01',status:'Active'},
    {id:uid(),code:'S02',name:'Sound Engineer (sample)',role:'Studio',phone:'9800000007',email:'',subjects:'Recording',qual:'Diploma Audio Engg.',type:'Full-time',salary:22000,joined:'2024-03-01',status:'Active'}];
  const T=d.staff;
  d.batches=[
    {id:uid(),course:'Singing',teacher:T[0].id,days:'Mon/Wed/Fri',time:'5:00–6:00 PM',cap:20,room:'Music Room 1'},
    {id:uid(),course:'Tabla',teacher:T[1].id,days:'Tue/Thu/Sat',time:'4:00–5:00 PM',cap:15,room:'Music Room 2'},
    {id:uid(),course:'Guitar',teacher:T[2].id,days:'Mon/Wed/Fri',time:'6:00–7:00 PM',cap:15,room:'Music Room 2'},
    {id:uid(),course:'Keyboard',teacher:T[2].id,days:'Tue/Thu/Sat',time:'5:00–6:00 PM',cap:15,room:'Music Room 1'},
    {id:uid(),course:'Classical Dance',teacher:T[3].id,days:'Mon/Wed/Fri',time:'4:00–5:30 PM',cap:20,room:'Dance Hall'},
    {id:uid(),course:'Drawing & Painting',teacher:T[4].id,days:'Sat/Sun',time:'10:00 AM–12:00 PM',cap:25,room:'Art Studio'}];
  const names=['Aarav Sahu','Diya Verma','Ishaan Tiwari','Ananya Sinha','Kabir Patel','Meera Dewangan','Rudra Chandrakar','Saanvi Agrawal','Vihaan Yadav','Kavya Sharma','Arjun Banjare','Tanvi Gupta','Yash Nishad','Riya Thakur','Om Sahu','Pari Jain'];
  const y=new Date().getFullYear();
  d.students=names.map((n,i)=>{const b=d.batches[i%6];return{id:uid(),admNo:`KK/${y}/${String(i+1).padStart(4,'0')}`,name:n,dob:`${2008+(i%10)}-0${1+i%9}-1${i%9}`,gender:i%2?'Female':'Male',phone:'98'+String(26000000+i*7351),email:'',guardian:'Parent of '+n.split(' ')[0],gphone:'97'+String(26000000+i*913),address:'Raipur',school:'',blood:['B+','O+','A+','AB+'][i%4],emergency:'',batch:b.id,plan:i%4===3?'Quarterly':'Monthly',joined:addDays(-150+i*6),status:'Active',uniformSize:['S','M','L'][i%3],sibling:false,source:['Walk-in','Instagram','Website','Referral'][i%4]}});
  d.users=[{id:uid(),name:'Admin',role:'Admin',pin:'1234',staff:'',phone:'9800000099',email:'admin@example.com'},{id:uid(),name:'Office Desk',role:'Office',pin:'1111',staff:T[5].id},{id:uid(),name:'Accounts',role:'Accountant',pin:'2222',staff:''},{id:uid(),name:T[0].name,role:'Teacher',pin:'3333',staff:T[0].id},{id:uid(),name:'Studio',role:'Studio Manager',pin:'4444',staff:T[6].id}];
  d.leads=[
    {id:uid(),name:'Pooja Mishra',phone:'9876500011',course:'Western Dance',source:'Instagram',stage:'New',note:'Daughter, 10 yrs',date:addDays(-1)},
    {id:uid(),name:'Rahul Soni',phone:'9876500012',course:'Guitar',source:'Walk-in',stage:'Contacted',note:'Evening batch',date:addDays(-3)},
    {id:uid(),name:'Neha Jain',phone:'9876500013',course:'Singing',source:'Website',stage:'Demo',note:'Demo on Saturday',date:addDays(-4)},
    {id:uid(),name:'Amit Kurre',phone:'9876500014',course:'Tabla',source:'Facebook',stage:'New',note:'',date:today()}];
  d.bookings=[{id:uid(),client:'Raipur Unfiltered (Podcast)',phone:'',type:'Govt / Dept',date:today(),slot:'11:00–1:00',amount:0,status:'Confirmed'},{id:uid(),client:'Local artist — cover song',phone:'9876511111',type:'Song Recording',date:today(),slot:'3:00–5:00',amount:1500,status:'Confirmed'},{id:uid(),client:'Ad agency voice-over',phone:'9876522222',type:'Voice-over',date:addDays(1),slot:'11:00–1:00',amount:1000,status:'Pending'}];
  d.events=[{id:uid(),title:'Student Showcase — Music',date:addDays(12),time:'6:00 PM',venue:'Kala Kendra Stage',type:'Showcase',status:'Planning',budget:15000,owner:'',public:'Yes',note:''},{id:uid(),title:'Open Mic Evening',date:addDays(5),time:'6:30 PM',venue:'Kala Kendra Stage',type:'Fest',status:'Planning',budget:3000,owner:'',public:'Yes',note:''}];
  d.guests=[{id:uid(),name:'(Name)',designation:"Hon'ble Collector & District Magistrate, Raipur",category:'Government Protocol',rank:2,phone:'',email:'',event:d.events[0].id,status:'Not sent',note:''},{id:uid(),name:'(Name)',designation:'Commissioner, Municipal Corporation Raipur',category:'Government Protocol',rank:3,phone:'',email:'',event:d.events[0].id,status:'Not sent',note:''},{id:uid(),name:'(Name)',designation:'Member of Legislative Assembly',category:'Political',rank:1,phone:'',email:'',event:d.events[0].id,status:'Not sent',note:''},{id:uid(),name:'(Name)',designation:'Renowned Classical Vocalist',category:'VVIP',rank:4,phone:'',email:'',event:d.events[0].id,status:'Not sent',note:''},{id:uid(),name:'(Name)',designation:'Editor, local daily',category:'Media',rank:8,phone:'',email:'',event:d.events[0].id,status:'Not sent',note:''}];
  d.gifts=[{id:uid(),item:'Shawl & Shriphal',qty:20,cost:450,vendor:'Local handloom store'},{id:uid(),item:'Dhokra art memento (Bastar)',qty:10,cost:1200,vendor:'Bastar artisan cooperative'},{id:uid(),item:'Bouquet',qty:0,cost:300,vendor:'Florist (order per event)'},{id:uid(),item:'Participation certificate + medal',qty:60,cost:90,vendor:'Printer'}];
  d.inbox=[
    {id:uid(),platform:'Instagram',kind:'DM',from:'priya_raipur',text:'Hi! Kathak classes for 8 year old? Timing and fees please',time:addDays(0)+' 10:12',status:'Unread',reply:''},
    {id:uid(),platform:'Instagram',kind:'Comment',from:'music.lover.cg',text:'Wow this performance 🔥 when is the next show?',time:addDays(0)+' 09:40',status:'Unread',reply:''},
    {id:uid(),platform:'Facebook',kind:'Message',from:'Rakesh Verma',text:'Studio recording ka rate kya hai? 2 song record karne hai',time:addDays(-1)+' 18:05',status:'Unread',reply:''},
    {id:uid(),platform:'Google',kind:'Review',from:'Sunita A.',text:'⭐⭐⭐⭐⭐ Beautiful centre, my son loves the tabla class.',time:addDays(-2)+' 12:00',status:'Replied',reply:'Thank you so much! 🙏'},
    {id:uid(),platform:'YouTube',kind:'Comment',from:'@cgfolkbeats',text:'Please upload full Pandwani performance',time:addDays(-2)+' 20:30',status:'Unread',reply:''},
    {id:uid(),platform:'WhatsApp',kind:'Message',from:'9876533333',text:'Summer camp 2027 registration kab se start hoga?',time:addDays(-3)+' 11:15',status:'Unread',reply:''}];
  d.blogs=[...KK_NEWS.map(n=>({...n,id:uid()})),{id:uid(),title:'Why every child should learn one art form',cat:'Blog',author:'Kala Kendra Team',date:'2026-06-15',status:'Published',cover:'🎨',art:'Drawing & Painting',tags:'parenting, arts',body:'Learning music, dance or painting builds focus, confidence and discipline. At Kala Kendra Raipur, children from 6 years onwards train with experienced gurus in 12 art forms.\n\nRegular practice improves memory and patience, and performing on stage builds confidence that stays for life.'},
    {id:uid(),title:'Inside the Kala Kendra recording studio',cat:'Article',author:'Studio Team',date:'2026-07-20',status:'Published',cover:'🎙️',art:'Keyboard',tags:'studio, recording',body:'Our recording studio at Nalanda Parisar is open for singers, musicians, podcasters and content creators. From vocals to voice-overs, book a slot and record in a professionally treated room.'}];
  d.instruments=[
    {id:uid(),name:'Tabla set',cat:'Percussion',maker:'(brand / local maker)',model:'',serial:'TB-01..06',qty:6,cost:6500,purchase:'2024-03-01',location:'Music Room 2',condition:'Good',assigned:''},
    {id:uid(),name:'Harmonium (scale-changer)',cat:'Keys',maker:'(brand)',model:'',serial:'HM-01..04',qty:4,cost:18000,purchase:'2024-03-01',location:'Music Room 1',condition:'Good',assigned:''},
    {id:uid(),name:'Acoustic guitar',cat:'Strings',maker:'(brand)',model:'',serial:'GT-01..08',qty:8,cost:7000,purchase:'2024-03-01',location:'Music Room 2',condition:'Needs repair',assigned:''},
    {id:uid(),name:'Digital keyboard 61-key',cat:'Keys',maker:'(brand)',model:'',serial:'KB-01..06',qty:6,cost:14000,purchase:'2024-03-01',location:'Music Room 1',condition:'Good',assigned:''},
    {id:uid(),name:'Drum kit 5-piece',cat:'Percussion',maker:'(brand)',model:'',serial:'DK-01',qty:1,cost:45000,purchase:'2024-03-01',location:'Music Room 2',condition:'Under maintenance',assigned:''},
    {id:uid(),name:'Condenser microphone',cat:'Studio',maker:'(brand)',model:'',serial:'MIC-01..03',qty:3,cost:22000,purchase:'2024-03-01',location:'Studio',condition:'Good',assigned:''}];
  d.maint=[{id:uid(),instrument:d.instruments[4].id,issue:'Snare head torn, hi-hat clutch loose',tech:'(Technician name)',techPhone:'',firm:'(Music shop / repair firm)',sent:addDays(-6),expected:addDays(3),cost:2800,status:'At repair shop'},{id:uid(),instrument:d.instruments[2].id,issue:'2 guitars — truss rod & string change',tech:'(Technician name)',techPhone:'',firm:'In-house',sent:addDays(-1),expected:addDays(2),cost:600,status:'Reported'}];
  d.universities=[{id:uid(),name:'Indira Kala Sangeet Vishwavidyalaya, Khairagarh (example)',short:'IKSV',levels:'Certificate, Diploma, B.P.A., M.P.A.',months:'Apr–May',note:'Confirm actual affiliation'},{id:uid(),name:'Prayag Sangeet Samiti, Prayagraj (example)',short:'PSS',levels:'Junior Diploma, Senior Diploma, Sangeet Prabhakar, Sangeet Praveen',months:'Apr–May / Nov–Dec',note:'Confirm actual affiliation'},{id:uid(),name:'Akhil Bharatiya Gandharva Mahavidyalaya Mandal (example)',short:'ABGMV',levels:'Prarambhik, Praveshika Pratham, Praveshika Purna, Madhyama Pratham, Madhyama Purna, Visharad',months:'Apr–May / Nov–Dec',note:'Confirm actual affiliation'}];
  const U=d.universities;const S_=d.students;
  d.exams=S_.slice(0,8).map((s,i)=>({id:uid(),student:s.id,univ:U[i%3].id,subject:d.batches.find(b=>b.id===s.batch).course,level:U[i%3].levels.split(',')[0].trim(),year:String(y),session:'Apr–May',fee:800,roll:i<5?'R'+(2400+i):'',status:i<4?'Result declared':'Registered',theory:i<4?60+i*7:'',practical:i<4?70+i*5:'',maxm:200,grade:'',cert:''}));
  d.exams.forEach(e=>{if(e.theory)e.grade=gradeOf((e.theory+e.practical)/e.maxm*100)});
  const m0=ym(),m1=ym(addDays(-31));
  d.assess=[];S_.forEach((s,i)=>[m1,m0].forEach((m,j)=>d.assess.push({id:uid(),student:s.id,month:m,skill:5+((i*3+j)%5),practice:4+((i*7+j)%6),discipline:6+((i+j)%4),stage:j?(i%3===0?'Yes':'No'):'No',remark:''})));
  d.kpiDefs=[{id:uid(),name:'Student attendance',metric:'attendance',target:85,weight:25,unit:'%'},{id:uid(),name:'Student retention',metric:'retention',target:90,weight:20,unit:'%'},{id:uid(),name:'Exam pass rate',metric:'pass',target:90,weight:20,unit:'%'},{id:uid(),name:'Punctuality (on-time punch)',metric:'punctual',target:95,weight:15,unit:'%'},{id:uid(),name:'Parent feedback',metric:'feedback',target:4.5,weight:10,unit:'/5'},{id:uid(),name:'Events / showcases conducted',metric:'events',target:2,weight:10,unit:'/month'}];
  // sample charges & payments
  d.charges=[];d.payments=[];
  S_.forEach((s,i)=>{const c=d.courses.find(c=>c.name===d.batches.find(b=>b.id===s.batch).course);d.charges.push({id:uid(),student:s.id,date:s.joined,month:ym(s.joined),head:'Admission fee',amount:c.admission});
    [m1,m0].forEach(m=>d.charges.push({id:uid(),student:s.id,date:m+'-01',month:m,head:'Tuition — '+monthName(m),amount:c.monthly}));
    d.payments.push({id:uid(),student:s.id,date:s.joined,amount:c.admission+c.monthly,mode:'UPI',ref:'',receipt:'R'+(1001+i*2),note:''});
    if(i%3!==0)d.payments.push({id:uid(),student:s.id,date:addDays(-2-i%5),amount:i%5===1?c.monthly/2:c.monthly,mode:i%2?'Cash':'UPI',ref:'',receipt:'R'+(1002+i*2),note:''})});
  // sample punches
  d.punches=[];[...Array(6)].forEach((_,k)=>{const dt=addDays(-k-1);if(new Date(dt).getDay()===0)return;T.slice(0,5).forEach((t,i)=>d.punches.push({id:uid(),staff:t.id,date:dt,in:`${i===2&&k%2?'10:24':'09:5'+i}`,out:'18:0'+i,inDist:20+i*9,method:i===4?'Machine':'App'}))});
  d.uniforms=S_.slice(0,6).map(s=>({id:uid(),student:s.id,item:'T-shirt (Kala Kendra)',size:s.uniformSize,qty:2,date:s.joined,paid:'Yes'}));
  d.invoices=[{id:uid(),no:'KK/INV/'+fy()+'/0001',date:addDays(-3),to:'Local artist — cover song',toAddr:'Raipur',toGst:'',items:[{d:'Studio recording — 2 hrs',q:1,r:1500,g:18}],status:'Paid',note:''}];
  const AC=(name,seg,title,org,place,year,course)=>({id:uid(),name,seg,title,org,place,year,course,student:'',link:'',show:'Yes',note:''});
  d.achievers=[
   AC('Ritika Sahu (sample)','International','Kathak performance — Indian cultural festival','ICCR cultural delegation','Mauritius','2025','Classical Dance'),
   AC('Aman Verma (sample)','International','Tabla solo at world music festival','World Music Week','Dubai, UAE','2026','Tabla'),
   AC('Pragya Dewangan (sample)','International','Panthi troupe — folk festival','International Folk Festival','Bangkok, Thailand','2025','Panthi Nritya'),
   AC('Kunal Thakur (sample)','National','Gold — classical vocal, youth festival','National Youth Festival','New Delhi','2026','Singing'),
   AC('Sneha Chandrakar (sample)','National','Painting selected for national exhibition','Lalit Kala exhibition','Kolkata','2025','Drawing & Painting'),
   AC('Rohit Banjare (sample)','National','Raut Nacha group — Republic Day parade tableau','Republic Day celebrations','New Delhi','2026','Raut Nacha'),
   AC('Anjali Patel (sample)','National','Finalist — national singing reality show','TV singing show','Mumbai','2025','Singing'),
   AC('Vivek Soni (sample)','Bollywood / Film','Playback singer — Hindi feature film','Film music label','Mumbai','2026','Singing'),
   AC('Muskan Agrawal (sample)','Bollywood / Film','Assistant choreographer — feature film','Film production house','Mumbai','2025','Western Dance'),
   AC('Arjun Nishad (sample)','TV / OTT','Background score musician — web series','OTT production','Mumbai','2026','Keyboard'),
   AC('Neha Tiwari (sample)','Music industry','Session guitarist & recording artist','Independent label','Bengaluru','2025','Guitar'),
   AC('Saurabh Yadav (sample)','Chhollywood (CG films)','Lead actor-dancer — Chhattisgarhi film','CG film industry','Raipur','2026','Western Dance'),
   AC('Pooja Sinha (sample)','Teaching & academia','Music teacher — central school','Kendriya Vidyalaya','Bilaspur','2024','Harmonium')];
  d.exits=[];d.campaigns=[];d.giftLog=[];d.remlog=[];d.calendarAI={};
  d.attendance={};const DI={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
  for(let k=1;k<=30;k++){const dt=addDays(-k),wd=new Date(dt).getDay();d.batches.forEach(b=>{if(!b.days.split('/').some(x=>DI[x]===wd))return;const rec={};d.students.filter(x=>x.batch===b.id).forEach((x,i)=>rec[x.id]=((k*7+i*3)%10)<8.5);d.attendance[b.id+'|'+dt]=rec})}
  return d;
}
function gradeOf(p){return p>=75?'Distinction':p>=60?'First Division':p>=45?'Second Division':p>=33?'Pass':'Fail'}
