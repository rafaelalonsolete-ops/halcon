/* HALCÓN · pestaña ¿Hacia dónde salgo? (se carga desde halcon_bloomberg.html y halcon_mobile.html) */
(function(){var s=document.createElement('style');s.textContent="/* ---------- \u00bfhacia d\u00f3nde salgo? ---------- */\n.v-rumbo{min-height:100vh;padding:0 0 96px}\n.rb-wrap{max-width:1040px;margin:0 auto;padding:20px 16px}\n.rb-top{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:14px}\n.rb-eb{font-size:13px;font-weight:600;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}\n.v-rumbo h1{font-size:clamp(28px,5vw,44px);line-height:1.08;letter-spacing:-.025em;font-weight:700;margin-top:4px}\n.rb-back{font-size:14px;font-weight:600;color:var(--link)}\n.rb-chips{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 12px;margin-bottom:6px;-webkit-overflow-scrolling:touch}\n.rb-chip{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:62px;padding:8px 12px;border-radius:14px;background:var(--card);border:2px solid transparent;position:relative}\n.rb-chip b{font-size:15px;font-weight:700}.rb-chip span{font-size:12px;color:var(--mut)}\n.rb-chip i{width:9px;height:9px;border-radius:50%;background:var(--c);margin-bottom:3px}\n.rb-chip.on{border-color:#0071e3;background:var(--bg);box-shadow:0 2px 10px rgba(0,113,227,.18)}\n.rb-verdict{background:var(--cbg);color:var(--c);border-radius:22px;padding:22px 24px;margin:6px 0 14px}\n.rb-vk{font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}\n.rb-big{font-size:clamp(28px,6vw,48px);line-height:1.08;font-weight:700;letter-spacing:-.025em;margin:4px 0 8px}\n.rb-verdict p{font-size:17px;line-height:24px;color:var(--ink)}\n.rb-cond{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}\n.rb-cond>div{background:var(--card);border-radius:14px;padding:12px 16px;font-size:15px;line-height:22px}\n.rb-cond h4,.rb-card h4{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut);margin-bottom:4px}\n.rb-note{font-size:14px;line-height:21px;color:var(--mut);margin:10px 2px 8px}\n.rb-warn{background:var(--cbg);color:var(--c);border-radius:14px;padding:12px 16px;font-weight:600;font-size:15px;line-height:21px;margin:6px 0 4px}\n.rb-grid{display:grid;grid-template-columns:1fr;gap:14px;margin-top:14px}\n@media(min-width:820px){.rb-grid{grid-template-columns:1fr 1fr}}\n.rb-card{background:var(--card);border-radius:22px;padding:18px 18px 14px;border:2px solid transparent}\n.rb-card.rb-win{border-color:#0071e3;background:var(--bg);box-shadow:var(--shadow)}\n.rb-card.rb-off{opacity:.72}\n.rb-rh{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px}\n.rb-rt{font-size:22px;font-weight:700;letter-spacing:-.015em}.rb-rl{font-size:14px;color:var(--mut);margin-top:2px}\n.rb-badge{display:inline-block;vertical-align:middle;font-size:12px;font-weight:700;color:#fff;background:#0071e3;border-radius:980px;padding:3px 10px;margin-left:6px}\n.rb-nota{font-size:34px;font-weight:700;letter-spacing:-.03em;line-height:1}.rb-nota small,.rb-sc small{font-size:13px;font-weight:600;color:var(--mut);margin-left:1px}\n.rb-card h4{margin:14px 0 6px}\n.rb-cala{border-top:1px solid var(--line);padding:10px 0}\n.rb-cn{display:flex;align-items:center;gap:8px;font-size:17px}.rb-cn b{flex:1}\n.rb-pos{width:24px;height:24px;border-radius:50%;background:#0071e3;color:#fff;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}\n.rb-sc{font-size:20px;font-weight:700}\n.rb-cd{font-size:14px;line-height:20px;color:var(--mut);margin-top:3px}\n.rb-fon{display:inline-block;margin-top:6px;font-size:13px;font-weight:600;color:var(--c);background:var(--cbg);border-radius:980px;padding:3px 10px}\n.rb-none{padding:12px 14px;border-radius:14px;background:var(--cbg);color:var(--c);font-weight:600;margin-top:10px}\n.rb-sol{margin-top:12px;border-radius:14px;padding:10px 14px;background:var(--cbg);color:var(--c);font-size:14px;line-height:20px;font-weight:600}\n.rb-det{margin-top:16px;font-size:14px;line-height:21px;color:var(--mut)}\n.rb-det summary{cursor:pointer;font-weight:600;color:var(--ink)}.rb-det ul{margin:8px 0 0 18px}.rb-det li{margin-bottom:4px}\nbody.tv-mode .v-rumbo{zoom:1.2}\n.fbw{margin-top:10px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px}.fb{display:inline-block;font-size:12px;font-weight:700;border-radius:980px;padding:2px 10px;background:var(--card);border:1px solid var(--line);color:var(--ink)}.fb i{font-style:normal;letter-spacing:1px;margin-left:3px}.fbt{font-size:12px;line-height:17px;color:var(--mut)}.rb-verdict .fb,.ex-best .fb{background:var(--bg)}\n";document.head.appendChild(s)})();
/* ============ ¿HACIA DÓNDE SALGO? (4ª vista) ============ */
/* Reglas que se pueden cambiar aquí (todas por validar con Rafael): */
var RB_HORA_SALIDA='11–12', RB_HORA_VUELTA='18–19';
var RB_KN=16, RB_LNM=10.4;              /* velocidad de crucero (nudos) y litros por milla (dos motores) */
var RB_PESO_ABRIGO=0.7, RB_PESO_CERCANIA=0.3;
var RB_FONDEO_OK=0.5, RB_FONDEO_MAX=1.0; /* olas (m) dentro de la cala: hasta 0,5 bien; 0,5–1,0 incómodo; más de 1,0 no fondear */
var RB_DIRS=['N','NE','E','SE','S','SW','W','NW'];
var RB_NOM={N:'norte',NE:'nordeste',E:'este',SE:'sureste',S:'sur',SW:'suroeste',W:'oeste',NW:'noroeste'};
/* Cuánto protege cada rumbo según de dónde sopla el viento (N,NE,E,SE,S,SW,W,NW). 0 = nada, 1 = mucho. */
var RB_SHEL={SE:[0.9,0.7,0.2,0.0,0.1,0.3,0.6,0.9], NW:[0.0,0.2,0.5,0.9,1.0,0.8,0.2,0.0]};
/* [nombre, millas desde Port d'Andratx, abrigada de, rumbo, restaurante, fondeo, estimado] */
var RB_CALAS=[
  ['Cala d\u2019Egos',0.2,'N,NE,E','SE','Es Mollet','Arena 3-4 m'],
  ['Punta del Toro',1.1,'N,NE,NW','SE','','Costa abrigada'],
  ['Camp de Mar',1.2,'N,NE,NW','SE','La Illeta','Arena 4-5 m, isleta central'],
  ['Cala en Cranc',1.4,'N,NW','SE','','Roca 3-4 m'],
  ['Cala d\u2019en Tió',1.4,'N,NE','SE','','Roca 3-4 m'],
  ['Cala Llamp',3.2,'N,NE,NW','SE','Sa Caleta','Roca y piedra 5 m'],
  ['Cala Fornells',2.9,'N,NW,W','SE','Varios restaurantes','Arena y roca 4-6 m'],
  ['Cala ses Llises',3.7,'N,NW,W','SE','','Arena 3-4 m'],
  ['Playa de la Romana',4.1,'N,NE','SE','','Arena poco profunda'],
  ['Cala d\u2019en Guixar',4.1,'N,NE','SE','','Arena 3-4 m'],
  ['Cala Blanca',4.6,'N,NE','SE','Chiringuito de temporada','Arena 3-4 m'],
  ['Santa Ponça',6.5,'N,NE,E,SE,S','SE','Varios restaurantes','Arena 4-6 m, buen agarre; arrecife en medio de la bahía',1],
  ['Cala Portals Vells',7.2,'N,S,W','SE','Chiringuito de temporada','Arena y posidonia cerca de la orilla 4-12 m'],
  ['Cala Conills',2.3,'N,NE','NW','Restaurante Cala Conills','Arena 3-5 m'],
  ['Cala Crisca',2.4,'N,NE','NW','','Roca 3 m'],
  ['Cala Xada',2.5,'N,NE','NW','','Roca 3 m'],
  ['Cala Sant Elm',2.5,'N,NE,E','NW','Varios bares y restaurantes','Arena 4-7 m'],
  ['Cala cas Xeremier',2.6,'N,NE','NW','','Roca 3 m'],
  ['Cala en Basset',3.1,'N,NE','NW','','Roca 3 m'],
  ['Cala ses Ortigues',3.1,'N,NE','NW','','Roca 3 m'],
  ['Cala Estellencs',8.0,'S,SE,SW,E','NW','Bar pequeño','Roca 4 m; costa norte, solo de día y con buen tiempo'],
  ['Cala Banyalbufar',10.8,'S,SE,SW,E','NW','','Roca 3 m; costa norte, solo de día y con buen tiempo'],
  ['Cala sa Foradada',14.4,'NE,E,SE,S','NW','Na Foradada','Roca y arena 4-6 m; agarre regular: parada para comer'],
  ['Cala Deià',17.2,'S,SE,SW,E','NW','Ca\u2019s Patró March','Roca 4-6 m; costa norte, solo de día y con buen tiempo']
].map(function(a){return {n:a[0],nm:a[1],p:a[2].split(','),r:a[3],rest:a[4],f:a[5],est:!!a[6]}});
var RB_RUMBOS={
  NW:{nom:'Noroeste',lugares:'Sant Elm · Dragonera · Sóller',corto:'NO'},
  SE:{nom:'Sureste',lugares:'Cala Llamp · Santa Ponça · Portals',corto:'SE'}
};
var RB={dia:1};

