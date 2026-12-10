// DROM · Retrospectiva 2026 (stories). Dados cifrados em d/<slug>.json, chave = token do link.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const slug=location.pathname.split('/').pop().replace(/\.html$/,'')||'';
const tok=decodeURIComponent(location.search.replace(/^\?/,'').split('&')[0].replace(/^[^=]*=/,''));
const API=(window.RCFG||{}).api||'';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const STAFF=ls('dromstaff')==='1'||/[?&]teste/.test(location.search);
let vid=ls('rvid');if(!vid){vid=Math.random().toString(36).slice(2,10);ls('rvid',vid)}
const MOB=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
const sent=new Set();
const tk=(e,once=true)=>{if(once&&sent.has(e))return;sent.add(e);if(STAFF||!API)return;
 try{fetch(API+'?op=ev&s='+slug+'&e='+e+'&v='+vid+'&d='+(MOB?'m':'d'),{mode:'no-cors',keepalive:true})}catch(x){}};
const fmt=n=>Number(n).toLocaleString('pt-BR');
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const IMG={'Ramonstro':'ramonstro','Carloto':'carloto','Sena':'sena','Cenoura':'cenoura','Maneira':'maneira','Amaro':'amaro','Josu':'josu','Cadu Vieira':'cadu-vieira'};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));

async function abrir(){
 const r=await fetch('d/'+slug+'.json',{cache:'no-store'});if(!r.ok)throw 0;const P=await r.json();
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(tok),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(P.salt),iterations:100000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(P.iv)},k,b64(P.ct))));
}
function erro(){document.body.innerHTML='<div class="err"><img src="i/drom.svg" alt="DROM"><p>Este link não está completo. Confira se você copiou o endereço inteiro, do jeito que recebeu no WhatsApp.</p></div>'}

