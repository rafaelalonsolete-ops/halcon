/* HALCÓN · Excursión de varios días (5ª vista). Se carga desde halcon_bloomberg.html y halcon_mobile.html.
   Previsión: Open-Meteo (viento y olas) en cada punto de la ruta; si no se puede cargar, usa el parte (data.json) como plan B. */
(function(){var s=document.createElement('style');s.textContent=
".v-excur{min-height:100vh;padding:0 0 96px}.ex-wrap{max-width:1100px;margin:0 auto;padding:20px 16px}"+
".ex-eb{font-size:13px;font-weight:600;color:var(--mut);text-transform:uppercase;letter-spacing:.04em}.v-excur h1{font-size:clamp(28px,5vw,44px);line-height:1.08;letter-spacing:-.025em;font-weight:700;margin:4px 0 6px}"+
".ex-src{font-size:13px;color:var(--mut);margin-bottom:10px}.ex-src b{color:var(--ink)}"+
".ex-lbl{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut);margin:14px 0 6px}"+
".ex-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;-webkit-overflow-scrolling:touch}"+
".ex-chip{flex:0 0 auto;padding:9px 14px;border-radius:980px;background:var(--card);border:2px solid transparent;font-size:15px;font-weight:600;white-space:nowrap}"+
".ex-chip.on{border-color:#0071e3;background:var(--bg);box-shadow:0 2px 10px rgba(0,113,227,.18)}"+
".ex-best{background:var(--cbg);color:var(--c);border-radius:22px;padding:18px 20px;margin:12px 0}.ex-best .t{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}.ex-best .b{font-size:clamp(22px,5vw,34px);font-weight:700;letter-spacing:-.02em;line-height:1.12;margin:4px 0 6px}.ex-best p{color:var(--ink);font-size:16px;line-height:23px}"+
".ex-wins{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0}.ex-win{background:var(--card);border-radius:14px;padding:12px 14px;text-align:left;border:2px solid transparent;font-size:14px;line-height:20px}.ex-win.on{border-color:#0071e3;background:var(--bg)}.ex-win b{display:block;font-size:16px}"+
".ex-map{overflow-x:auto;margin:6px 0;-webkit-overflow-scrolling:touch}.ex-map table{border-collapse:separate;border-spacing:3px;font-size:12px}.ex-map th{font-weight:600;color:var(--mut);padding:2px 4px;white-space:nowrap}.ex-map th.r{text-align:left;position:sticky;left:0;background:var(--bg);color:var(--ink);font-size:13px;padding-right:8px;z-index:1}"+
".ex-cell{width:34px;height:30px;border-radius:8px;background:var(--cbg);color:var(--c);font-weight:700;font-size:12px;border:2px solid transparent}.ex-cell.on{border-color:#0071e3}.ex-cell.lej{opacity:.55}.ex-cell.gr{background:var(--card);color:var(--mut)}"+
".ex-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--mut);margin:2px 0 6px}.ex-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--c);margin-right:4px;vertical-align:-1px}"+
".ex-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0}.ex-sum>div{background:var(--card);border-radius:14px;padding:12px 14px}.ex-sum b{display:block;font-size:22px;letter-spacing:-.02em}.ex-sum span{font-size:12px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em;font-weight:600}"+
".ex-day{background:var(--card);border-radius:22px;padding:16px 18px;margin:10px 0;border-left:6px solid var(--c)}.ex-dh{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.ex-dt{font-size:19px;font-weight:700;letter-spacing:-.01em}.ex-ds{font-size:13px;color:var(--mut);margin-top:2px}"+
".ex-tag{flex:0 0 auto;font-size:12px;font-weight:700;color:var(--c);background:var(--cbg);border-radius:980px;padding:4px 12px;text-transform:uppercase;letter-spacing:.04em}"+
".ex-row{font-size:14px;line-height:21px;margin-top:6px}.ex-row b{font-weight:700}.ex-m{color:var(--mut)}"+
".ex-night{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}.ex-night h4{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mut);margin-bottom:4px}"+
".ex-an{padding:7px 0;border-top:1px dashed var(--line);font-size:14px;line-height:20px}.ex-an:first-of-type{border-top:0}.ex-an .n{display:flex;gap:8px;align-items:center}.ex-an .n b{flex:1;font-size:15px}.ex-an .sc{font-weight:700}"+
".ex-fon{display:inline-block;font-size:12px;font-weight:600;color:var(--c);background:var(--cbg);border-radius:980px;padding:2px 9px;margin-top:3px}"+
".ex-warn{background:var(--cbg);color:var(--c);border-radius:14px;padding:11px 14px;font-weight:600;font-size:14px;line-height:20px;margin:8px 0}.ex-warn a{color:inherit;text-decoration:underline}"+
".ex-det{margin-top:16px;font-size:14px;line-height:21px;color:var(--mut)}.ex-det summary{cursor:pointer;font-weight:600;color:var(--ink)}.ex-det ul{margin:8px 0 0 18px}.ex-det li{margin-bottom:4px}"+
"@media(max-width:480px){#sw button{padding:7px 10px;font-size:13px}}";
document.head.appendChild(s)})();

/* ---------- reglas (todas por validar con Rafael) ---------- */
var EX_KN=16, EX_LNM=10.4, EX_EXTRA_NM=3, EX_FON_OK=0.5, EX_FON_MAX=1.0;           /* velocidad, litros por milla, millas de entrada y salida de puerto */
var EX_FONDO_MIN=2.5;                                  /* fondo mínimo para fondear (m): por debajo, peligro (regla de Rafael) */
var EX_LARGA=40;                                      /* travesías de más de 40 nm: olas más estrictas */
var EX_DIRS=['N','NE','E','SE','S','SW','W','NW'];
var EX_NOM={N:'norte',NE:'nordeste',E:'este',SE:'sureste',S:'sur',SW:'suroeste',W:'oeste',NW:'noroeste'};
var EX_DAYS=['dom','lun','mar','mié','jue','vie','sáb'], EX_MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];

/* puntos de previsión [lat, lon] (en el mar, algo alejados de la costa) */
var EX_P={AND:[39.50,2.30],SW1:[39.43,2.45],SB:[39.28,2.80],CAB:[39.18,2.86],TRE:[39.30,2.98],IB1:[39.25,1.85],IBZ:[38.99,1.20],
 FM1:[39.20,2.05],FM2:[38.92,1.66],FOR:[38.80,1.50],N1:[39.60,2.20],N2:[39.72,2.40],N3:[39.82,2.60],SOL:[39.83,2.69],N4:[39.92,2.88],N5:[40.04,3.10],
 FORM:[40.03,3.26],POLe:[39.93,3.24],POL:[39.90,3.12],CIm:[40.05,3.50],CIU:[40.00,3.73],FNm:[40.13,3.75],FORN:[40.12,4.13],MAb:[40.08,4.40],MAc:[39.95,4.42],MAH:[39.88,4.36]};
var EX_BASE=['AND','N1','N2','N3','N4','N5','FORM'];
var EX_ROUTE={
 CAB:['AND','SW1','SB','CAB'],TRE:['AND','SW1','SB','TRE'],IBZ:['AND','IB1','IBZ'],FOR:['AND','FM1','FM2','FOR'],
 SOL:['AND','N1','N2','N3','SOL'],POL:EX_BASE.concat(['POLe','POL']),
 CIU:EX_BASE.concat(['CIm','CIU']),FORN:EX_BASE.concat(['FNm','FORN']),MAH:EX_BASE.concat(['FNm','MAb','MAc','MAH'])
};
/* fondeaderos: [nombre, millas al punto de referencia, abrigado de (viento de…), tipo, nota] */
function exA(a){return a.map(function(x){return {n:x[0],nm:x[1],p:x[2].split(','),t:x[3],nota:x[4]||'',v:x[5]?1:0,fd:EX_FD[x[0]]||x[6]||null,no:EX_NO[x[0]]||'',pen:EX_PEN[x[0]]||null}})}
function exFondo(fd){if(!fd)return null;var a=fd[0],b=fd[1]==null?fd[0]:fd[1],r;
 if(b<EX_FONDO_MIN||(a<EX_FONDO_MIN&&b<3.5))r={e:'🔴',t:'Descartada',lv:3};
 else if(a<EX_FONDO_MIN)r={e:'🔴',t:'Zona interior descartada: fondea solo donde haya más de '+exF1(EX_FONDO_MIN)+' m',lv:1};
 else{var m=(a+b)/2;
  if(m<3.5)r={e:'🟠',t:'Muy justo: solo excepcionalmente',lv:2};
  else if(m<5)r={e:'🟢',t:'Buena',lv:0};
  else if(m<10)r={e:'🟢',t:'Preferente',lv:0};
  else if(m<=15)r={e:'🟡',t:'Aceptable, con suficiente cadena y espacio de borneo',lv:0};
  else r={e:'🟠',t:'Poco interesante para un fondeo habitual',lv:1};
  if(r.lv===0&&a<3.5)r.t+=' · ojo: la parte baja baja a '+exF1(a)+' m'}
 var q=function(v){return exF1(v).replace(',0','')};r.rng=q(a)+(b!==a?'–'+q(b):'');return r}