function rbDir8(x){var a=DIRS[String(x||'').toUpperCase()];return a===undefined?null:RB_DIRS[Math.round(a/45)%8]}
function rbNum(x){var n=parseFloat(x);return isNaN(n)?null:n}
function rbSem(b,g,o){if(b>=4||o>=2.5)return 2;if((b===3&&g>=4)||o>2)return 1;return 0}
var RB_K=['s','p','n'], RB_SN=['Salir','Precaución','No salir'];
function rbOlasEstim(b){return [0.2,0.3,0.4,0.7,1.2,1.8,2.5,3.2][Math.max(0,Math.min(7,b))]}
function rbF1(x){return (Math.round(x*10)/10).toFixed(1).replace('.',',')}

/* Datos del día elegido (los del parte: viento, rachas, olas, dirección) */
function rbDia(i){
  var b=rbNum(dayF(i,'beaufort')); if(b===null)b=rbNum(dayF(i,'bft'));
  var dir=rbDir8(dayF(i,'wind_dir'));
  if(b===null||!dir)return null;
  var g=rbNum(dayF(i,'rafaga_bft')); if(g===null||g<b)g=b;
  var o=rbNum(dayF(i,'olas_m')), est=false;
  if(o===null){o=rbOlasEstim(b);est=true}
  return {i:i,b:b,g:g,dir:dir,o:o,olasEstim:est,fecha:dayF(i,'date')||'',dia:dayN(i)};
}
/* Situación típica: el parte da un viento por día; aquí se estima cómo cambia entre la salida y la vuelta */
function rbSituacion(d){
  var mes=parseInt(String(d.fecha).split('/')[1],10)||0, verano=mes>=6&&mes<=9;
  var m={dir:d.dir,b:d.b,g:d.g,o:d.o}, t={dir:d.dir,b:d.b,g:d.g,o:d.o}, nom, txt;
  if(d.b<=2&&verano){
    t.dir='SW';t.b=3;t.g=Math.max(3,d.g);
    nom='Brisa de verano';txt='Con viento flojo en verano, por la tarde entra el embat (brisa del suroeste) y sube a 3 Bft.';
  }else if(d.b<=2&&d.dir==='NE'){
    t.dir='E';t.b=d.b+1;t.g=Math.max(t.b,d.g);
    nom='Levante flojo';txt='El levante flojo suele girar al este y subir 1 Bft por la tarde.';
  }else if(d.b<=2&&(d.dir==='W'||d.dir==='NW')){
    t.dir='SW';t.b=d.b+1;t.g=Math.max(t.b,d.g);
    nom='Garbí que entra';txt='El viento flojo del oeste suele girar al suroeste y subir 1 Bft por la tarde.';
  }else if(d.dir==='N'||d.dir==='NW'){
    nom='Tramuntana';txt='Viento del norte: se mantiene constante todo el día.';
  }else if(d.dir==='S'||d.dir==='SW'||d.dir==='SE'){
    nom='Viento del sur';txt='Viento del sur: sin cambios previstos entre la salida y la vuelta.';
  }else{
    nom='Viento estable';txt='Sin cambios previstos entre la salida y la vuelta.';
  }
  var cambia=(t.dir!==m.dir)||(t.b!==m.b);
  return {m:m,t:t,nom:nom,txt:txt,cambia:cambia};
}
/* Hora de atardecer en Palma (aprox.; el día 1 se usa el del parte) */
function rbAtardecer(i,d){
  if(i===1&&D.sunset_time&&/^\d{1,2}:\d\d$/.test(D.sunset_time)){var p=D.sunset_time.split(':');return (+p[0])*60+(+p[1])}
  var f=String(d.fecha).split('/'),dd=parseInt(f[0],10),mm=parseInt(f[1],10);if(!dd||!mm)return null;
  var y=(String(D.parte_fecha||'').match(/(\d{4})/)||[])[1];y=y?+y:new Date().getFullYear();
  var pm=(String(D.parte_fecha||'').toLowerCase().match(/(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/)||[])[1];
  var pmi=pm?['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'].indexOf(pm)+1:mm;
  if(mm<pmi)y++;
  var n=Math.round((Date.UTC(y,mm-1,dd)-Date.UTC(y,0,0))/864e5), rad=Math.PI/180;
  var gam=2*Math.PI/365*(n-1), eot=229.18*(0.000075+0.001868*Math.cos(gam)-0.032077*Math.sin(gam)-0.014615*Math.cos(2*gam)-0.040849*Math.sin(2*gam));
  var dec=0.006918-0.399912*Math.cos(gam)+0.070257*Math.sin(gam)-0.006758*Math.cos(2*gam)+0.000907*Math.sin(2*gam)-0.002697*Math.cos(3*gam)+0.00148*Math.sin(3*gam);
  var lat=39.55*rad, ch=(Math.cos(90.833*rad)-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec));
  var h=Math.acos(Math.max(-1,Math.min(1,ch)))/rad;
  var utc=720-4*2.4-eot+4*h;
  /* hora de verano europea: del último domingo de marzo al último domingo de octubre */
  function ultDom(yy,mo){var dt=new Date(Date.UTC(yy,mo+1,0));return dt.getUTCDate()-dt.getUTCDay()}
  var ini=Date.UTC(y,2,ultDom(y,2)),fin=Date.UTC(y,9,ultDom(y,9)),hoy=Date.UTC(y,mm-1,dd);
  var off=(hoy>=ini&&hoy<fin)?120:60;
  return Math.round(utc+off);
}
function rbHm(min){return ('0'+Math.floor(min/60)).slice(-2)+':'+('0'+(min%60)).slice(-2)}

