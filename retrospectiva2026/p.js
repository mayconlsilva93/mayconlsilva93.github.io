// Painel da Retrospectiva 2026: links, status (enviada/aberta/resumo/fim/compartilhada/salva) e texto para WhatsApp
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const API=(window.RCFG||{}).api||'';const BASE='https://dromentretenimento.com/retrospectiva2026/';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)};
const dh=t=>{const d=new Date(t);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})};
ls('dromstaff','1'); // aberturas deste aparelho não contam
let KEY=location.hash.slice(1)||ls('rpkey')||'',P=[],EV=[];
async function dec(key){const r=await fetch('d/painel.json',{cache:'no-store'});const J=await r.json();
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(key),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(J.salt),iterations:100000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(J.iv)},k,b64(J.ct))))}
function login(msg){$('#root').innerHTML=`<form id="login"><h1><small>DROM</small>Painel retrospectiva</h1>${msg?`<p class="warn">${msg}</p>`:''}<input id="kk" type="password" placeholder="chave do painel" autocomplete="current-password"><button class="b y">Entrar</button></form>`;
 $('#login').onsubmit=e=>{e.preventDefault();KEY=$('#kk').value.trim();start()}}
async function start(){if(!KEY)return login();try{P=await dec(KEY)}catch(e){return login('Chave incorreta.')}ls('rpkey',KEY);if(location.hash)history.replaceState(null,'',location.pathname);render();carregar();setInterval(carregar,60000)}
async function carregar(){if(!API)return render();try{const r=await fetch(API+'?op=list&k='+encodeURIComponent(KEY));const J=await r.json();if(J.ev){EV=J.ev;render()}}catch(e){}}
const local=()=>{try{return JSON.parse(ls('rpsent')||'{}')}catch(e){return{}}};
const corte=s=>Math.max(0,...EV.filter(x=>x[2]==='reset'&&(x[1]===s||x[1]==='todos')).map(x=>x[0]));
const evs=s=>{const c=corte(s);return EV.filter(x=>x[1]===s&&x[0]>c)};
function quem(p){const e=evs(p.s).filter(x=>x[3]&&x[3]!=='painel'),V={};
 for(const x of e){const v=V[x[3]]||(V[x[3]]={op:0,last:0,f:new Set(),c:'',dev:''});const[o1,o2]=String(x[5]||'').split('|');if(o1)v.c=o1;if(o2)v.dev=o2;if(!v.dev)v.dev=x[4]==='m'?'celular':'computador';
  if(x[2]==='open'){v.op++;v.last=Math.max(v.last,x[0])}else v.f.add(x[2])}
 let n=0;return Object.values(V).sort((a,b)=>b.last-a.last).map(v=>{const ci=+String(v.c).slice(1);const nome=v.c&&p.con[ci]?p.con[ci].nome.split(/ - | \(/)[0]:'Pessoa '+(++n);return{...v,nome}})}
function stat(s){const e=evs(s),f=t=>e.filter(x=>x[2]===t);
 const sentL=local()[s];let sent=null;for(const x of EV.filter(x=>x[1]===s)){if(x[2]==='sent')sent=x[0];if(x[2]==='unsent')sent=null}if(!API&&sentL)sent=sentL;
 const op=f('open');return{sent,op:op.length,uv:new Set(op.map(x=>x[3])).size,last:op.length?Math.max(...op.map(x=>x[0])):0,res:f('resumo').length,end:f('end').length,sh:f('share').length,sv:f('save').length}}
const link=(p,ci)=>BASE+p.s+'?='+p.tok+(ci===undefined?'':'&c='+ci);
const over=(s,i)=>{try{return JSON.parse(ls('rpc_'+s+'_'+i)||'null')}catch(e){return null}};
function render(){const S=P.map(p=>({p,t:stat(p.s)}));
 const n=k=>S.filter(x=>x.t[k]).length;
 $('#root').innerHTML=`<div class="top"><h1><small>DROM · retrospectiva 2026</small>Painel de envios</h1><div class="row" style="margin:0"><button class="b" id="rf">Atualizar</button><button class="b" id="zr">Zerar contagem</button><button class="b" id="sair">Sair</button></div></div>
 ${API?'':'<p class="warn">O registro de aberturas ainda não está ligado (falta implantar o Apps Script). Os links já funcionam; por enquanto "enviada" fica salvo só neste aparelho.</p>'}
 <details class="help"><summary>Como zerar a contagem</summary><p>Use <b>Zerar contagem</b> (todas as links) ou <b>zerar</b> dentro de cada link, por exemplo depois dos seus testes e antes de enviar. Os registros antigos continuam guardados na planilha "DROM - Retrospectiva 2026 (registros)" do contato@, mas o painel passa a contar só o que vier depois. Para apagar de vez, abra essa planilha, aba Eventos, e apague as linhas abaixo do cabeçalho. Seus aparelhos (os que abriram este painel) nunca entram na contagem.</p></details>
 <div class="kp"><div><b>${P.length}</b><span>links</span></div><div><b>${n('sent')}</b><span>enviadas</span></div><div><b>${n('op')}</b><span>abertas</span></div><div><b>${n('end')}</b><span>viram até o fim</span></div><div><b>${n('sh')}</b><span>compartilharam</span></div><div><b>${n('sv')}</b><span>salvaram imagem</span></div></div>
 <div class="grid">${S.map(({p,t})=>`<div class="c ${t.sent?'sent':''}" data-s="${p.s}">
  <h3>${esc(p.curto)}<em>${p.n26} shows · ${p.dias} dias · ${p.horas} h<br>top: ${esc(p.top[0])} (${p.top[1]})</em></h3>
  <div class="st"><span class="s1 ${t.sent?'on':''}">${t.sent?'enviada '+dh(t.sent).slice(0,5):'não enviada'}</span><span class="s2 ${t.op?'on':''}">${t.op?`aberta ${t.op}x${t.uv>1?` (${t.uv} pessoas)`:''}`:'não aberta'}</span><span class="s6 ${t.res?'on':''}">viu resumo</span><span class="s3 ${t.end?'on':''}">viu até o fim</span><span class="s4 ${t.sh?'on':''}">compartilhou${t.sh>1?' '+t.sh+'x':''}</span><span class="s5 ${t.sv?'on':''}">salvou imagem${t.sv>1?' '+t.sv+'x':''}</span></div>
  ${(()=>{const Q=quem(p);return Q.length?`<details class="qm"><summary>Quem abriu (${Q.length})</summary>${Q.map(v=>`<div class="qr"><b>${esc(v.nome)}</b><span>${esc(v.dev)} · abriu ${v.op}x${v.last?' · '+dh(v.last):''}</span><span class="fl">${v.f.has('resumo')?'<i class="s6">resumo</i>':''}${v.f.has('end')?'<i class="s3">até o fim</i>':''}${v.f.has('share')?'<i class="s4">compartilhou</i>':''}${v.f.has('save')?'<i class="s5">salvou</i>':''}</span></div>`).join('')}</details>`:''})()}
  <div class="lk"><input readonly value="${esc(link(p))}"><button class="b" data-a="cp">Copiar</button><a class="b" href="${esc(link(p))}" target="_blank" rel="noopener">Abrir</a></div>
  <div class="ct">${p.con.map((c,i)=>{const o=over(p.s,i)||{};return `<div class="r" data-i="${i}"><input class="n" value="${esc(o.nome??c.nome.split(/ - | \(/)[0])}" title="${esc(c.nome)} (${c.n} shows em 2026)"><input class="t" value="${esc(o.tel??c.tel)}" placeholder="telefone"><button class="b g" data-a="wa">WhatsApp</button></div>`}).join('')}
   <div class="row" style="margin:0"><button class="b" data-a="add">+ contato</button><button class="b" data-a="tx">Só o texto</button><button class="b" data-a="zr">zerar</button><button class="b" data-a="sent">${t.sent?'Desmarcar enviada':'Marcar enviada'}</button></div></div></div>`).join('')}</div>
 <div class="log"><h2>Últimos registros</h2><table>${EV.slice(-40).reverse().map(x=>`<tr><td>${dh(x[0])}</td><td>${esc((P.find(p=>p.s===x[1])||{}).curto||x[1])}</td><td>${({open:'abriu',resumo:'viu o resumo',end:'viu até o fim',share:'compartilhou',save:'salvou a imagem',sent:'enviada',unsent:'desmarcada'})[x[2]]||x[2]}</td><td>${x[4]==='m'?'celular':x[4]==='d'?'computador':''}</td></tr>`).join('')||'<tr><td>Nenhum registro ainda.</td></tr>'}</table></div>`;
 $('#rf').onclick=()=>{carregar();toast('Atualizado')};$('#zr').onclick=()=>zerar('todos');$('#sair').onclick=()=>{localStorage.removeItem('rpkey');location.reload()};
}
// textos
const T={
 completo:(c,p,l,a)=>`Oi, ${c}! Tudo bem?\n\n2026 foi um ano gigante pra DROM, e você fez parte disso de um jeito muito especial. Preparamos uma retrospectiva DROM + ${p.curto} com tudo o que a gente viveu junto este ano 🎉\n\n👉 ${l}\n\n(abre melhor no celular, é rapidinho)\n\nSe curtir, compartilha nos stories e marca a @dromentretenimento 🧡\n\nMuito obrigado pela parceria e boas festas!\n${a}`,
 curto:(c,p,l,a)=>`Oi, ${c}! Preparamos a retrospectiva 2026 DROM + ${p.curto}, com tudo o que vivemos juntos este ano 🎉\n\n${l}\n\nObrigado pela parceria e boas festas! 🧡\n${a}`,
 solto:(c,p,l,a)=>`${c}!! 🔥 Foram ${p.n26} shows DROM com vocês em 2026, então fizemos uma retrospectiva especial pra relembrar:\n\n${l}\n\nCompartilha nos stories e marca a @dromentretenimento! Valeu demais pela parceria, boas festas e que venha 2027 🧡\n${a}`};
let cur=null,var_='completo';
function dlg(p,ci){const c=$$(`[data-s="${p.s}"] .ct .r`)[ci];cur={p,ci,nome:c?$('.n',c).value.trim().split(/\s+/)[0]:'',tel:c?$('.t',c).value:''};
 let d=$('dialog');if(!d){d=document.createElement('dialog');document.body.appendChild(d)}
 d.innerHTML=`<h4>Texto · ${esc(p.curto)}</h4><div class="tabs">${Object.keys(T).map(k=>`<button class="b ${k===var_?'on':''}" data-v="${k}">${({completo:'Completo',curto:'Curto',solto:'Descontraído'})[k]}</button>`).join('')}</div>
  <textarea id="txt"></textarea><div class="row"><label>Nome</label><input id="nm" value="${esc(cur.nome)}" size="14"><label>Assinatura</label><input id="as" value="${esc(ls('rpass')||'Equipe DROM')}" size="16"></div>
  <div class="row"><button class="b y" id="cpt">Copiar texto</button>${cur.tel?`<button class="b g" id="wat">Abrir WhatsApp (${esc(cur.tel)})</button>`:'<button class="b g" id="wat">Abrir WhatsApp</button>'}<button class="b" id="fx">Fechar</button></div>`;
 const fill=()=>{$('#txt').value=T[var_](($('#nm').value||'').trim()||'pessoal',p,link(p,ci),$('#as').value.trim())};fill();
 $$('[data-v]',d).forEach(b=>b.onclick=()=>{var_=b.dataset.v;$$('[data-v]',d).forEach(x=>x.classList.toggle('on',x===b));fill()});
 $('#nm').oninput=fill;$('#as').oninput=()=>{ls('rpass',$('#as').value);fill()};
 $('#cpt').onclick=()=>{navigator.clipboard.writeText($('#txt').value);toast('Texto copiado')};
 $('#wat').onclick=()=>{const tel=(cur.tel||'').replace(/\D/g,''),n=tel?(tel.length<=11?'55'+tel:tel):'';open(`https://wa.me/${n}?text=${encodeURIComponent($('#txt').value)}`,'_blank');marca(p.s,true)};
 $('#fx').onclick=()=>d.close();d.showModal()}
async function zerar(s){const nm=s==='todos'?'todas as links':(P.find(p=>p.s===s)||{}).curto;if(!confirm(`Zerar a contagem de ${nm}? Aberturas e compartilhamentos voltam para zero no painel (o "enviada" é mantido).`))return;
 if(!API)return toast('Contagem ainda não ligada');
 try{const r=await fetch(`${API}?op=ev&s=${s}&e=reset&k=${encodeURIComponent(KEY)}&v=painel&d=-`);const J=await r.json();if(J.erro){alert('Para o botão funcionar, atualize o Apps Script para a versão nova (instruções na conversa). Enquanto isso, dá para zerar apagando as linhas da aba Eventos na planilha de registros.');return}}catch(e){return toast('Falha ao zerar')}
 EV.push([Date.now(),s,'reset','painel','-','']);render();toast('Contagem zerada')}
async function marca(s,on){const L=local();if(on)L[s]=Date.now();else delete L[s];ls('rpsent',JSON.stringify(L));
 if(API){try{await fetch(`${API}?op=ev&s=${s}&e=${on?'sent':'unsent'}&k=${encodeURIComponent(KEY)}&v=painel&d=-`)}catch(e){}EV.push([Date.now(),s,on?'sent':'unsent','painel','-',''])}render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const card=b.closest('.c'),p=P.find(x=>x.s===card.dataset.s),a=b.dataset.a;
 if(a==='cp'){navigator.clipboard.writeText(link(p));toast('Link copiado')}
 if(a==='wa')dlg(p,+b.closest('.r').dataset.i);if(a==='tx')dlg(p,0);
 if(a==='add'){p.con.push({nome:'',tel:'',n:0});render()}
 if(a==='sent')marca(p.s,!stat(p.s).sent);if(a==='zr')zerar(p.s)});
document.addEventListener('change',e=>{const r=e.target.closest('.ct .r');if(!r)return;const s=r.closest('.c').dataset.s;ls('rpc_'+s+'_'+r.dataset.i,JSON.stringify({nome:$('.n',r).value,tel:$('.t',r).value}))});
start();
})();