/* profundidad orientativa del fondeo [mín, máx] en m: dato aportado por Rafael (28 dic), sin contrastar con carta */
var EX_FD={'Sa Ràpita':[4,4],'Cala Llombards':[2,6],'Cala Almunia':[5,5],'Caló des Moro':[3,4],'Cala Deià':[4,7],'Cala Tuent':[3,8],'Port des Canonge':[3,5],'Port de Banyalbufar':[3,5],'Cala Figuera (Formentor)':[3,5],'Playa de Formentor (Pi de la Posada)':[3,5],'Cala Murta':[4,11],'Cala Bóquer':[2,3],'Coll Baix':[5,5],
 'Cala Tarida':[4,10],'Cala d’Hort':[5,10],'Cala Llentrisca':[6,12],'Caló de s’Oli (boyas)':[2.7,8.6],'Cala Molí':[10,12],'Es Calonas':[5,10],'Cala Savina':[1.4,1.4],'Racó d’es Pujols':[5,10],'Cala Vadella':[8,12],'Cala Bassa':[5,8],
 'Cala Macarella / Macarelleta':[6,6],'Cala Turqueta':[4,6],'Cala Santandria':[6,8],'Cala en Bosc':[4,5],'Son Saura (Es Banyuls / Bellavista)':[6,8],'Cala Mitjana':[3,5],'Cala Escorxada':[4,4],'Playa de Cavalleria':[4,7],'Cala Presili':[2,3],'Cala Galdana':[6,6],'Cala Galdana (costa sur)':[6,6],'Cala Trebalúger':[5,5],'Cala Fustam':[4,4],'Cala des Talaier':[4,4],'Cala Teulera / Cala Fonduco (dentro del puerto)':[4,5],'Bahía de Fornells (es Vivers)':[5,9]};
/* no recomendadas para el Halcón (17,4 m): motivo */
var EX_NO={'Es Burrí (boya)':'las boyas diurnas del Parque Nacional solo admiten hasta 15 m de eslora y el Halcón mide 17,4 m (caib.es)','Sa Coveta Roja (boya)':'las boyas diurnas del Parque Nacional solo admiten hasta 15 m de eslora y el Halcón mide 17,4 m (caib.es)',
 'Cala Sant Vicenç (Molins, Barques, Clara)':'bajos peligrosos con menos de 1 m','Cala Mesquida':'bajos rocosos peligrosos','Illa del Rei / Lazareto':'no usar sin comprobar la zona autorizada','Cala Fustam':'demasiado pequeña para el Halcón',
 'Port de Valldemossa':'desaconsejable en la valoración aportada','Port des Canonge':'mal tenedero y exposición','Port de Banyalbufar':'desaconsejable en la valoración aportada'};