/* Notas de abrigo y cercanía de cada cala (70 % abrigo + 30 % cercanía) */
function rbProt(c,dir){
  var i=RB_DIRS.indexOf(dir);
  if(c.p.indexOf(dir)>-1)return 10;
  if(c.p.indexOf(RB_DIRS[(i+1)%8])>-1||c.p.indexOf(RB_DIRS[(i+7)%8])>-1)return 6;
  return 0;
}
function rbDistPts(nm){return nm<=2?10:nm<=4?7:nm<=7?4:1}
function rbPorque(c,dirs){
  return dirs.map(function(d){var p=rbProt(c,d);return (p===10?'cerrada al ':(p===6?'cerrada a un lado del ':'expuesta al '))+RB_NOM[d]}).join(' · ');
}
function rbFuel(nm){var L=Math.round(nm*2*RB_LNM),pr=parseFloat(D.gasoil_price)||1.85;return {l:L,e:Math.round(L*pr),t:Math.round(nm/RB_KN*60)}}
function rbFondeo(c,prot,slots){
  var worstO=0,worstB=0;
  slots.forEach(function(s){
    var p=rbProt(c,s.dir),sh=p/10;
    worstO=Math.max(worstO,s.o*(1-0.6*sh));
    worstB=Math.max(worstB,Math.round(s.b*(1-0.5*sh)));
  });
  var k=(worstO>RB_FONDEO_MAX||worstB>=5)?2:((worstO>RB_FONDEO_OK||worstB>=4)?1:0);
  return {k:k,o:worstO,b:worstB};
}
function rbCalas(rumbo,slots,maxNm){
  var dirs=[];slots.forEach(function(s){if(dirs.indexOf(s.dir)<0)dirs.push(s.dir)});
  return RB_CALAS.filter(function(c){return c.r===rumbo&&c.nm<=(maxNm||99)}).map(function(c){
    var p=Math.min.apply(null,dirs.map(function(d){return rbProt(c,d)}));
    var s=Math.round((RB_PESO_ABRIGO*p+RB_PESO_CERCANIA*rbDistPts(c.nm))*10)/10;
    return {c:c,p:p,s:s,why:rbPorque(c,dirs),fuel:rbFuel(c.nm),fon:rbFondeo(c,p,slots)};
  }).sort(function(a,b){return b.s-a.s||a.c.nm-b.c.nm});
}
/* Qué viento y olas se encuentran en cada rumbo y nota de 0 a 10 */
function rbRuta(rumbo,slots){
  var notaMin=10,det=null;
  slots.forEach(function(sl){
    var sh=RB_SHEL[rumbo][RB_DIRS.indexOf(sl.dir)];
    var bE=Math.round(sl.b*(1-0.5*sh)),gE=Math.max(bE,Math.round(sl.g*(1-0.5*sh))),oE=sl.o*(1-0.6*sh);
    var n=10-1.5*Math.max(0,bE-2)-3*Math.max(0,oE-0.5)-0.7*Math.max(0,gE-bE);
    n=Math.max(0,Math.min(10,n));
    if(!det||n<notaMin){notaMin=n;det={b:bE,g:gE,o:oE,dir:sl.dir}}
  });
  return {nota:Math.round(notaMin*10)/10,det:det};
}