// ---------- slides
function slides(D){
 const S=[],casa=D.tipo==='casa';
 const st=(n,css)=>`<img class="stk" src="i/st${n}.webp" style="${css}" alt="">`;
 S.push({bg:'var(--b)',h:`${st(3,'width:58%;right:-8%;top:15%;transform:rotate(12deg)')}
  <div class="tag a d1" style="background:var(--y);color:#000">Retrospectiva 2026</div>
  <div class="ttl ol a d2 l2">DROM +</div>
  <div class="ttl ol a d3 fit" style="color:var(--y);font-size:calc(var(--u)*19)">${D.curto}</div>
  <p class="tx a d4">Um ano inteiro de pista cheia. Bora relembrar o que a gente viveu junto em 2026?</p>
  <div class="hint">toque para começar</div>`,auto:0});
 const cresc=D.n25>0&&D.n26>D.n25,pct=cresc?Math.round((D.n26/D.n25-1)*100):0;
 S.push({bg:'var(--o)',h:`<div class="tag a d1" style="background:#000;color:#fff;border-color:#fff">Em 2026, foram</div>
  <div class="ttl ol big a d2" data-n="${D.n26}">0</div>
  <div class="ttl ol l1 a d3">shows</div>
  <div class="ttl l2 a d3 bk" style="margin-top:6px">de artistas DROM ${D.frase}</div>
  ${cresc?`<div class="chip a d4">+${pct}% em relação a 2025</div><p class="tx a d5 bk">Em 2025 foram ${fmt(D.n25)}. ${D.tot>D.n26+D.n25?`Desde ${D.desde}, já são <b>${fmt(D.tot)} shows</b> juntos.`:''}</p>`
   :D.tot>D.n26?`<div class="chip a d4">${fmt(D.tot)} shows juntos desde ${D.desde}</div>`:`<div class="chip a d4">o primeiro de muitos anos juntos</div>`}`});
 const dset=new Set(D.cal);let cal='';
 for(let m=0;m<12;m++){const n=new Date(2026,m+1,0).getDate(),ini=new Date(2026,m,1).getDay();let c='';for(let i=0;i<ini;i++)c+='<i class="x"></i>';
  for(let d=1;d<=n;d++){const iso=`2026-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;c+=dset.has(iso)?`<i class="on" style="animation-delay:${(.6+m*.12+d*.004).toFixed(2)}s"></i>`:'<i></i>'}
  cal+=`<div>${MES[m].slice(0,3).toUpperCase()}<span>${c}</span></div>`}
 S.push({bg:'var(--g)',fg:'#000',h:`<div class="tag a d1" style="background:#fff">${casa?'Na sua pista':'No seu line-up'}</div>
  <div class="ttl big a d2" data-n="${D.dias}">0</div>
  <div class="ttl l1 a d3">${D.dias==1?'dia':'dias'}</div>
  <div class="ttl l2 a d3">com shows</div>
  <p class="tx a d3">de artistas DROM ${casa?'na sua casa':'nos seus eventos'} ao longo do ano.</p>
  <div class="cal a d4">${cal}</div>`});
 const h=D.horas,eq=h>=24?`O equivalente a <b>${(h/24).toLocaleString('pt-BR',{maximumFractionDigits:1})} dias</b> de som sem parar.`:`São <b>${fmt(h*60)} minutos</b> de pista.`;
 S.push({bg:'var(--y)',fg:'#000',h:`${st(5,'width:46%;right:-6%;bottom:9%;transform:rotate(-10deg)')}
  <div class="tag a d1" style="background:var(--p)">No som</div>
  <div class="ttl big a d2" data-n="${h}">0</div>
  <div class="ttl l1 a d3">${h==1?'hora':'horas'}</div>
  <div class="ttl l2 a d3">de música</div>
  <p class="tx a d4">${eq}</p>`});
 const dt=s=>{const[y,m,d]=s.split('-');return `${+d} de ${MES[m-1]}`};
 const big=D.bigs&&D.bigs.length,mes=D.dias>=6&&D.mes[1]>=3;
 const lst=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:a[0];
 if(big||mes)S.push({bg:'var(--p)',fg:'#000',h:`<div class="tag a d1" style="background:var(--g)">Destaques do ano</div>
  ${big?`<div class="ttl l2 a d2">${D.bigs.length>1?'Os dias':'O dia'} com mais artistas DROM no line-up</div>
   ${D.bigs.map((b,i)=>`<div class="ttl ol a d${Math.min(2+i,4)}" style="color:#fff;font-size:calc(var(--u)*${D.bigs.length>1?10:14});margin-top:calc(var(--u)*3)">${dt(b[0])}</div>
   <p class="tx a d${Math.min(2+i,4)}" style="margin-top:calc(var(--u)*3)"><b>${b[1].length} artistas:</b> ${lst(b[1])}</p>`).join('')}`:''}
  ${mes?`<div class="ttl l2 a d4" style="margin-top:calc(var(--u)*${big?8:0})">O mês mais forte</div><div class="ttl ol a d4" style="color:#fff;font-size:calc(var(--u)*${big&&D.bigs.length>1?10:14});margin-top:calc(var(--u)*3)">${MES[D.mes[0]-1]}</div>
   <p class="tx a d5" style="margin-top:calc(var(--u)*3)"><b>${D.mes[1]} shows</b> em um só mês.</p>`:''}`});
 const A=D.art,f=A[0];
 S.push({bg:'#000',h:`<div class="tag a d1" style="background:var(--y);color:#000">Os mais contratados</div>
  <div class="top1 a d2"><img src="i/${IMG[f[0]]}-card.webp" alt=""><div class="as"><span class="p1">#1</span><img class="lg" src="i/${IMG[f[0]]}-logo.webp" alt="${f[0]}"><div class="bd">${f[1]} shows</div></div></div>
  <div class="rk">${A.slice(1,5).map((a,i)=>`<div class="r a d${Math.min(3+i,6)}"><span class="p">${i+2}</span><img src="i/${IMG[a[0]]}-card.webp" alt=""><span class="n">${a[0]}</span><span class="q">${a[1]}<small>${a[1]==1?'show':'shows'}</small></span></div>`).join('')}</div>
  ${A.length>5?`<p class="tx a d6 mute" style="margin-top:12px">e mais ${A.slice(5).map(a=>a[0]).join(', ').replace(/, ([^,]*)$/,' e $1')}.</p>`:''}`,cls:'pt'});
 if(D.ct&&D.ct.length){const tie=D.ct.length>1&&D.ct[0][1]==D.ct[1][1];
  S.push({bg:'var(--b)',h:`<div class="tag a d1" style="background:var(--g);color:#000">Quem mais contratou artistas DROM na casa</div>
   <div class="ttl ol l1 a d2">Ranking<br>de contratantes</div>
   ${tie?`<div class="chip a d2">empate no topo!</div>`:''}
   <div class="rk" style="margin-top:calc(var(--u)*6)">${D.ct.map((c,i)=>`<div class="r a d${Math.min(3+i,6)} ${(i==0||(tie&&c[1]==D.ct[0][1]))?'f':''}"><span class="p">${tie&&c[1]==D.ct[0][1]?1:i+1}</span><span class="n">${c[0]}</span><span class="q">${c[1]}<small>shows</small></span></div>`).join('')}</div>`})}
 S.push({bg:'var(--o)',h:`${st(2,'width:70%;left:15%;top:17%;transform:rotate(-6deg)')}
  <div class="ttl ol it a d2" style="font-size:calc(var(--u)*21);color:#fff;margin-top:calc(var(--u)*24)">Muito<br>obrigado!</div>
  <p class="tx a d3" style="font-size:calc(var(--u)*5)">Cada show, cada noite, cada pista lotada: nada disso acontece sem parceiros como vocês.</p>`});
 S.push({bg:'#000',id:'res',auto:0,h:`<div class="tag a d1" style="background:var(--y);color:#000;align-self:center">Seu resumo 2026</div>
  <div class="prev a d2"><img id="pv" alt="Resumo da retrospectiva"></div>
  <div class="btns a d3"><button class="bt" data-act="share">${ICS} Compartilhar nos stories</button></div>
  <button class="lnk" data-act="save">salvar imagem</button>`});
 S.push({bg:'var(--b)',auto:0,id:'fim',h:`${st(3,'width:44%;right:-4%;top:12%;transform:rotate(10deg)')}
  <div class="tag a d1" style="background:var(--p);color:#000">Boas festas</div>
  <div class="ttl ol it a d2" style="font-size:calc(var(--u)*17);color:var(--y)">Feliz<br>2027!</div>
  <p class="tx a d3">Obrigado por estar com a gente em 2026. A sua parceria foi essencial para o sucesso da DROM este ano, e queremos seguir juntos em 2027, com ainda mais pistas lotadas.</p>
  <p class="tx a d4" style="margin-top:10px">Um feliz ano novo para toda a equipe!<br><b>Equipe DROM</b></p>
  <div class="btns a d5"><button class="bt" data-act="share">${ICS} Compartilhar nos stories</button>
  <div class="rowb"><button class="bt w" data-act="res">Ver resumo</button><button class="bt w" data-act="again">Ver de novo</button></div></div>`});
 return S;
}
const ICS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';

// ---------- imagem 1080x1920 para os stories
const imgs={};const li=src=>imgs[src]||(imgs[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src}));
async function story(D){
 await Promise.all(['OBlk','OBlkI','IvyB','OSemi'].map(f=>document.fonts.load(`40px ${f}`)));
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
 const C={b:'#0000FF',g:'#17FF0D',p:'#F244E7',o:'#FF5B1F',y:'#FFF602',w:'#F2F2F2'};
 const T=(t,X,Y,sz,f,fill,o={})=>{x.font=`${sz}px ${f}`;x.textAlign=o.al||'left';x.textBaseline='alphabetic';
  if(o.ol){x.lineJoin='round';x.lineWidth=sz*.14;x.strokeStyle='#000';x.fillStyle='#000';x.fillText(t,X+sz*.05,Y+sz*.06);x.strokeText(t,X,Y)}
  x.fillStyle=fill;x.fillText(t,X,Y)};
 const box=(X,Y,w,h,fill,sh=10)=>{x.fillStyle='#000';x.fillRect(X+sh,Y+sh,w,h);x.fillStyle=fill;x.fillRect(X,Y,w,h);x.lineWidth=6;x.strokeStyle='#000';x.strokeRect(X,Y,w,h)};
 const mid=(t,X,Y,h,sz,f,fill,o={})=>{x.font=`${sz}px ${f}`;const m=x.measureText(t);T(t,X,Y+h/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,sz,f,fill,o)};
 const fit=(t,f,max,w)=>{let s=max;x.font=`${s}px ${f}`;while(x.measureText(t).width>w&&s>40){s-=4;x.font=`${s}px ${f}`}return s};
 x.fillStyle=C.b;x.fillRect(0,0,1080,1920);
 const s2=await li('i/st2.webp');if(s2){x.save();x.translate(60,150);x.rotate(-.03);x.drawImage(s2,0,0,520,520*221/700);x.restore()}
 x.font='40px IvyB';const tw=x.measureText('RETROSPECTIVA 2026').width+50;box(60,350,tw,72,C.y,8);mid('RETROSPECTIVA 2026',85,350,72,40,'IvyB','#000');
 T('DROM +',60,535,92,'OBlk',C.w,{ol:1});
 const nm=D.curto.toUpperCase(),ns=fit(nm,'OBlk',170,950);T(nm,60,535+ns*.92,ns,'OBlk',C.y,{ol:1});
 let y=730;
 box(60,y,960,280,C.o);x.font='220px OBlk';const nw=x.measureText(fmt(D.n26)).width;T(fmt(D.n26),95,y+200,220,'OBlk','#fff',{ol:1});
 T('SHOWS',125+nw,y+115,84,'OBlk','#000');T('DROM',125+nw,y+195,84,'OBlk','#000');
 const cresc=D.n25>0&&D.n26>D.n25;const sub=cresc?`+${Math.round((D.n26/D.n25-1)*100)}% em relação a 2025`:(D.tot>D.n26?`${fmt(D.tot)} shows juntos desde ${D.desde}`:'em 2026');
 T(sub,98,y+252,38,'OSemi','#000');y=1040;
 const tile=(X,fill,n,l)=>{box(X,y,460,215,fill);T(fmt(n),X+35,y+130,124,'OBlk','#000');T(l,X+35,y+188,fit(l,'OBlk',50,400),'OBlk','#000')};
 tile(60,C.g,D.dias,D.dias==1?'DIA COM SHOW':'DIAS COM SHOWS');tile(560,C.p,D.horas,D.horas==1?'HORA DE MÚSICA':'HORAS DE MÚSICA');
 y=1312;T('MAIS CONTRATADOS',60,y,40,'IvyB',C.w);y=1338;
 const A=D.art.slice(0,3),pw=300,ph=350,gap=30,x0=A.length===3?60:(1080-(A.length*pw+(A.length-1)*gap))/2;
 for(let i=0;i<A.length;i++){const X=x0+i*(pw+gap),im=await li(`i/${IMG[A[i][0]]}-card.webp`);
  x.fillStyle='#000';x.fillRect(X+10,y+10,pw,ph+62);if(im)x.drawImage(im,0,0,im.width,im.width*ph/pw,X,y,pw,ph);
  x.lineWidth=6;x.strokeStyle='#000';x.strokeRect(X,y,pw,ph);
  const nmA=A[i][0].toUpperCase(),s=fit(nmA,'OBlk',40,pw-24);x.fillStyle=i?'#fff':C.y;x.fillRect(X,y+ph,pw,62);x.strokeRect(X,y+ph,pw,62);mid(nmA,X+pw/2,y+ph,62,s,'OBlk','#000',{al:'center'});
  T(`${A[i][1]} ${A[i][1]==1?'SHOW':'SHOWS'}`,X+pw/2,y+ph+118,38,'OBlk',C.y,{al:'center',ol:1})}
 T('@dromentretenimento',540,1885,30,'OSemi',C.w,{al:'center'});
 return new Promise(r=>c.toBlob(r,'image/png'));
}

// ---------- app
async function main(){
 let D;try{if(!slug||!tok)throw 0;D=await abrir()}catch(e){return erro()}
 tk('open');
 const app=$('#app'),S=slides(D);
 app.innerHTML=`<div class="bars">${S.map(()=>'<i><b></b></i>').join('')}</div><div class="top"><img src="i/drom.svg" alt="DROM"><button id="snd" aria-label="pausar">II</button></div>`+
  S.map((s,i)=>`<section class="s ${s.cls||''}" style="background:${s.bg};${s.fg?'color:'+s.fg:''}" ${s.id?`id="${s.id}"`:''}>${s.h}</section>`).join('')+'<div class="tp l"></div><div class="tp r"></div><div class="toast"></div>';
 $$('.fit').forEach(el=>{let s=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&s>16){s-=2;el.style.fontSize=s+'px'}});
 const secs=$$('.s'),bars=$$('.bars b');let cur=-1,t0=0,dur=7000,paused=false,pausedAt=0,blobP=null;
 const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2600)};
 const getBlob=()=>blobP||(blobP=story(D));
 const conta=el=>{const n=+el.dataset.n,t1=performance.now();const f=t=>{const k=Math.min(1,(t-t1-350)/1400);el.textContent=fmt(Math.round(n*(1-Math.pow(1-Math.max(0,k),3))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 function go(i){i=Math.max(0,Math.min(S.length-1,i));if(i===cur)return;
  secs[cur]?.classList.remove('on');cur=i;const s=secs[i];void s.offsetWidth;s.classList.add('on');
  bars.forEach((b,j)=>b.style.width=j<i?'100%':'0');t0=performance.now();paused=false;$('#snd').textContent='II';
  $$('[data-n]',s).forEach(conta);
  if(s.id==='res'){tk('resumo');getBlob().then(b=>{const pv=$('#pv');if(!pv.src)pv.src=URL.createObjectURL(b)})}
  if(s.id==='fim')tk('end');
  if(i===0)getBlob();
 }
 const loop=t=>{if(cur>=0&&!paused&&S[cur].auto!==0){const k=(t-t0)/dur;bars[cur].style.width=Math.min(100,k*100)+'%';if(k>=1)go(cur+1)}
  else if(cur>=0&&S[cur].auto===0)bars[cur].style.width='100%';requestAnimationFrame(loop)};
 const pause=p=>{if(p===paused)return;paused=p;if(p)pausedAt=performance.now();else t0+=performance.now()-pausedAt;$('#snd').textContent=p?'▶':'II'};
 let pd=0,held=false,ht;
 $$('.tp').forEach(z=>{z.addEventListener('pointerdown',()=>{pd=performance.now();held=false;ht=setTimeout(()=>{held=true;pause(true)},260)});
  z.addEventListener('pointerup',()=>{clearTimeout(ht);if(held){pause(false);return}z.classList.contains('l')?go(cur-1):go(cur+1)});
  z.addEventListener('pointercancel',()=>{clearTimeout(ht);pause(false)});z.addEventListener('contextmenu',e=>e.preventDefault())});
 $('#snd').onclick=()=>pause(!paused);
 // voltar a partir do resumo/fim: deslize para a direita
 let sx=null;app.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});app.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(cur>=S.length-2&&dx>70)go(cur-1);if(cur>=S.length-2&&dx<-70)go(cur+1);sx=null});
 addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' ')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
 document.addEventListener('visibilitychange',()=>pause(document.hidden));
 const fname=`retrospectiva-drom-2026-${slug}.png`;
 const salvar=async(abrirIG)=>{const b=await getBlob(),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fname;document.body.appendChild(a);a.click();a.remove();tk('save');
  toast('Imagem salva!');if(abrirIG&&MOB)setTimeout(()=>{location.href='instagram://story-camera'},900)};
 app.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='res')go(S.findIndex(s=>s.id==='res'));if(a==='again')go(0);if(a==='save')salvar(false);
  if(a==='share'){const bl=await getBlob(),f=new File([bl],fname,{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});tk('share')}catch(err){if(err.name!=='AbortError')salvar(true)}}
   else{await salvar(true);if(!MOB)toast('Imagem salva! Poste nos stories pelo celular')}}});
 $('.ld')?.remove();go(0);requestAnimationFrame(loop);
}
main();
})();