/* penalización de puntos [puntos, motivo] */
var EX_PEN={'Cala Turqueta':[2,'desaconsejada por eslora en la valoración aportada']};
var EX_DEST=[
 {id:'CAB',n:'Cabrera',sub:'Parque Nacional',hub:'CAB',reg:'Parque Nacional: hace falta autorización de navegación y reservar boya (Es Port, Es Burrí o sa Coveta Roja). No se puede fondear libremente.',regUrl:'https://www.caib.es/sites/espaisnaturalsprotegits/es/10_at_navegar_fondear_o_bucear_pnmta_cabrera_/',
  an:exA([['Es Port de Cabrera (boya)',1.5,'NE,E,SE,S,SW,W','boyas','12 boyas junto al muelle; se entra a las 18 h y se sale a las 17 h. Entrada posible con todos los vientos, difícil con norte fuerte; con mar del norte el lado oeste es incómodo',1],['Es Burrí (boya)',2.5,'NE,E,SE','boyas','30 boyas; reserva obligatoria'],['Sa Coveta Roja (boya)',3,'NE,E,SE,S','boyas','8 boyas; reserva obligatoria'],['Colònia de Sant Jordi (puerto)',10,'N,NE,E,NW,W','puerto','Plan B si no hay boya: reservar amarre']])},
 {id:'TRE',n:'Es Trenc / Sant Jordi',sub:'Sur de Mallorca',hub:'TRE',reg:'Parque Natural Es Trenc: comprueba las normas de fondeo vigentes (hay planes de campo de boyas). No fondear sobre posidonia.',regUrl:'https://caib.es/sites/espaisnaturalsprotegits/es/parque_natural_maritimoterrestre_es_trenc-salobrar_de_campos/',
  an:exA([['Es Trenc (frente a la playa, arena)',1,'','dia','Solo para el día: no tiene abrigo con ningún viento; fondo de arena y algas, unos 4 m',1],['Sa Ràpita',3,'N,NE,E,NW','dia','Protegida de N, NE, E y NO (confirmado por Rafael); abierta al sur, suroeste y oeste. Costa llana: solo de día',1],['Cala Galiota',4,'N,NE,E,NW','cala','Pequeña, al este de Sant Jordi; protegida de N, NE, E y NO (confirmado por Rafael); abierta al sur, suroeste y oeste',1],['Cala Llombards',7.5,'N,NW,W','cala','Cala encajada; abierta al sureste'],['Cala Almunia',9,'N,NW,W','cala','Cala pequeña de Santanyí; abierta al sureste; el acceso a pie es duro'],['Caló des Moro',10,'N,NW,W','cala','Cala muy estrecha, sin playa de arena; mejor entrar con mar muy calmo'],['Cala Mondragó',11,'N,NW,W','cala','Parque Natural; abierta al este, pero los levantes son poco frecuentes y suele ser cómoda de noche; en verano hay boyas de baño',1],['Colònia de Sant Jordi (fondeo frente al puerto)',1.5,'N,NE,E,NW,W','cala','Es el fondeadero nocturno habitual de la zona: protegido de oeste, norte y este, abierto al sur; fondo de roca y arena con algún informe de mal agarre',1],['Colònia de Sant Jordi (puerto)',1.5,'N,NE,E,NW,W','puerto','Plan B: reservar amarre'],['Cala Santanyí',8,'N,NW,W','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Caló d’en Ferrà',10,'N,NW,W','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Es Caragol',6,'N,NE,NW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[3,6]]])},
 {id:'IBZ',n:'Ibiza',sub:'Costa oeste',hub:'IBZ',reg:'Prohibido fondear sobre posidonia (Decreto 25/2018). En Ibiza hay mucha vigilancia: fondea solo sobre arena.',regUrl:'https://www.caib.es/sites/cuidamposidonia/es/normativa_daaplicacia_als_camps_de_boyes_regulats',
  an:exA([['Cala Vadella',4,'N,NE,E,SE','cala','Protegida de casi todas las direcciones salvo oeste fuerte; fondo de algas, roca y arena; muy concurrida',1],['Cala Bassa',2,'NE,E,SE','cala','Recibe viento del noroeste aunque es resguardada; fondea en el extremo norte (≈10 m), lejos del beach club; arena y algas',1],['Cala Conta (Comte)',2.5,'NE,E,SE','cala','Abierta al oeste; arena limpia; muy concurrida',1],['Cala Salada / Saladeta',3,'N,NE,E','cala','Expuesta al oeste; fondo de algas, roca y arena; cuidado con las rocas del lado norte de la bahía',1],['Cala Tarida',4,'N,NE,E,SE','cala','Urbanizada, con restaurantes; abierta al oeste'],['Cala d’Hort',6,'N,NE,E','cala','Frente a Es Vedrà; fondo de arena; las guías no coinciden en su orientación: confirma con la carta'],['Cala Llentrisca',7,'N,NE,NW','cala','Salvaje, bajo Cap Llentrisca; abierta al sur'],['Cala Jondal',8,'N,NE,NW','cala','Abierta al sur; bahía amplia; muy concurrida en verano',1],['Port Roig',8,'N,NE,E,S,SW,W,NW','cala','Muy protegida: solo le entra viento del sureste; llena en julio y agosto',1],['Playa de Ses Salines (boyas)',12,'N,NW,W','boyas','Parque Natural: campo de boyas regulado, reservar'],['Benirràs',10,'S,SW,W,NW','cala','Abierta al nordeste; mejor el lado norte de la cala, que frena el viento del norte',1],['Cala Xarraca',13,'S,SE,SW,W','cala','Expuesta a norte y nordeste; arena y rocas; posidonia en la costa: no fondear sobre ella',1],['Portinatx / Cala Xuclar',14,'S,SE,SW,E,W','cala','Protegida de todas las direcciones salvo el norte; cuesta encontrar sitio sin posidonia',1],['Sant Antoni (bahía/puerto)',0,'N,NE,E,SE','puerto','Plan B: amarre en puerto'],['Cala Molí',4,'NE,E,SE','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Cala Corral',4,'N,NE,E,SE','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Es Calonas',4,'N,NE,E,SE','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Port des Torrent',4,'S,SE,SW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[4,6]]])},
 {id:'FOR',n:'Formentera',sub:'S’Espalmador · Cala Saona',hub:'FOR',reg:'S’Espalmador, Illetes y Caló de s’Oli: campos de boyas regulados (reserva). Prohibido fondear sobre posidonia.',regUrl:'https://www.caib.es/sites/cuidamposidonia/es/normativa_daaplicacia_als_camps_de_boyes_regulats',
  an:exA([['S’Espalmador (bahía de s’Alga, boyas)',3,'N,NE,E,SE','boyas','Campo de boyas regulado: reservar; vulnerable al suroeste y oeste (entra oleaje en la laguna)',1],['Illetes (lado oeste de Es Trucadors)',4,'E,NE,SE','cala','Expuesto a oeste, noroeste y norte: dormir solo sin mar de poniente; arena con zonas de posidonia, buen agarre a 4–8 m',1],['Platja de Llevant (lado este)',5,'W,NW,SW','cala','Poco fondo; protegida con viento del oeste'],['Cala Saona',9,'N,NE,E,SE','cala','Muy vulnerable a oeste y suroeste; arena fina con buen agarre (5–9 m); ideal con vientos de levante',1],['Caló de s’Oli (boyas)',10,'S,SE,SW,E','boyas','Campo de boyas regulado: reservar; algo expuesto: mejor fondear frente a la playa al norte del puerto; orientación por validar'],['Platja de Migjorn',12,'N,NE,NW','cala','Expuesto a sur y suroeste; agarre variable (canales de arena entre roca y posidonia): comprueba que el ancla agarra en arena',1],['La Savina (puerto)',3,'N,NE,E,SE,S,SW','puerto','Plan B: amarre en puerto'],['Cala Savina',3,'E,SE,S,SW,W','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Racó d’es Pujols',4,'E,SE,S,SW,W','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta']])},
 {id:'SOL',n:'Sóller',sub:'Costa norte de Mallorca',hub:'SOL',reg:'Campo de boyas en estudio en Sóller y Pollença; no fondear sobre posidonia.',regUrl:'https://www.yacht.de/en/travel-and-charter/spain-and-portugal/balearic-islands-mallorca-tightens-controls-on-anchoring/',
  an:exA([['Port de Sóller (bahía)',1,'S,SE,SW,E,W','cala','Bien protegida en general, pero insostenible con noroestes fuertes (entonces, puerto); fondo irregular: asegura el ancla',1],['Marina Port de Sóller',1.5,'S,SE,SW,E,W,NE','puerto','Plan B: reservar amarre'],['Platja d’en Repic (en la bahía)',1,'S,SE,SW,E,W','cala','Arena; dentro de la bahía, abierta al norte'],['Cala Deià',5,'S,SE,SW,E','dia','Costa norte, solo de día y con buen tiempo; mal con tramuntana; orientación por validar'],['Cala sa Foradada',7,'NE,E,SE,S','dia','Parada para comer: el agarre generalmente no es bueno; costa noroeste, mala con oeste/noroeste',1],['Cala Tuent',5,'S,SE,SW,E','dia','Solo de día y con buen tiempo: abierta al norte, sin servicios'],['Sa Calobra / Torrent de Pareis',6,'S,SE,SW,E','dia','Abierta al norte: sal ante cualquier indicio de viento del norte (refugio: Port de Sóller); se ancla a unos 10 m; Torrent de Pareis es zona protegida',1],['Port de Valldemossa',7,'S,SE,SW,E','dia','Solo de día y con buen tiempo: costa norte, aguas profundas, abierto al norte/noroeste'],['Port des Canonge',9,'S,SE,SW,E','dia','Solo de día y con buen tiempo: costa norte, abierta al norte/noroeste'],['Port de Banyalbufar',10,'S,SE,SW,E','dia','Solo de día y con buen tiempo: costa norte, abierta al norte/noroeste']])},
 {id:'POL',n:'Formentor / Pollença',sub:'Norte de Mallorca',hub:'POL',reg:'Pollença: campo de boyas previsto. No fondear sobre posidonia (Formentor es zona sensible).',regUrl:'https://www.caib.es/sites/cuidamposidonia/es/normativa_daaplicacia_als_camps_de_boyes_regulats',
  an:exA([['Bahía de Pollença (Pine Walk)',2,'W,SW,S,NW','cala','Bahía abierta al este: intenable con levante; en verano entra viento fuerte del norte a mediodía y se calma al atardecer',1],['Cala Figuera (Formentor)',5,'W,SW,S,NW','cala','Abierta al nordeste'],['Cala Sant Vicenç (Molins, Barques, Clara)',6,'S,SW,SE','cala','Abiertas al norte: con tramuntana el mar se pone bravo; arena fina, guijarros y roca'],['Playa de Formentor (Pi de la Posada)',4,'W,SW,S,NW','cala','Abierta al este; en temporada alta el fondeo está prohibido y hay boyas (reservar)'],['Cala Murta',6,'W,SW,S,NW','cala','Arena y grava, sin servicios; orientación por validar con la carta'],['Cala Bóquer',3,'S,SW,W','cala','Guijarros gruesos, sin servicios; cala pequeña expuesta al norte/este'],['Coll Baix',9,'W,NW,SW,N','cala','Lado de Alcúdia; guijarros y grava fina, aislada; abierta al este'],['Port de Pollença (marina)',2,'W,SW,S,NW,NE','puerto','Plan B: reservar amarre; protegido de NE por la punta de l’Avanzada; la bahía está abierta al este',1],['Racó del Xot',5,'W,SW,S,NW','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Les Fonts Salades',5,'W,SW,S,NW','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Cala en Gossalba',5,'N,NE,NW','cala','Fondo rocoso: ancla solo sobre arena. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[5,10]]])},
 {id:'CIU',n:'Ciutadella',sub:'Menorca oeste · calas del sur',hub:'CIU',stage:'POL',reg:'Menorca: no fondear sobre posidonia. Las calas del sur son buenas con tramuntana (norte) y malas con vientos del sur.',regUrl:'https://www.caib.es/sites/cuidamposidonia/es/normativa_daaplicacia_als_camps_de_boyes_regulats',
  an:exA([['Cala Macarella / Macarelleta',8,'N,NE,NW','cala','Muy concurrida; fondo con posidonia: ancla solo sobre arena o usa boya'],['Cala Turqueta',9,'N,NE,NW','cala','Aguas turquesas; arena y posidonia: cuidado; llena a las 10 h'],['Cala Santandria',3,'N,NE,E,NW','cala','Abierta al suroeste'],['Cala en Bosc',9,'N,NE,NW,W','cala',''],['Son Saura (Es Banyuls / Bellavista)',8,'N,NE,NW','cala','Playa virgen, agua poco profunda; sin servicios'],['Cala Galdana',11,'N,NE,E,NW','cala','Protegida de N, NE, E y NO (confirmado por Rafael); abierta al sur, suroeste y oeste: hay que salir si entra un suroeste constante',1],['Cala Mitjana',12,'N,NE,NW','cala','Cala del sur, buena con tramuntana'],['Cala Escorxada',13,'N,NE,NW','cala','Arena blanca, agua cristalina; a pie son 1 h desde Santo Tomás'],['Puerto de Ciutadella',1,'N,NE,E,SE,S','puerto','Mejor amarrar en el muelle: el fondeadero de fuera suele balancear; entrada estrecha, mal con mar del oeste/noroeste; ojo a la rissaga',1],['Cala Trebalúger',13,'N,NE,NW','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Cala Fustam',13,'N,NE,NW','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Cala des Talaier',9,'N,NE,NW','cala','Calculado con el trazado de costa (OpenStreetMap) y criterio prudente; por validar con la carta'],['Cala Parejals',9,'N,NE,NW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[6,8]]])},
 {id:'FORN',n:'Fornells (Menorca)',sub:'Menorca norte',hub:'FORN',stage:'POL',reg:'Bahía de Fornells: posidonia sensible, no fondear sobre ella.',regUrl:'https://www.caib.es/sites/cuidamposidonia/es/normativa_daaplicacia_als_camps_de_boyes_regulats',
  an:exA([['Bahía de Fornells (es Vivers)',4,'S,SE,SW,E,W,NE,NW','cala','Muy abrigada una vez dentro; la entrada es mala con temporal del norte; arena con buen agarre (cuida la posidonia)',1],['Cala Pregonda',7,'S,SE,SW,E','cala','Expuesta al norte; caben 5–8 barcos en 6–7 m de arena; llena de día y tranquila de noche',1],['Playa de Cavalleria',5,'S,SE,SW','cala','Arena rojiza, junto al faro; abierta al norte'],['Fornells (puerto)',4,'S,SE,SW,E,W,NE,NW','puerto','Plan B: amarre'],['Algaiarens / La Vall',12,'SE,S,SW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[6,9]],['Arenal d’en Castell',7.5,'SE,S,SW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[5,10]]])},
 {id:'MAH',n:'Mahón (Menorca)',sub:'Menorca este',hub:'MAH',stage:'POL',reg:'Puerto natural de Mahón: refugio con casi cualquier tiempo; reserva de amarre en temporada.',regUrl:'https://www.caib.es/sites/cuidamposidonia/es/normativa_daaplicacia_als_camps_de_boyes_regulats',
  an:exA([['Cala Teulera / Cala Fonduco (dentro del puerto)',3,'N,NE,E,SE,S,SW,W,NW','cala','Protegido de todas las direcciones; muy lleno de mayo a septiembre y a veces piden salir si el puerto tiene huecos',1],['Illa del Rei / Lazareto',3,'N,NE,NW,W,SW','cala',''],['Puerto de Mahón (marina)',3,'N,NE,NW,W,SW,S','puerto','Plan B: reservar amarre'],['Cala Mesquida',9,'S,SW,W','cala','Abierta al este/norte'],['Cala Presili',8,'S,SW,W','cala','Dentro del Parque Natural s\'Albufera des Grau; abierta al norte/este'],['Cala Galdana (costa sur)',22,'N,NE,E,NW','cala','Lejos: solo con tiempo muy estable; protegida de N, NE, E y NO'],['Cala Binibèquer',8,'N,NE,NW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[6,9]],['Cales Coves',11,'N,NE,NW','cala','Espacio limitado. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[5,5]],['Es Grau',6.5,'W,NW','cala','Bueno de día. Valoración y profundidad aportadas por Rafael; por validar con la carta',0,[5,5]]])}
];
var EX_STAGE={id:'POL',n:'Pollença / Formentor'};
var EX={dest:'CAB',dias:4,ini:null,fc:null,st:'idle',msg:'',dep:8};

/* ---------- utilidades ---------- */
function exD(id){for(var i=0;i<EX_DEST.length;i++)if(EX_DEST[i].id===id)return EX_DEST[i]}
function exNmd(a,b){var R=3440.065,r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)*Math.sin(dg/2);return 2*R*Math.asin(Math.sqrt(x))}
function exBrg(a,b){var r=Math.PI/180,y=Math.sin((b[1]-a[1])*r)*Math.cos(b[0]*r),x=Math.cos(a[0]*r)*Math.sin(b[0]*r)-Math.sin(a[0]*r)*Math.cos(b[0]*r)*Math.cos((b[1]-a[1])*r);return (Math.atan2(y,x)/r+360)%360}
function exBft(kn){return kn<1?0:kn<4?1:kn<7?2:kn<11?3:kn<17?4:kn<22?5:kn<28?6:kn<34?7:8}
function exKn(bft){return [0,2,5,8.5,13.5,19,24.5,30.5,36][Math.max(0,Math.min(8,bft))]}
function exDir8(deg){return EX_DIRS[Math.round(((deg%360)+360)%360/45)%8]}
function exRel(from,course){var d=Math.abs(((from-course+540)%360)-180);return d<45?'proa':(d>135?'popa':'través')}
function exF1(x){return (Math.round(x*10)/10).toFixed(1).replace('.',',')}
function exSem(b,g,o,larga){
  var oN=larga?2.0:2.5, oP=larga?1.5:2.0;
  if(b>=4||o>=oN)return 2; if((b===3&&g>=4)||o>oP||g>=6)return 1; return 0}
function exNota(b,g,o){var n=10-1.5*Math.max(0,b-2)-3*Math.max(0,o-0.5)-0.7*Math.max(0,g-b);return Math.max(0,Math.min(10,Math.round(n*10)/10))}
var EX_K=['s','p','n'], EX_T=['Salir','Precaución','No salir'];
function exProt(an,dir){var i=EX_DIRS.indexOf(dir);if(an.p.indexOf(dir)>-1)return 10;if(an.p.indexOf(EX_DIRS[(i+1)%8])>-1||an.p.indexOf(EX_DIRS[(i+7)%8])>-1)return 6;return 0}
function exDistPts(nm){return nm<=2?10:nm<=4?7:nm<=7?4:1}

/* puesta y salida de sol en Palma (aprox., en minutos desde medianoche, hora local) */
function exSun(y,m,d){
  var n=Math.round((Date.UTC(y,m-1,d)-Date.UTC(y,0,0))/864e5),r=Math.PI/180,gam=2*Math.PI/365*(n-1);
  var eot=229.18*(0.000075+0.001868*Math.cos(gam)-0.032077*Math.sin(gam)-0.014615*Math.cos(2*gam)-0.040849*Math.sin(2*gam));
  var dec=0.006918-0.399912*Math.cos(gam)+0.070257*Math.sin(gam)-0.006758*Math.cos(2*gam)+0.000907*Math.sin(2*gam)-0.002697*Math.cos(3*gam)+0.00148*Math.sin(3*gam);
  var lat=39.55*r,ch=(Math.cos(90.833*r)-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec)),h=Math.acos(Math.max(-1,Math.min(1,ch)))/r;
  function ud(yy,mo){var t=new Date(Date.UTC(yy,mo+1,0));return t.getUTCDate()-t.getUTCDay()}
  var off=(Date.UTC(y,m-1,d)>=Date.UTC(y,2,ud(y,2))&&Date.UTC(y,m-1,d)<Date.UTC(y,9,ud(y,9)))?120:60;
  var noon=720-4*2.4-eot;return {rise:Math.round(noon-4*h+off),set:Math.round(noon+4*h+off)}}
function exHm(min){min=Math.round(min);return ('0'+Math.floor(min/60)).slice(-2)+':'+('0'+(min%60)).slice(-2)}
function exDate(i){var f=EX.fc;var p=f.date0.split('-'),t=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]+i));return {y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),w:t.getUTCDay()}}
function exDL(i){var t=exDate(i);return EX_DAYS[t.w]+' '+t.d+' '+EX_MES[t.m-1]}
function exDS(i){var t=exDate(i);return t.d+'/'+t.m}

/* ---------- previsión: Open-Meteo, con el parte como plan B ---------- */
function exIds(){return Object.keys(EX_P)}
function exFetchJson(url,ms){return new Promise(function(res,rej){var done=false,tm=setTimeout(function(){if(!done){done=true;rej(new Error('tiempo'))}},ms||15000);
  fetch(url).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()}).then(function(j){if(!done){done=true;clearTimeout(tm);res(j)}}).catch(function(e){if(!done){done=true;clearTimeout(tm);rej(e)}})})}
function exLoad(){
  if(EX.st==='loading'||EX.st==='ok'||EX.st==='parte')return;
  EX.st='loading';
  var ids=exIds(),la=ids.map(function(k){return EX_P[k][0]}).join(','),lo=ids.map(function(k){return EX_P[k][1]}).join(',');
  var u1='https://api.open-meteo.com/v1/forecast?latitude='+la+'&longitude='+lo+'&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m&wind_speed_unit=kn&timezone=Europe%2FMadrid&forecast_days=16';
  var u2='https://marine-api.open-meteo.com/v1/marine?latitude='+la+'&longitude='+lo+'&hourly=wave_height,wave_direction,wave_period&timezone=Europe%2FMadrid&forecast_days=16&cell_selection=sea';
  Promise.all([exFetchJson(u1),exFetchJson(u2).catch(function(){return null})]).then(function(r){
    var w=[].concat(r[0]),m=r[1]?[].concat(r[1]):null,pts={},n=0;
    ids.forEach(function(k,i){var h=w[i]&&w[i].hourly;if(!h)return;var hm=m&&m[i]&&m[i].hourly||{};
      pts[k]={t:h.time,ws:h.wind_speed_10m,wg:h.wind_gusts_10m,wd:h.wind_direction_10m,hs:hm.wave_height||null,hd:hm.wave_direction||null,hp:hm.wave_period||null};n++});
    if(n<ids.length)throw new Error('faltan puntos');
    var t0=pts[ids[0]].t[0];EX.fc={pts:pts,date0:t0.slice(0,10),nd:Math.floor(pts[ids[0]].t.length/24),src:'api',marine:!!m,upd:new Date()};
    EX.st='ok';exMmLoad();exRedo()}).catch(function(e){exParte(String(e&&e.message||e))})}
function exParte(why){
  /* plan B: valores diarios del parte para todos los puntos */
  try{
    var base={},fecha=String(D.parte_fecha||''),mm=fecha.toLowerCase().match(/(\d{1,2})\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\s+(\d{4})/);
    var meses=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    var d0=mm?mm[3]+'-'+('0'+(meses.indexOf(mm[2])+1)).slice(-2)+'-'+('0'+mm[1]).slice(-2):new Date().toISOString().slice(0,10);
    var nd=0,t=[],ws=[],wg=[],wd=[],hs=[],hd=[],hp=[];
    for(var i=1;i<=15;i++){
      var b=parseFloat(D['forecast_day'+i+'_beaufort']);if(isNaN(b))b=parseFloat(D['forecast_day'+i+'_bft']);
      var dir=D['forecast_day'+i+'_wind_dir'];if(isNaN(b)||!DIRS||DIRS[String(dir||'').toUpperCase()]===undefined)break;
      var g=parseFloat(D['forecast_day'+i+'_rafaga_bft']);if(isNaN(g)||g<b)g=b;var o=parseFloat(D['forecast_day'+i+'_olas_m']);if(isNaN(o))o=[0.2,0.3,0.4,0.7,1.2,1.8,2.5,3.2][Math.min(7,b)];
      for(var h=0;h<24;h++){t.push('');ws.push(exKn(b));wg.push(exKn(g)+3);wd.push(DIRS[String(dir).toUpperCase()]);hs.push(o);hd.push(DIRS[String(dir).toUpperCase()]);hp.push(5)}
      nd++}
    if(!nd)throw new Error('sin datos del parte');
    var pts={};exIds().forEach(function(k){pts[k]={t:t,ws:ws,wg:wg,wd:wd,hs:hs,hd:hd,hp:hp}});
    EX.fc={pts:pts,date0:d0,nd:nd,src:'parte',marine:true,upd:new Date(),why:why};EX.st='parte';
  }catch(e){EX.st='error';EX.msg=String(e.message||e)}
  exRedo()}
function exMmLoad(){if(EX.mm!==undefined)return;EX.mm=null;
  exFetchJson('prevision_multimodelo.json?v='+Date.now(),12000).then(function(j){EX.mm=(j&&j.puntos)?j:false;if(EX.mm)exRedo()}).catch(function(){EX.mm=false})}
function exMmHtml(x){try{
  if(!EX.mm||!EX.fc||EX.fc.src!=='api')return '';
  var t=exDate(x.day),k=t.y+'-'+('0'+t.m).slice(-2)+'-'+('0'+t.d).slice(-2);
  var id=(x.type==='estancia')?x.dest:(x.leg&&x.leg.b),P=EX.mm.puntos&&EX.mm.puntos[id];if(!P)return '';
  var d=null;P.dias.forEach(function(q){if(q.d===k)d=q});if(!d)return '';
  var s=[],n={ecmwf:'ECMWF',icon:'ICON',gfs:'GFS'};
  if(d.modelos)Object.keys(n).forEach(function(c){if(d.modelos[c]!=null)s.push(n[c]+' '+d.modelos[c])});
  var h='<div class="ex-row" style="opacity:.85">Otros modelos (viento máximo de día, en nudos): '+(s.join(' · ')||'sin datos')+'.';
  if(d.ens)h+=' De '+d.ens.n+' escenarios, el '+d.ens.p_4bft+' % da 4 Bft o más y el '+d.ens.p_5bft+' % da 5 Bft o más.';
  if(d.desacuerdo_kn>=6)h+=' <b>Los modelos no se ponen de acuerdo: tómalo con cautela.</b>';
  return h+'</div>'}catch(e){return ''}}
function exRedo(){if(typeof vista!=='undefined'&&vista==='excursion'&&typeof pintar==='function'){var y=window.pageYOffset;pintar();window.scrollTo(0,y)}}
function exAt(id,hourIdx){
  var p=EX.fc.pts[id],i=Math.max(0,Math.min(p.ws.length-1,Math.round(hourIdx)));
  var kn=+p.ws[i]||0,g=+p.wg[i]||kn,wd=+p.wd[i]||0,hsRaw=p.hs?p.hs[i]:null,est=false;
  var b=exBft(kn),gb=Math.max(b,exBft(g)),hs;
  if(hsRaw===null||hsRaw===undefined||isNaN(+hsRaw)){hs=[0.2,0.3,0.4,0.7,1.2,1.8,2.5,3.2][Math.min(7,b)];est=true}else hs=+hsRaw;
  var hd=(p.hd&&p.hd[i]!==null&&p.hd[i]!==undefined&&!isNaN(+p.hd[i]))?+p.hd[i]:wd;
  return {kn:kn,gkn:g,b:b,g:gb,wd:wd,hs:hs,hd:hd,hp:(p.hp&&+p.hp[i])||0,est:est}}

/* ---------- travesías ---------- */
function exRouteBetween(a,b){
  /* a,b: 'AND', 'POL' o destino. Recorre la ruta base (Menorca pasa por Formentor) */
  if(a==='AND')return EX_ROUTE[b].slice();
  if(b==='AND')return EX_ROUTE[a].slice().reverse();
  var dst=(a==='POL')?b:a,full=EX_ROUTE[dst],rest=full.slice(full.indexOf('FORM'));
  return (a==='POL')?['POL','POLe'].concat(rest):rest.slice().reverse().concat(['POLe','POL'])}
function exCum(route){var c=[EX_EXTRA_NM/2],tot=0;for(var i=1;i<route.length;i++){tot+=exNmd(EX_P[route[i-1]],EX_P[route[i]]);c.push(tot+EX_EXTRA_NM/2)}return {cum:c,total:tot+EX_EXTRA_NM}}
function exLeg(a,b,day,dep,nmOverride){
  var route=exRouteBetween(a,b),cu=exCum(route),nm=cu.total,hrs=nm/EX_KN,larga=nm>EX_LARGA;
  var pn=exDate(day),sun=exSun(pn.y,pn.m,pn.d),best=null;
  var hours=dep?[dep]:[7,8,9,10,11,12];
  hours.forEach(function(h0){
    var h=h0,arr=h+hrs,okLuz=(h*60>=sun.rise+20)&&(arr*60<=sun.set-30);
    var bm=0,gm=0,hm=0,heff=0,rows=[],worst=0,notaMin=10,relMax='';
    for(var k=0;k<route.length;k++){
      var t=h+(cu.cum[k]/EX_KN),w=exAt(route[k],day*24+t);
      var nx=route[k+1]||null,pv=route[k-1]||null,br=nx?exBrg(EX_P[route[k]],EX_P[nx]):exBrg(EX_P[pv],EX_P[route[k]]);
      var rel=exRel(w.hd,br),f=rel==='proa'?1.25:(rel==='popa'?0.95:1.1),he=w.hs*f;
      var cls=exSem(w.b,w.g,he,larga),n=exNota(w.b,w.g,he);
      rows.push({id:route[k],t:t,w:w,rel:rel,he:he,cls:cls,n:n,wrel:exRel(w.wd,br)});
      bm=Math.max(bm,w.b);gm=Math.max(gm,w.g);hm=Math.max(hm,w.hs);heff=Math.max(heff,he);worst=Math.max(worst,cls);notaMin=Math.min(notaMin,n)}
    var o={h:h,arr:arr,okLuz:okLuz,bm:bm,gm:gm,hm:hm,heff:heff,rows:rows,cls:worst,nota:notaMin};
    var sc=(okLuz?0:5)*100+worst*10+(10-notaMin)/10;o.sc=sc;
    if(!best||o.sc<best.sc)best=o});
  if(!best.okLuz)best.cls=2;best.nm=nm;best.larga=larga;best.a=a;best.b=b;best.day=day;best.sun=sun;best.route=route;
  return best}

/* ---------- noche en fondeadero ---------- */
function exNight(hubId,stageOrDest,day){
  var hub=exD(stageOrDest)||{an:[],hub:hubId},base=day*24+20,mx=null,dirs=[];
  var hubPt=hubId;
  for(var h=0;h<=12;h++){var w=exAt(hubPt,base+h);if(!mx||w.kn>mx.kn)mx=w;}
  var w20=exAt(hubPt,base),w06=exAt(hubPt,base+10);
  [w20.wd,mx.wd,w06.wd].forEach(function(d){var k=exDir8(d);if(dirs.indexOf(k)<0)dirs.push(k)});
  var hsMax=0,bMax=0;for(var h2=0;h2<=12;h2++){var ww=exAt(hubPt,base+h2);hsMax=Math.max(hsMax,ww.hs);bMax=Math.max(bMax,ww.b)}
  var list=hub.an.map(function(an){
    var prot=Math.min.apply(null,dirs.map(function(d){return exProt(an,d)})),sh=prot/10;
    var bE=Math.round(bMax*(1-0.5*sh)),oE=hsMax*(1-0.6*sh);
    var fk=(oE>EX_FON_MAX||bE>=5)?2:((oE>EX_FON_OK||bE>=4)?1:0);
    var nota=Math.round((0.7*prot+0.3*exDistPts(an.nm))*10)/10;
    var fo=exFondo(an.fd),pn=(fo&&fo.lv<3?fo.lv:0)+(an.pen?an.pen[0]:0),ex=an.no||(fo&&fo.lv===3)?(an.no||fo.t):'';
    return {an:an,prot:prot,nota:nota,rank:nota-(an.v?0:1)-pn,bE:bE,oE:oE,fk:fk,fo:fo,ex:ex}});
  var descartadas=list.filter(function(x){return x.ex});list=list.filter(function(x){return !x.ex});
  var dayOnly=list.filter(function(x){return x.an.t==='dia'});list=list.filter(function(x){return x.an.t!=='dia'});
  var puertos=list.filter(function(x){return x.an.t==='puerto'}),otros=list.filter(function(x){return x.an.t!=='puerto'&&x.prot>0});
  otros.sort(function(a,b){return a.fk-b.fk||b.rank-a.rank});
  puertos.sort(function(a,b){return b.nota-a.nota});
  var best=otros[0]||null,fb=false;
  if(!best||best.fk===2){best=puertos[0]||best;fb=true}
  return {list:otros.concat(puertos),best:best,dirs:dirs,bMax:bMax,hsMax:hsMax,fallback:fb,mx:mx,dayOnly:dayOnly,descartadas:descartadas}}

/* ---------- plan completo ---------- */
function exPlan(destId,N,s,opt){
  var d=exD(destId),days=[],worst=0,notaMin=10,nm=0,idaE=opt.ida==='escala',vueE=opt.vuelta==='escala';
  var idaDays=idaE?2:1,vueDays=vueE?2:1,stays=N-idaDays-vueDays;
  if(stays<1)return null;
  var i=s,legs=[];
  function add(type,o){days.push(o);o.type=type;if(o.cls!==undefined)worst=Math.max(worst,o.cls);if(o.nota!==undefined)notaMin=Math.min(notaMin,o.nota);if(o.leg)nm+=o.leg.nm}
  if(idaE){var L1=exLeg('AND','POL',i);add('ida',{day:i,leg:L1,cls:L1.cls,nota:L1.nota,night:exNight('POL','POL',i),dest:'POL'});i++}
  var L2=exLeg(idaE?'POL':'AND',destId,i);add('ida',{day:i,leg:L2,cls:L2.cls,nota:L2.nota,night:exNight(d.hub,destId,i),dest:destId});i++;
  for(var k=0;k<stays;k++){var nt=exNight(d.hub,destId,i),dd=exDayMeteo(d.hub,i);var cl=(nt.best&&nt.best.fk===0)?0:((nt.best&&nt.best.fk===1)?1:2);
    add('estancia',{day:i,night:nt,met:dd,cls:cl,nota:nt.best?Math.max(0,10-3*nt.best.fk-(nt.fallback?1:0)):0,dest:destId});i++}
  if(vueE){var L3=exLeg(destId,'POL',i);add('vuelta',{day:i,leg:L3,cls:L3.cls,nota:L3.nota,night:exNight('POL','POL',i),dest:'POL'});i++}
  var L4=exLeg(vueE?'POL':destId,'AND',i);add('vuelta',{day:i,leg:L4,cls:L4.cls,nota:L4.nota,dest:'AND'});
  var retCls=days[days.length-1].cls,margen=null;
  if(i+1<EX.fc.nd){var Lx=exLeg(vueE?'POL':destId,'AND',i+1);margen=Lx.cls}
  var fuel=Math.round(nm*EX_LNM+stays*8*EX_LNM),pr=parseFloat(D.gasoil_price)||1.85;
  var clsNoches=0;days.forEach(function(x){if(x.night&&x.night.best){var c=x.night.best.fk;if(x.night.fallback)c=Math.max(c,1);clsNoches=Math.max(clsNoches,c)}});
  worst=Math.max(worst,clsNoches);
  return {dest:destId,N:N,s:s,opt:opt,days:days,cls:worst,nota:Math.round(notaMin*10)/10,nm:Math.round(nm),fuel:fuel,cost:Math.round(fuel*pr),retCls:retCls,margen:margen,stays:stays}}
function exDayMeteo(hubId,day){var mx=0,gm=0,hm=0,dirs={};for(var h=9;h<=19;h++){var w=exAt(hubId,day*24+h);mx=Math.max(mx,w.b);gm=Math.max(gm,w.g);hm=Math.max(hm,w.hs);var k=exDir8(w.wd);dirs[k]=(dirs[k]||0)+1}
  var dom='N',c=0;for(var k2 in dirs)if(dirs[k2]>c){c=dirs[k2];dom=k2}return {b:mx,g:gm,hs:hm,dir:dom}}
function exBestPlan(destId,N,s){
  var d=exD(destId),opts=[{ida:'directo',vuelta:'directo'}];
  if(d.stage){opts.push({ida:'escala',vuelta:'directo'});opts.push({ida:'directo',vuelta:'escala'});opts.push({ida:'escala',vuelta:'escala'})}
  var best=null;
  opts.forEach(function(o){var p=exPlan(destId,N,s,o);if(!p)return;p.sc=p.cls*100+(10-p.nota)+(o.ida==='escala'?0.5:0)+(o.vuelta==='escala'?0.5:0);if(!best||p.sc<best.sc)best=p});
  return best}
function exCache(){var k=EX.dias+'|'+EX.fc.date0+'|'+EX.fc.src+'|'+EX.fc.nd;if(!EX._c||EX._ck!==k){EX._c={};EX._ck=k}return EX._c}
function exGet(destId,N,s){var c=exCache(),k=destId+'|'+s;if(!(k in c)){try{c[k]=exBestPlan(destId,N,s)}catch(e){c[k]=null}}return c[k]}

/* ---------- pantalla ---------- */
function exRegBadge(d){return '<div class="ex-warn k-p">'+esc(d.reg)+(d.regUrl?' <a href="'+d.regUrl+'" target="_blank" rel="noopener">Normativa</a>':'')+'</div>'}
function exAnHtml(x,top){
  var fk=(x.an.t==='puerto')?['Puerto: reserva tu amarre','Puerto: reserva tu amarre','Puerto: reserva tu amarre'][x.fk]:['Se puede fondear','Fondeo incómodo','No fondear'][x.fk],fc=(x.an.t==='puerto')?'s':['s','p','n'][x.fk],tipo={cala:'Cala',boyas:'Boya (reservar)',puerto:'Puerto (reservar)',dia:'Solo de día'}[x.an.t];
  return '<div class="ex-an"><div class="n"><b>'+esc(x.an.n)+'</b><span class="sc">'+exF1(x.nota)+'<small>/10</small></span></div><div class="ex-m">'+tipo+' · a '+exF1(x.an.nm)+' nm del punto de referencia'+(x.an.nota?' · '+esc(x.an.nota):'')+'</div><div class="ex-m">'+(x.an.v?'Abrigo contrastado con guías de navegación':'Abrigo estimado: por validar')+'</div>'+(x.an.t==='puerto'?'':(x.fo?'<div class="ex-m"><b>Fondo orientativo '+x.fo.rng+' m</b>: '+x.fo.e+' '+esc(x.fo.t)+' · dato aportado por Rafael, sin contrastar con carta; mide con la sonda (mínimo '+exF1(EX_FONDO_MIN)+' m, por debajo PELIGRO)</div>':'<div class="ex-m"><b>Fondo mínimo '+exF1(EX_FONDO_MIN)+' m</b>: profundidad sin datos; mide con la sonda, por debajo <b>PELIGRO</b>, no fondees'+(/poco fondo|poco profunda/i.test(x.an.nota)?' · <b>ojo: aquí hay poco fondo</b>':'')+'</div>'))+(x.an.pen?'<div class="ex-m">🟠 '+esc(x.an.pen[1])+'</div>':'')+'<span class="ex-fon k-'+fc+'">'+fk+' · olas ≈ '+exF1(x.oE)+' m · viento ≈ '+x.bE+' Bft</span></div>'}
function exNightHtml(nt,dest,label,compact){
  if(!nt||!nt.best)return '<div class="ex-night"><h4>Noche</h4><div class="ex-row">Sin fondeadero evaluable.</div></div>';
  var h='<div class="ex-night"><h4>'+label+' · viento de la noche del '+nt.dirs.map(function(x){return EX_NOM[x]}).join(' / ')+' hasta '+nt.bMax+' Bft, olas hasta '+exF1(nt.hsMax)+' m</h4>';
  if(nt.fallback)h+='<div class="ex-warn k-p">Ninguna cala o boya aguanta bien esa noche. Mejor dormir en puerto (reservar con tiempo).</div>';
  var top=nt.list.filter(function(x){return nt.fallback?true:true}).slice(0,3);
  if(nt.best&&top.indexOf(nt.best)<0)top.unshift(nt.best);
  var shown=[nt.best].concat(nt.list.filter(function(x){return x!==nt.best}).slice(0,(compact&&nt.best.fk===0&&!nt.fallback)?0:2));
  shown.forEach(function(x,i){h+=(i===0?'<div class="ex-row"><b>Recomendado</b></div>':'')+exAnHtml(x)});
  if(nt.dayOnly&&nt.dayOnly.length)h+='<div class="ex-row ex-m"><b>Solo para el día, no para dormir:</b> '+nt.dayOnly.map(function(x){return esc(x.an.n)}).join(', ')+'.</div>';
  if(nt.descartadas&&nt.descartadas.length)h+='<div class="ex-row ex-m"><b>No recomendadas para el Halcón:</b> '+nt.descartadas.map(function(x){return esc(x.an.n)+' ('+esc(x.ex)+')'}).join('; ')+'.</div>';
  return h+'</div>'}
function exLegHtml(l,ida){
  var A={AND:'Port d’Andratx',POL:'Pollença / Formentor'};function nm(x){return A[x]||(exD(x)?exD(x).n:x)}
  var r0=l.rows[0],r1=l.rows[l.rows.length-1],mx=l.rows.reduce(function(a,b){return b.n<a.n?b:a},l.rows[0]);
  var cr=l.rows.some(function(x){return x.rel==='proa'&&x.w.hs>=0.8})?'mar de proa en algún tramo':(l.rows.some(function(x){return x.rel==='través'&&x.w.hs>=1.0})?'mar de través (balanceo)':'mar de popa o suave');
  var h='<div class="ex-row"><b>Salida '+exHm(l.h*60)+' → llegada ≈ '+exHm(l.arr*60)+'</b> · '+Math.round(l.nm)+' nm · '+exF1(l.nm/EX_KN)+' h · ≈ '+Math.round(l.nm*EX_LNM)+' L</div>';
  h+='<div class="ex-row">En la salida: <b>'+r0.w.b+' Bft</b> del '+EX_NOM[exDir8(r0.w.wd)]+', olas '+exF1(r0.w.hs)+' m. En el destino: <b>'+r1.w.b+' Bft</b> del '+EX_NOM[exDir8(r1.w.wd)]+', olas '+exF1(r1.w.hs)+' m.</div>';
  h+='<div class="ex-row">Durante la travesía: viento máximo <b>'+l.bm+' Bft</b> (rachas '+l.gm+'), olas hasta <b>'+exF1(l.hm)+' m</b> (efectivas '+exF1(l.heff)+' m); '+cr+'. Tramo más duro: '+esc(exPointName(mx.id))+' a las '+exHm(mx.t*60)+'.</div>';
  if(!l.okLuz)h+='<div class="ex-warn k-n">Con la luz de ese día no llegas de día (amanece '+exHm(l.sun.rise)+', anochece '+exHm(l.sun.set)+'). Parte antes, haz escala o cambia de fecha.</div>';
  else h+='<div class="ex-row ex-m">Sol: sale '+exHm(l.sun.rise)+' · se pone '+exHm(l.sun.set)+'.'+(l.larga?' Travesía larga: límites de olas más estrictos.':'')+'</div>';
  return h}
function exPointName(id){var n={AND:'salida de Andratx',SW1:'cabo de Cala Figuera',SB:'sur de Cap Blanc',CAB:'Cabrera',TRE:'Es Trenc',IB1:'canal Mallorca–Ibiza',IBZ:'oeste de Ibiza',FM1:'canal',FM2:'este de Ibiza',FOR:'Formentera',N1:'oeste de Dragonera',N2:'Banyalbufar',N3:'Deià',SOL:'Sóller',N4:'Sa Calobra',N5:'norte de Formentor',FORM:'cabo Formentor',POLe:'entrada de Pollença',POL:'Pollença',CIm:'canal de Menorca',CIU:'Ciutadella',FNm:'canal de Menorca',FORN:'Fornells',MAb:'norte de Menorca',MAc:'este de Menorca',MAH:'Mahón'};return n[id]||id}
function exDayHtml(x,p,idx){
  var kk=EX_K[x.cls],A={AND:'Port d’Andratx',POL:'Pollença / Formentor'};function nm(i){return A[i]||(exD(i)?exD(i).n:i)}
  var h='<div class="ex-day k-'+kk+'"><div class="ex-dh"><div><div class="ex-dt">Día '+(idx+1)+' · '+exDL(x.day)+'</div>'+(window.hxFiab?'<div class="fbw" style="margin-top:4px">'+hxFiab(x.day,EX.fc.src!=='api')+'</div>':'');
  if(x.type==='estancia'){h+='<div class="ex-ds">Estancia en '+esc(exD(p.dest).n)+'</div></div><span class="ex-tag">'+(x.cls===2?'Mal fondeo':(x.met.b>=4?'Día de viento':(x.cls===1?'Con cuidado':'Tranquilo')))+'</span></div>';
    h+='<div class="ex-row">Viento de día: <b>hasta '+x.met.b+' Bft</b> del '+EX_NOM[x.met.dir]+' (rachas '+x.met.g+'), olas '+exF1(x.met.hs)+' m. '+(x.met.b>=4?'Día de viento: quédate fondeado o en puerto.':'Buen día para bañarte y moverte entre calas cercanas.')+'</div>';
    h+=exNightHtml(x.night,x.dest,'Noche',true)}
  else{h+='<div class="ex-ds">Travesía '+esc(nm(x.leg.a))+' → '+esc(nm(x.leg.b))+'</div></div><span class="ex-tag">'+EX_T[x.cls]+' · '+exF1(x.nota)+'</span></div>'+exLegHtml(x.leg);
    if(x.night)h+=exNightHtml(x.night,x.dest,'Noche en '+(x.dest==='POL'?'Pollença / Formentor':esc(exD(x.dest).n)))}
  h+=exMmHtml(x);return h+'</div>'}

function exRender(){
  var h='<div class="v-pc v-excur"><div class="ex-wrap"><div class="ex-eb">HALCÓN · Puerto de Andratx</div><h1>Excursión de varios días</h1>';
  if(EX.st==='idle'){setTimeout(exLoad,0)}
  if(EX.st==='loading'||EX.st==='idle'){return h+'<p class="ex-src">Cargando la previsión de viento y olas de cada tramo…</p></div></div>'}
  if(EX.st==='error'){return h+'<div class="ex-warn k-n">No he podido cargar la previsión ('+esc(EX.msg)+'). Vuelve a intentarlo más tarde.</div></div></div>'}
  var fc=EX.fc,N=EX.dias,maxS=fc.nd-N;
  h+='<p class="ex-src">'+(fc.src==='api'?'<b>Previsión por puntos de la ruta</b> (Open-Meteo, viento y olas hora a hora) · actualizada '+('0'+fc.upd.getHours()).slice(-2)+':'+('0'+fc.upd.getMinutes()).slice(-2)+(fc.marine?'':' · sin datos de olas: estimadas por el viento'):'<b>Modo básico:</b> no se pudo cargar la previsión por puntos; uso los valores diarios del parte para todos los tramos (menos precisos).')+' A partir del día 8 la previsión es orientativa.</p>';
  /* controles */
  h+='<div class="ex-lbl">Destino</div><div class="ex-chips">'+EX_DEST.map(function(d){return '<button class="ex-chip'+(d.id===EX.dest?' on':'')+'" data-exd="'+d.id+'">'+esc(d.n)+'</button>'}).join('')+'</div>';
  h+='<div class="ex-lbl">Duración</div><div class="ex-chips">'+[3,4,5,6,7].map(function(n){return '<button class="ex-chip'+(n===N?' on':'')+'" data-exn="'+n+'">'+n+' días</button>'}).join('')+'</div>';
  /* mejores ventanas del destino elegido */
  var wins=[];for(var s=1;s<=maxS;s++){var p=exGet(EX.dest,N,s);if(p)wins.push(p)}
  var LIM=7,near=wins.filter(function(p){return p.s+N-1<=LIM}),pool=near.length?near:wins,ord=pool.slice().sort(function(a,b){return a.cls-b.cls||b.nota-a.nota||a.s-b.s});
  if(EX.ini===null||EX.ini<1||EX.ini>maxS||!exGet(EX.dest,N,EX.ini)){EX.ini=ord.length?ord[0].s:1}
  var sel=exGet(EX.dest,N,EX.ini),dd=exD(EX.dest);
  if(!ord.length){return h+'<div class="ex-warn k-p">No hay días suficientes de previsión para '+N+' días.</div></div></div>'}
  var b0=ord[0],kb=EX_K[b0.cls];
  h+='<div class="ex-best k-'+kb+'"><div class="t">'+(b0.cls===2?'Ninguna ventana buena':'Mejor salida')+' · '+esc(dd.n)+' · '+N+' días</div><div class="b">'+(b0.cls===2?'Ahora mismo no recomiendo ir':exDL(b0.s)+' → '+exDL(b0.s+N-1))+'</div><p>'+(b0.cls===2?'En los próximos '+(near.length?LIM:fc.nd)+' días no hay una combinación de ida, noches y vuelta que cumpla tus reglas. Prueba con otro destino o menos días.':'Nota '+exF1(b0.nota)+'/10 · '+EX_T[b0.cls].toLowerCase()+'. Vuelta el '+exDL(b0.s+N-1)+'.'+(b0.margen===0?' Si el regreso se complica, el día siguiente también es bueno.':(b0.margen===null?'':' Cuidado: el día siguiente al regreso no es bueno, no cuentes con margen.')))+'</p>'+(window.hxFiab?'<div class="fbw">'+hxFiab(b0.s+N-1,EX.fc.src!=='api')+'</div>':'')+'</div>';
  h+='<div class="ex-wins">'+ord.slice(0,3).map(function(p){return '<button class="ex-win k-'+EX_K[p.cls]+(p.s===EX.ini?' on':'')+'" data-exs="'+p.s+'"><b>'+exDL(p.s)+' → '+exDL(p.s+N-1)+'</b><span style="color:var(--c)">'+EX_T[p.cls]+' · '+exF1(p.nota)+'/10</span><br><span class="ex-m">'+p.nm+' nm · ≈ '+p.cost+' € de gasoil</span>'+(window.hxFiab?'<div class="fbw">'+hxFiab(p.s+N-1,EX.fc.src!=='api')+'</div>':'')+'</button>'}).join('')+'</div>'+(near.length&&near.length<wins.length?'<p class="ex-src">Solo propongo salidas con la vuelta dentro de '+LIM+' días, que es hasta donde la previsión es razonable. Las fechas más lejanas están en el mapa de abajo, con fiabilidad baja o muy baja.</p>':(near.length?'':'<p class="ex-src">Con '+N+' días, todas las salidas posibles vuelven pasados '+LIM+' días: la previsión es de fiabilidad baja o muy baja. Tómalo solo como idea.</p>'));
  /* mapa de ventanas */
  h+='<div class="ex-lbl">Mapa de ventanas para '+N+' días (día de salida)</div><div class="ex-map"><table><tr><th class="r"></th>';
  for(var c=1;c<=maxS;c++)h+='<th>'+EX_DAYS[exDate(c).w].slice(0,1).toUpperCase()+'<br>'+exDS(c).split('/')[0]+'</th>';
  h+='</tr>';
  EX_DEST.forEach(function(d){h+='<tr><th class="r">'+esc(d.n.split(' ')[0])+'</th>';for(var c2=1;c2<=maxS;c2++){var p2=exGet(d.id,N,c2);h+=p2?'<td><button class="ex-cell k-'+EX_K[p2.cls]+(d.id===EX.dest&&c2===EX.ini?' on':'')+(c2>7?' lej':'')+'" data-exd="'+d.id+'" data-exs="'+c2+'" title="'+esc(d.n)+' · '+exDL(c2)+' · fiabilidad '+['muy baja','baja','media','alta'][Math.max(0,(c2+N-1<=2?3:(c2+N-1<=4?2:(c2+N-1<=7?1:0)))-(fc.src!=='api'?1:0))]+'">'+(p2.cls===2?'✕':Math.round(p2.nota))+'</button></td>':'<td><button class="ex-cell gr" disabled>–</button></td>'}h+='</tr>'});
  h+='</table></div><div class="ex-leg"><span class="k-s"><i></i>Salir</span><span class="k-p"><i></i>Precaución</span><span class="k-n"><i></i>No salir</span><span>Número = nota de 0 a 10 · tenue = previsión lejana</span></div>';
  /* plan */
  if(!sel)return h+'</div></div>';
  h+='<div class="ex-lbl">Plan elegido · '+esc(dd.n)+' · salida '+exDL(sel.s)+'</div>';
  h+='<div class="ex-best k-'+EX_K[sel.cls]+'"><div class="t">'+EX_T[sel.cls]+' · nota '+exF1(sel.nota)+'/10</div><div class="b">'+exDL(sel.s)+' → '+exDL(sel.s+N-1)+'</div><p>'+(sel.opt.ida==='escala'||sel.opt.vuelta==='escala'?'Con escala en Pollença/Formentor ('+(sel.opt.ida==='escala'&&sel.opt.vuelta==='escala'?'ida y vuelta':(sel.opt.ida==='escala'?'a la ida':'a la vuelta'))+') para partir la travesía. ':'Travesía directa. ')+(sel.retCls===2?'El día de regreso sale mal: riesgo de quedarte allí.':(sel.retCls===1?'El día de regreso pide precaución.':'El día de regreso sale bien.'))+'</p>'+(window.hxFiab?'<div class="fbw">'+hxFiab(sel.s+N-1,EX.fc.src!=='api')+'</div>':'')+'</div>';
  h+='<div class="ex-sum"><div><span>Distancia</span><b>'+sel.nm+' nm</b></div><div><span>Gasoil</span><b>≈ '+sel.fuel+' L</b></div><div><span>Coste gasoil</span><b>≈ '+sel.cost+' €</b></div><div><span>Noches</span><b>'+(N-1)+'</b></div></div>';
  h+=exRegBadge(dd);
  sel.days.forEach(function(x,i){h+=exDayHtml(x,sel,i)});
  h+='<details class="ex-det"><summary>Cómo se calcula (reglas por validar)</summary><ul>'+
   '<li>Previsión de viento (nudos, rachas y dirección) y de olas (altura, dirección y periodo) hora a hora en '+Object.keys(EX_P).length+' puntos del recorrido, a la hora en que pasarías por cada uno ('+EX_KN+' nudos de crucero).</li>'+
   '<li>Semáforo como el del parte: 4 Bft o más u olas de 2,5 m o más, no salir; 3 Bft con rachas de 4, olas de más de 2 m o rachas de 6, precaución. En travesías de más de '+EX_LARGA+' nm los límites de olas bajan a 2,0 y 1,5 m.</li>'+
   '<li>Las olas de proa cuentan un 25 % más, las de través un 10 % más y las de popa un 5 % menos. La vuelta se calcula aparte, con el rumbo contrario.</li>'+
   '<li>Hora de salida: la mejor entre las 7 y las 12 h que permita llegar de día (media hora antes de anochecer).</li>'+
   '<li>Noches: se mira el viento y las olas entre las 20 y las 08 h en el destino; cada fondeadero puntúa 70 % abrigo y 30 % cercanía. Fondear: bien hasta '+exF1(EX_FON_OK)+' m de olas dentro de la cala, incómodo hasta '+exF1(EX_FON_MAX)+' m, y no por encima; 4 Bft ya es incómodo y 5 Bft no. Si ninguno vale, se propone puerto.</li>'+
   '<li>El plan es tan bueno como su peor día. Los destinos de Menorca prueban también la escala en Pollença/Formentor y eligen la mejor combinación.</li>'+
   '<li>Las propuestas de «mejor salida» y las tres ventanas solo incluyen salidas con la vuelta dentro de '+LIM+' días; el mapa enseña todas las fechas, las lejanas en tenue.</li>'+
   '<li>Fiabilidad (orientativa): alta hasta 2 días vista, media a 3–4, baja a 5–7 y muy baja más allá; se calcula con el último día de cada plan (la vuelta) y baja un nivel en modo básico. Cuando haya datos suficientes se añade el error medido contra la boya de Dragonera.</li>'+
   '<li>Fondo (regla de Rafael): menos de '+exF1(EX_FONDO_MIN)+' m, 🔴 descartada; de 2,5 a 3,5 m, 🟠 muy justo; de 3,5 a 5 m, 🟢 buena; de 5 a 10 m, 🟢 preferente; de 10 a 15 m, 🟡 aceptable (cadena y espacio de borneo); más de 15 m, 🟠 poco interesante. Se valora con el fondo medio de la zona de fondeo: si la parte baja baja de 3,5 m se avisa y, por debajo de 2,5 m, esa zona se descarta. Las profundidades salen de una tabla aportada por Rafael, sin contrastar con carta: mide siempre con la sonda. Las descartadas no se proponen.</li>'+
   '<li>Rutas y fondeaderos son aproximados y mis estimaciones de abrigo están por validar: confirma siempre con la carta, el plotter y una guía local antes de salir.</li></ul></details>';
  return h+'</div></div>'}
function renderExcursion(){try{return exRender()}catch(e){return '<div class="v-pc v-excur"><div class="ex-wrap"><div class="ex-warn k-n">Error en la excursión: '+esc(String(e.message||e))+'</div></div></div>'}}

document.getElementById('app').addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-exd],[data-exn],[data-exs]');if(!b||typeof vista==='undefined'||vista!=='excursion')return;
  if(b.dataset.exd)EX.dest=b.dataset.exd;
  if(b.dataset.exn){EX.dias=+b.dataset.exn;EX.ini=null}
  if(b.dataset.exs!==undefined)EX.ini=+b.dataset.exs;else if(b.dataset.exd)EX.ini=null;
  var y=window.pageYOffset;pintar();window.scrollTo(0,y)});