function rbCalaHtml(x,n,k){
  var fk=['Se puede fondear','Fondeo incómodo','No fondear'][x.fon.k], fc=['s','p','n'][x.fon.k];
  var h='<div class="rb-cala"><div class="rb-cn"><span class="rb-pos">'+n+'</span><b>'+esc(x.c.n)+(x.c.est?' *':'')+'</b><span class="rb-sc">'+rbF1(x.s)+'<small>/10</small></span></div>';
  h+='<div class="rb-cd">'+esc(cap(x.why))+' · '+rbF1(x.c.nm)+' nm · '+x.fuel.t+' min · ida y vuelta ≈ '+x.fuel.l+' L ('+x.fuel.e+' €)</div>';
  h+='<div class="rb-cd">'+(x.c.rest?'Para comer: '+esc(x.c.rest)+' · ':'')+'Fondeo: '+esc(x.c.f)+'</div>';
  h+='<div class="rb-fon k-'+fc+'">'+fk+' · olas ≈ '+rbF1(x.fon.o)+' m · viento ≈ '+x.fon.b+' Bft en la cala</div></div>';
  return h;
}
/* ---------- fiabilidad orientativa del pronóstico (la usan también las excursiones) ---------- */
window.hxFiab=function(lead,bajar){
  lead=Math.max(0,lead|0);
  var n=lead<=2?3:(lead<=4?2:(lead<=7?1:0)); if(bajar)n=Math.max(0,n-1);
  var T=['muy baja','baja','media','alta'],P=['○○○','●○○','●●○','●●●'][n],f=function(x){return (Math.round(x*10)/10).toFixed(1).replace('.',',')};
  var C=window.HXC,cal=C&&C.lead&&C.lead[String(Math.min(7,lead))],med='';
  if(cal&&cal.n>=40){var p=[];if(cal.mae_viento_kn!=null)p.push('viento ±'+f(cal.mae_viento_kn)+' nudos');if(cal.mae_olas_m!=null)p.push('olas ±'+f(cal.mae_olas_m)+' m');if(p.length)med=' · error medido en la boya de Dragonera a este plazo: '+p.join(', ')}
  return '<span class="fb fb'+n+'">Fiabilidad '+T[n]+' <i>'+P+'</i></span><span class="fbt">'+(lead<1?'pronóstico de hoy':'pronóstico a '+lead+(lead===1?' día':' días'))+(bajar?' · datos aproximados':'')+' · orientativo'+med+'</span>'};
