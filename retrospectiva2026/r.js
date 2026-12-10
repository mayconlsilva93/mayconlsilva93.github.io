// DROM · Retrospectiva 2026 (stories). Dados cifrados em d/<slug>.json, chave = token do link.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const slug=location.pathname.split('/').pop().replace(/\.html$/,'')||'';
const QS=location.search.replace(/^\?/,'').split('&');
const tok=decodeURIComponent((QS[0]||'').replace(/^[^=]*=/,''));
const CT=(QS.find(x=>/^c=\d+$/.test(x))||'').slice(2); // qual contato recebeu o link
const API=(window.RCFG||{}).api||'';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const STAFF=ls('dromstaff')==='1'||/[?&]teste/.test(location.search);
let vid=ls('rvid');if(!vid){vid=Math.random().toString(36).slice(2,10);ls('rvid',vid)}
const UA=navigator.userAgent,MOB=/Mobi|Android|iPhone|iPad/i.test(UA);
const DEV=/iPhone/.test(UA)?'iPhone':/iPad/.test(UA)?'iPad':/Android/.test(UA)?'Android':/Windows/.test(UA)?'Windows':/Mac/.test(UA)?'Mac':'outro';
const sent=new Set();
const tk=e=>{if(sent.has(e))return;sent.add(e);if(STAFF||!API)return;
 try{fetch(`${API}?op=ev&s=${slug}&e=${e}&v=${vid}&d=${MOB?'m':'d'}&o=${encodeURIComponent((CT?'c'+CT:'')+'|'+DEV)}`,{mode:'no-cors',keepalive:true})}catch(x){}};
const fmt=n=>Number(n).toLocaleString('pt-BR');
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const IMG={'Ramonstro':'ramonstro','Carloto':'carloto','Sena':'sena','Cenoura':'cenoura','Maneira':'maneira','Amaro':'amaro','Josu':'josu','Cadu Vieira':'cadu-vieira'};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const FEM=new Set(['Maneira']),ord_=(n,a)=>n+(FEM.has(a)?'ª':'º');
const lst=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:a[0];
// posições com empate: [[nome,n,pos],...]
const pos=A=>{let p=0,last=null;return A.map((a,i)=>{if(a[1]!==last){p=i+1;last=a[1]}return[a[0],a[1],p]})};

async function abrir(){
 const r=await fetch('d/'+slug+'.json',{cache:'no-store'});if(!r.ok)throw 0;const P=await r.json();
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(tok),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(P.salt),iterations:100000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(P.iv)},k,b64(P.ct))));
}
function erro(){document.body.innerHTML='<div class="err"><img src="i/drom.svg" alt="DROM"><p>Este link não está completo. Confira se você copiou o endereço inteiro, do jeito que recebeu no WhatsApp.</p></div>'}
const ICS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';