if(!window.__hxLoad){window.__hxLoad=1;try{fetch('calibracion/resumen.json?t='+Math.floor(Date.now()/600000)).then(function(x){return x.ok?x.json():null}).then(function(j){window.HXC=j||null;if(j&&typeof vista!=='undefined'&&(vista==='rumbo'||vista==='excursion')&&typeof pintar==='function'){var y=window.pageYOffset;pintar();window.scrollTo(0,y)}}).catch(function(){})}catch(e){}}

function rbRumboHtml(r,info,win,verdK,disabled){
  var R=RB_RUMBOS[r], h='<div class="rb-card'+(win&&!disabled?' rb-win':'')+(disabled?' rb-off':'')+'">';
  h+='<div class="rb-rh"><div><div class="rb-rt">Rumbo '+R.nom+(win&&!disabled?' <span class="rb-badge">Recomendado</span>':'')+'</div><div class="rb-rl">'+R.lugares+'</div></div>';
  h+='<div class="rb-nota">'+rbF1(info.ruta.nota)+'<small>/10</small></div></div>';
  h+='<div class="rb-cd">Por el camino te encontrarás ≈ '+Math.round(info.ruta.det.b)+' Bft (rachas '+Math.round(info.ruta.det.g)+'), olas ≈ '+rbF1(info.ruta.det.o)+' m, viento del '+RB_NOM[info.ruta.det.dir]+'.</div>';
  h+='<div class="fbw">'+hxFiab(RB.dia-1,(rbDia(RB.dia)||{}).olasEstim)+'</div>';
  var top=info.calas.filter(function(x){return x.p>0}).slice(0,3);
  if(!top.length){h+='<div class="rb-none k-n">Ninguna cala de este rumbo (a la distancia permitida) está abrigada con este viento.</div>'}
  else{h+='<h4>Mejores calas para parar</h4>';top.forEach(function(x,i){h+=rbCalaHtml(x,i+1)})}
  if(r==='NW'){
    var ok=verdK==='s'&&info.ruta.nota>=7;
    var snm=25,sl=parseInt(D.travesia1_litros,10)||420,se=parseInt(D.travesia1_coste,10)||Math.round(sl*(parseFloat(D.gasoil_price)||1.85));
    h+='<div class="rb-sol k-'+(ok?'s':'p')+'">Sóller (≈ '+snm+' nm, ida y vuelta ≈ '+sl+' L · '+se+' €): '+(ok?'viable con margen si sales a la hora prevista.':'mejor no hoy; quédate en las calas cercanas.')+'</div>';
  }
  return h+'</div>';
}

function renderRumbo(){
  var k0=decKey(),h='';
  var ds=[];for(var i=1;i<=15;i++){var dd=rbDia(i);if(dd)ds.push(dd)}
  if(!ds.some(function(x){return x.i===RB.dia}))RB.dia=ds.length?ds[0].i:1;
  var d=rbDia(RB.dia);
  h+='<div class="v-pc v-rumbo"><div class="rb-wrap">';
  h+='<div class="rb-top"><div><div class="rb-eb">HALCÓN · Puerto de Andratx</div><h1>¿Hacia dónde salgo?</h1></div><a class="rb-back" href="halcon_historico.html">Histórico</a></div>';
  h+='<div class="rb-chips" role="tablist" aria-label="Elige el día">';
  ds.forEach(function(x){var kk=dayKey(x.i);h+='<button class="rb-chip k-'+kk+(x.i===RB.dia?' on':'')+'" data-rbd="'+x.i+'"><i></i><b>'+esc(x.dia)+'</b><span>'+esc(x.fecha)+'</span></button>'});
  h+='</div>';
  if(!d){h+='<div class="rb-card"><div class="rb-none">No hay datos suficientes de viento para este día.</div></div></div></div>';return h}
  var sit=rbSituacion(d), slots=[sit.m,sit.t];
  var gl=Math.max(rbSem(sit.m.b,sit.m.g,sit.m.o),rbSem(sit.t.b,sit.t.g,sit.t.o));
  var kk=RB_K[gl], dk=dayKey(d.i);
  /* el semáforo del parte (dayKey) manda; si la tarde estimada empeora, se avisa */
  var gk=Math.max(gl,['s','p','n'].indexOf(dk)), vk=RB_K[gk];
  var maxNm=(gk===1)?4:99;
  var info={};['NW','SE'].forEach(function(r){info[r]={ruta:rbRuta(r,slots),calas:rbCalas(r,slots,maxNm)}});
  var sc={};['NW','SE'].forEach(function(r){var t=info[r].calas.filter(function(x){return x.p>0})[0];sc[r]=t?t.s:0});
  var win;
  if(Math.abs(info.NW.ruta.nota-info.SE.ruta.nota)>=0.5)win=info.NW.ruta.nota>info.SE.ruta.nota?'NW':'SE';
  else win=sc.NW>sc.SE?'NW':(sc.SE>sc.NW?'SE':(info.NW.ruta.nota>=info.SE.ruta.nota?'NW':'SE'));
  var disabled=(gk===2);
  var big,sub;
  if(disabled){big='No salir';sub='Con este viento y mar no recomiendo salir '+(d.i===1?'hoy':'el '+esc(d.dia)+' '+esc(d.fecha))+'. Abajo ves qué rumbo sería menos malo, solo como referencia.'}
  else{
    var bestC=info[win].calas.filter(function(x){return x.p>0})[0];
    big=(gk===1?'Precaución · ':'Salir · ')+'rumbo '+RB_RUMBOS[win].nom;
    sub=(bestC?'Tu mejor parada es '+esc(bestC.c.n)+' ('+rbF1(bestC.s)+'/10), '+esc(bestC.why)+'. ':'')+'Nota del camino: noroeste '+rbF1(info.NW.ruta.nota)+'/10, sureste '+rbF1(info.SE.ruta.nota)+'/10.';
    if(gk===1)sub+=' Con precaución solo propongo calas a menos de 4 nm; vuelve con margen.';
  }
  h+='<section class="rb-verdict k-'+vk+'"><div class="rb-vk">'+RB_SN[gk]+'</div><div class="rb-big">'+big+'</div><p>'+sub+'</p><div class="fbw">'+hxFiab(d.i-1,d.olasEstim)+'</div></section>';
  /* condiciones */
  var sun=rbAtardecer(d.i,d), lim=sun?sun-30:null, warn='';
  if(sun&&sun<19*60)warn='<div class="rb-warn k-p">Atardece a las '+rbHm(sun)+': con tu horario de vuelta ('+RB_HORA_VUELTA+' h) llegarías de noche. Sal antes y vuelve a puerto antes de las '+rbHm(lim)+'.</div>';
  h+='<div class="rb-cond"><div><h4>Salida '+RB_HORA_SALIDA+' h</h4><b>'+Math.round(sit.m.b)+' Bft</b> del '+RB_NOM[sit.m.dir]+' · rachas '+Math.round(sit.m.g)+' · olas '+rbF1(sit.m.o)+' m</div>';
  h+='<div><h4>Vuelta '+RB_HORA_VUELTA+' h</h4><b>'+Math.round(sit.t.b)+' Bft</b> del '+RB_NOM[sit.t.dir]+' · rachas '+Math.round(sit.t.g)+' · olas '+rbF1(sit.t.o)+' m</div>';
  h+='<div><h4>Situación típica</h4><b>'+esc(sit.nom)+'</b>'+(sit.cambia?' · el viento cambia por la tarde':'')+'</div></div>';
  var difiere=(gk>['s','p','n'].indexOf(dk))?' El parte da este día '+DEC[dk].w.toLowerCase()+'; aquí se endurece por cómo se espera el viento por la tarde.':'';
  h+='<p class="rb-note">'+esc(sit.txt)+esc(difiere)+(d.olasEstim?' Olas estimadas por el viento (el parte no trae dato para este día).':'')+(d.i>3?' Previsión lejana: puede cambiar, vuelve a mirar a partir del día anterior.':'')+'</p>'+warn;
  h+='<div class="rb-grid">'+rbRumboHtml('NW',info.NW,win==='NW',vk,disabled)+rbRumboHtml('SE',info.SE,win==='SE',vk,disabled)+'</div>';
  h+='<details class="rb-det"><summary>Cómo se calcula (reglas por validar)</summary><ul>'+
   '<li>El semáforo es el mismo del parte: 4 Bft o más u olas de 2,5 m o más, no salir; 3 Bft con rachas de 4 u olas de más de 2 m, precaución.</li>'+
   '<li>Nota de cada cala = 70 % abrigo + 30 % cercanía. Abrigo: 10 si la cala está cerrada al viento, 6 si lo está a un lado, 0 si está expuesta (se descartan). Cercanía: 10 hasta 2 nm, 7 hasta 4, 4 hasta 7, 1 más lejos. Se usa el peor de la salida y la vuelta.</li>'+
   '<li>Con precaución solo se proponen calas a menos de 4 nm.</li>'+
   '<li>Fiabilidad del pronóstico (orientativa): alta hasta 2 días vista, media a 3–4, baja a 5–7 y muy baja más allá; baja un nivel si las olas están estimadas por el viento. Cuando haya datos suficientes, se muestra también el error medido contra la boya de Dragonera (Puertos del Estado).</li>'+
   '<li>Fondeo más estricto que navegar: bien con olas dentro de la cala de hasta '+rbF1(RB_FONDEO_OK)+' m, incómodo hasta '+rbF1(RB_FONDEO_MAX)+' m, y no fondear por encima.</li>'+
   '<li>Horario: salida '+RB_HORA_SALIDA+' h y vuelta '+RB_HORA_VUELTA+' h. Velocidad '+RB_KN+' nudos y '+String(RB_LNM).replace('.',',')+' L por milla.</li>'+
   '<li>Cada rumbo protege distinto según de dónde sople el viento; esa tabla y los cambios de la tarde son estimaciones mías. * = distancia estimada.</li></ul></details>';
  h+='</div></div>';
  return h;
}

/* clic en los días de la vista */
document.getElementById('app').addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-rbd]');if(!b)return;RB.dia=+b.dataset.rbd;var y=window.pageYOffset;pintar();window.scrollTo(0,y);var c=document.querySelector('.rb-chip.on');if(c&&c.scrollIntoView)try{c.scrollIntoView({block:'nearest',inline:'center'})}catch(x){}});