// ---------- slides
function slides(D){
 const S=[],casa=D.tipo==='casa';
 const st=(n,css)=>`<img class="stk" src="i/st${n}.webp" style="${css}" alt="">`;
 S.push({bg:'var(--b)',nx:'Começar',h:`${st(3,'width:46%;right:calc(var(--u)*7);top:calc(var(--u)*24);transform:rotate(10deg)')}
  <div class="tag a d1" style="background:var(--y);color:#000">Retrospectiva 2026</div>
  <div class="ttl ol a d2 l2">DROM +</div>
  <div class="ttl ol a d3 fit" style="color:var(--y);font-size:calc(var(--u)*19)">${D.curto}</div>
  <p class="tx a d4">Um ano inteiro de pista cheia. Bora relembrar o que a gente viveu junto em 2026?</p>`});
 const cresc=D.n25>0&&D.n26>D.n25,pct=cresc?Math.round((D.n26/D.n25-1)*100):0;
 S.push({bg:'var(--o)',h:`<div class="tag a d1" style="background:#000;color:#fff;border-color:#fff">Em 2026, foram</div>
  <div class="ttl ol big a d2 fit" data-n="${D.n26}">0</div>
  <div class="ttl ol l1 a d3">shows</div>
  <div class="ttl l2 a d3 bk" style="margin-top:calc(var(--u)*2)">de artistas DROM ${D.frase}</div>
  ${cresc?`<div class="chip a d4">+${pct}% em relação a 2025</div><p class="tx a d5 bk">Em 2025 foram ${fmt(D.n25)}. ${D.tot>D.n26+D.n25?`Desde ${D.desde}, já são <b>${fmt(D.tot)} shows</b> juntos.`:''}</p>`
   :D.tot>D.n26?`<div class="chip a d4">${fmt(D.tot)} shows juntos desde ${D.desde}</div>`:`<div class="chip a d4">o primeiro de muitos anos juntos</div>`}`});
 const dset=new Set(D.cal);let cal='';
 for(let m=0;m<12;m++){const n=new Date(2026,m+1,0).getDate(),ini=new Date(2026,m,1).getDay();let c='';for(let i=0;i<ini;i++)c+='<i class="x"></i>';
  for(let d=1;d<=n;d++){const iso=`2026-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;c+=dset.has(iso)?`<i class="on" style="animation-delay:${(.6+m*.12+d*.004).toFixed(2)}s"></i>`:'<i></i>'}
  cal+=`<div>${MES[m].slice(0,3).toUpperCase()}<span>${c}</span></div>`}
 S.push({bg:'var(--g)',fg:'#000',h:`<div class="tag a d1" style="background:#fff">${casa?'Na sua pista':'No seu line-up'}</div>
  <div class="ttl big a d2 fit" data-n="${D.dias}">0</div>
  <div class="ttl l1 a d3">${D.dias==1?'dia':'dias'}</div>
  <div class="ttl l2 a d3">com shows</div>
  <p class="tx a d3">de artistas DROM ${casa?'na sua casa':'nos seus eventos'} ao longo do ano.</p>
  <div class="cal a d4">${cal}</div>`});
 const h=D.horas,eq=h>=24?`O equivalente a <b>${(h/24).toLocaleString('pt-BR',{maximumFractionDigits:1})} dias</b> de som sem parar.`:`São <b>${fmt(h*60)} minutos</b> de pista.`;
 S.push({bg:'var(--y)',fg:'#000',h:`${st(5,'width:40%;right:calc(var(--u)*7);bottom:calc(var(--u)*26);transform:rotate(-8deg)')}
  <div class="tag a d1" style="background:var(--p)">No som</div>
  <div class="ttl big a d2 fit" data-n="${h}">0</div>
  <div class="ttl l1 a d3">${h==1?'hora':'horas'}</div>
  <div class="ttl l2 a d3">de música</div>
  <p class="tx a d4">${eq}</p>`});
 const dt=s=>{const[y,m,d]=s.split('-');return `${+d} de ${MES[m-1]}`};
 const big=D.bigs&&D.bigs.length,mes=D.dias>=6&&D.mes[1]>=3,nb=big?D.bigs.length:0,fz=nb>1?10:13;
 if(big||mes)S.push({bg:'var(--p)',fg:'#000',h:`<div class="tag a d1" style="background:var(--g)">Destaques do ano</div>
  ${big?`<div class="ttl l2 a d2">${nb>1?'Os dias':'O dia'} com mais artistas DROM no line-up</div>
   ${D.bigs.map((b,i)=>`<div class="ttl ol a d${Math.min(2+i,4)} fit" style="color:#fff;font-size:calc(var(--u)*${fz});margin-top:calc(var(--u)*3)">${dt(b[0])}</div>
   <p class="tx a d${Math.min(2+i,4)}" style="margin-top:calc(var(--u)*2.5)"><b>${b[1].length} artistas:</b> ${lst(b[1])}</p>`).join('')}`:''}
  ${mes?`<div class="ttl l2 a d4" style="margin-top:calc(var(--u)*${big?8:0})">O mês mais forte</div><div class="ttl ol a d4 fit" style="color:#fff;font-size:calc(var(--u)*${fz});margin-top:calc(var(--u)*3)">${MES[D.mes[0]-1]}</div>
   <p class="tx a d5" style="margin-top:calc(var(--u)*2.5)"><b>${D.mes[1]} shows</b> em um só mês.</p>`:''}`});
 // artistas (empates na mesma posição)
 const A=pos(D.art),F=A.filter(a=>a[2]===1),R=A.filter(a=>a[2]>1),RS=R.slice(0,F.length>1?3:4),RX=R.slice(RS.length);
 while(RX.length&&RS.length&&RX[0][2]===RS[RS.length-1][2])RS.push(RX.shift()); // não corta empate
 const card=a=>`<div class="tc"><img class="ph" src="i/${IMG[a[0]]}-card.webp" alt=""><img class="lg" src="i/${IMG[a[0]]}-logo.webp" alt="${a[0]}"><div class="bd">${a[1]} ${a[1]==1?'show':'shows'}</div></div>`;
 S.push({bg:'#000',h:`<div class="tag a d1" style="background:var(--y);color:#000">${F.length>1?(F.every(a=>FEM.has(a[0]))?'Empatadas no topo':'Empate no topo'):(FEM.has(F[0][0])?'A mais contratada':'O mais contratado')}</div>
  <div class="top1 n${Math.min(F.length,3)} a d2">${F.slice(0,3).map(card).join('')}</div>
  ${RS.length?`<div class="rk">${RS.map((a,i)=>`<div class="r a d${Math.min(3+i,6)}"><span class="p">${ord_(a[2],a[0])}</span><img src="i/${IMG[a[0]]}-card.webp" alt=""><span class="n">${a[0]}</span><span class="q">${a[1]}<small>${a[1]==1?'show':'shows'}</small></span></div>`).join('')}</div>`:''}
  ${RX.length?`<p class="tx a d6 mute" style="margin-top:calc(var(--u)*3)">e mais ${lst(RX.map(a=>a[0]))}.</p>`:''}`});
 if(D.ct&&D.ct.length){const C=pos(D.ct),tie=C.length>1&&C[1][2]===1;
  S.push({bg:'var(--b)',h:`<div class="tag a d1" style="background:var(--g);color:#000">Ranking de contratantes</div>
   <div class="ttl ol l1 a d2">Quem mais<br>contratou</div><div class="ttl l2 a d2" style="margin-top:calc(var(--u)*2)">artistas DROM na casa</div>
   ${tie?`<div class="chip a d2">empate no topo!</div>`:''}
   <div class="rk" style="margin-top:calc(var(--u)*6)">${C.slice(0,6).map((c,i)=>`<div class="r a d${Math.min(3+i,6)} ${c[2]===1?'f':''}"><span class="p">${c[2]}º</span><span class="n">${c[0]}</span><span class="q">${c[1]}<small>shows</small></span></div>`).join('')}</div>`})}
 S.push({bg:'var(--o)',h:`${st(2,'width:62%;left:calc(var(--u)*7);top:calc(var(--u)*24);transform:rotate(-5deg)')}
  <div class="ttl ol it a d2 fit" style="font-size:calc(var(--u)*19);color:#fff;margin-top:calc(var(--u)*22)">Muito<br>obrigado!</div>
  <p class="tx a d3" style="font-size:calc(var(--u)*5)">Cada show, cada noite, cada pista lotada: nada disso acontece sem parceiros como vocês.</p>`});
 S.push({bg:'var(--b)',id:'fim',nx:'Ver meu resumo',hot:1,h:`${st(3,'width:36%;right:calc(var(--u)*7);top:calc(var(--u)*17);transform:rotate(10deg)')}
  <div class="tag a d1" style="background:var(--p);color:#000">Boas festas</div>
  <div class="ttl ol it a d2 fit" style="font-size:calc(var(--u)*16);color:var(--y)">Feliz<br>2027!</div>
  <p class="tx a d3">Obrigado por estar com a gente em 2026. A sua parceria foi essencial para o sucesso da DROM este ano, e queremos seguir juntos em 2027, com ainda mais pistas lotadas.</p>
  <p class="tx a d4" style="margin-top:calc(var(--u)*3)">Um feliz ano novo para toda a equipe!<br><b>Equipe DROM</b></p>
`});
 S.push({bg:'#000',id:'res',h:`<div class="tag a d1" style="background:var(--y);color:#000;align-self:center">Seu resumo 2026</div>
  <div class="prev a d2"><img id="pv" alt="Resumo da retrospectiva"></div>
  <div class="btns a d3"><button class="bt" data-act="share">${ICS} Compartilhar nos stories</button><div class="rowb"><button class="bt w" data-act="save">Salvar imagem</button><button class="bt w" data-act="again">Ver de novo</button></div></div>`});
 return S;
}

// ---------- imagem 1080x1920 para os stories
const imgs={};const li=src=>imgs[src]||(imgs[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src}));
async function story(D){
 await Promise.all(['OBlk','OBlkI','IvyB','OSemi'].map(f=>document.fonts.load(`40px ${f}`)));
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
 const C={b:'#0000FF',g:'#17FF0D',p:'#F244E7',o:'#FF5B1F',y:'#FFF602',w:'#F2F2F2'},M=72,W=1080-2*M;
 const T=(t,X,Y,sz,f,fill,o={})=>{x.font=`${sz}px ${f}`;x.textAlign=o.al||'left';x.textBaseline='alphabetic';
  if(o.ol){x.lineJoin='round';x.lineWidth=sz*.14;x.strokeStyle='#000';x.fillStyle='#000';x.fillText(t,X+sz*.05,Y+sz*.06);x.strokeText(t,X,Y)}
  x.fillStyle=fill;x.fillText(t,X,Y)};
 const box=(X,Y,w,h,fill,sh=10)=>{x.fillStyle='#000';x.fillRect(X+sh,Y+sh,w,h);x.fillStyle=fill;x.fillRect(X,Y,w,h);x.lineWidth=6;x.strokeStyle='#000';x.strokeRect(X,Y,w,h)};
 const mid=(t,X,Y,h,sz,f,fill,o={})=>{x.font=`${sz}px ${f}`;const m=x.measureText(t);T(t,X,Y+h/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,sz,f,fill,o)};
 const fit=(t,f,max,w)=>{let s=max;x.font=`${s}px ${f}`;while(x.measureText(t).width>w&&s>20){s-=2;x.font=`${s}px ${f}`}return s};
 x.fillStyle=C.b;x.fillRect(0,0,1080,1920);
 const s2=await li('i/st2.webp');if(s2){x.save();x.translate(M,150);x.rotate(-.03);x.drawImage(s2,0,0,500,500*221/700);x.restore()}
 x.font='40px IvyB';const tw=x.measureText('RETROSPECTIVA 2026').width+50;box(M,350,tw,72,C.y,8);mid('RETROSPECTIVA 2026',M+25,350,72,40,'IvyB','#000');
 T('DROM +',M,535,92,'OBlk',C.w,{ol:1});
 const nm=D.curto.toUpperCase(),ns=fit(nm,'OBlk',170,W-20);T(nm,M,535+ns*.92,ns,'OBlk',C.y,{ol:1});
 let y=730;
 box(M,y,W,280,C.o);const nn=fmt(D.n26);x.font='220px OBlk';const nw=x.measureText(nn).width;T(nn,M+36,y+200,220,'OBlk','#fff',{ol:1});
 T('SHOWS',M+66+nw,y+115,84,'OBlk','#000');T('DROM',M+66+nw,y+195,84,'OBlk','#000');
 const cresc=D.n25>0&&D.n26>D.n25;const sub=cresc?`+${Math.round((D.n26/D.n25-1)*100)}% em relação a 2025`:(D.tot>D.n26?`${fmt(D.tot)} shows juntos desde ${D.desde}`:'em 2026');
 T(sub,M+38,y+252,38,'OSemi','#000');y=1040;
 const tw2=(W-36)/2,tile=(X,fill,n,l)=>{box(X,y,tw2,215,fill);T(fmt(n),X+34,y+130,124,'OBlk','#000');T(l,X+34,y+188,fit(l,'OBlk',50,tw2-60),'OBlk','#000')};
 tile(M,C.g,D.dias,D.dias==1?'DIA COM SHOW':'DIAS COM SHOWS');tile(M+tw2+36,C.p,D.horas,D.horas==1?'HORA DE MÚSICA':'HORAS DE MÚSICA');
 y=1312;T('MAIS CONTRATADOS',M,y,40,'IvyB',C.w);y=1340;
 let A=pos(D.art).filter(a=>a[2]<=3);if(A.length>5)A=A.slice(0,5);
 const gap=24,pw=Math.min(300,(W-(A.length-1)*gap)/A.length),ph=Math.min(350,pw*7/6),x0=M+(W-(A.length*pw+(A.length-1)*gap))/2,bh=Math.round(pw*.2);
 for(let i=0;i<A.length;i++){const X=x0+i*(pw+gap),im=await li(`i/${IMG[A[i][0]]}-card.webp`);
  x.fillStyle='#000';x.fillRect(X+10,y+10,pw,ph+bh);if(im)x.drawImage(im,0,0,im.width,im.width*ph/pw,X,y,pw,ph);
  x.lineWidth=6;x.strokeStyle='#000';x.strokeRect(X,y,pw,ph);
  const nmA=A[i][0].toUpperCase(),s=fit(nmA,'OBlk',Math.round(pw*.135),pw-24);x.fillStyle=A[i][2]===1?C.y:'#fff';x.fillRect(X,y+ph,pw,bh);x.strokeRect(X,y+ph,pw,bh);mid(nmA,X+pw/2,y+ph,bh,s,'OBlk','#000',{al:'center'});
  T(`${A[i][1]} ${A[i][1]==1?'SHOW':'SHOWS'}`,X+pw/2,y+ph+bh+52,Math.round(pw*.125),'OBlk',C.y,{al:'center',ol:1})}
 T('@dromentretenimento',540,1880,30,'OSemi',C.w,{al:'center'});
 return new Promise(r=>c.toBlob(r,'image/png'));
}

// ---------- app
async function main(){
 let D;try{if(!slug||!tok)throw 0;D=await abrir()}catch(e){return erro()}
 tk('open');
 const app=$('#app'),S=slides(D);
 app.innerHTML=`<div class="bars">${S.map(()=>'<i><b></b></i>').join('')}</div><div class="top"><img src="i/drom.svg" alt="DROM"></div>`+
  S.map(s=>`<section class="s" style="background:${s.bg};${s.fg?'color:'+s.fg:''}" ${s.id?`id="${s.id}"`:''}>${s.h}</section>`).join('')+
  `<nav class="nav"><button class="bk2" data-act="prev" aria-label="voltar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M15 5l-7 7 7 7"/></svg></button><button class="nx" data-act="next"><span>Avançar</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 5l7 7-7 7"/></svg></button></nav><div class="toast"></div>`;
 const fitAll=()=>$$('.fit').forEach(el=>{if(el.dataset.fs===undefined)el.dataset.fs=el.style.fontSize;el.style.fontSize=el.dataset.fs;let s=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>el.clientWidth+1&&s>14){s-=2;el.style.fontSize=s+'px'}});
 const secs=$$('.s'),bars=$$('.bars b');let cur=-1,blobP=null;
 const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2600)};
 const getBlob=()=>blobP||(blobP=story(D));
 const conta=el=>{const n=+el.dataset.n,t1=performance.now();const f=t=>{const k=Math.min(1,(t-t1-350)/1400);el.textContent=fmt(Math.round(n*(1-Math.pow(1-Math.max(0,k),3))));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 function go(i){i=Math.max(0,Math.min(S.length-1,i));if(i===cur)return;
  secs[cur]?.classList.remove('on');cur=i;const s=secs[i];void s.offsetWidth;s.classList.add('on');s.scrollTop=0;
  bars.forEach((b,j)=>b.style.width=j<=i?'100%':'0');
  $$('[data-n]',s).forEach(conta);
  $('.nx').style.visibility=i===S.length-1?'hidden':'';$('.nx span').textContent=S[i].nx||'Avançar';$('.nx').classList.toggle('hot',!!S[i].hot);$('.bk2').style.visibility=i?'':'hidden';
  if(s.id==='res'){tk('resumo');getBlob().then(b=>{const pv=$('#pv');if(!pv.src)pv.src=URL.createObjectURL(b)})}
  if(s.id==='fim')tk('end');
  if(i===0)getBlob();
 }
 let sx=null,sy=null;app.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 app.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)go(cur+(dx<0?1:-1));sx=null});
 addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
 const fname=`retrospectiva-drom-2026-${slug}.png`;
 const salvar=async(abrirIG)=>{const b=await getBlob(),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fname;document.body.appendChild(a);a.click();a.remove();tk('save');
  toast('Imagem salva!');if(abrirIG&&MOB)setTimeout(()=>{location.href='instagram://story-camera'},900)};
 app.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='next')go(cur+1);if(a==='prev')go(cur-1);
  if(a==='res')go(S.findIndex(s=>s.id==='res'));if(a==='again')go(0);if(a==='save')salvar(false);
  if(a==='share'){const bl=await getBlob(),f=new File([bl],fname,{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});tk('share')}catch(err){if(err.name!=='AbortError')salvar(true)}}
   else{await salvar(true);if(!MOB)toast('Imagem salva! Poste nos stories pelo celular')}}});
 $('.ld')?.remove();go(0);
 await document.fonts.ready;fitAll();addEventListener('resize',fitAll);
}
main();
})();
