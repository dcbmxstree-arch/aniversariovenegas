const S=[["El gran día",{civil:"La firma",iglesia:"En la iglesia",vals:"El primer baile",ramo:"Recién casados"}],
["Los primeros años",{noche:"Una noche especial",baile_casa:"Bailando y riendo",hospital:"Con el bebé en brazos",calle:"De paseo con mamá",caminata:"De la mano de papá",sala:"Tarde en casa"}],
["La familia crece",{recien_nacida:"Bienvenida",siesta:"La mejor siesta",bebe_brazos:"En brazos",cama:"Risas por la mañana",cumple1:"El primer añito",cumple2:"Otra velita",fiesta:"Todos a la mesa",grado:"El grado",parque:"Equilibrio en el parque"}],
["Seguimos juntos",{jardin:"En el jardín",unasur:"De visita en Unasur",perritos:"Los consentidos",brindis:"Salud",torta:"Celebrando",arbol:"Junto al árbol",abrazo:"El abrazo de siempre"}]];
for(const[t,f]of S)album.insertAdjacentHTML('beforeend',`<section><h2>${t}</h2><div class="album">${Object.entries(f).map(([n,c])=>`<figure><img loading="lazy" src="fotos/${n}.jpg" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div></section>`);
document.querySelector('.nombres').textContent=DATOS.nombres;
carta.textContent=DATOS.carta;firma.textContent=DATOS.firma;
if(DATOS.mensajes.length){dedicatorias.innerHTML='<h2>Mensajes de la familia</h2>';for(const m of DATOS.mensajes){const p=document.createElement('p');p.textContent=`“${m.texto}” (${m.de})`;dedicatorias.append(p)}}else dedicatorias.remove();
document.addEventListener('click',e=>{if(e.target.matches('figure img')){visor.firstChild.src=e.target.src;visor.showModal()}else if(e.target.closest('#visor'))visor.close()});
function contar(){const a=new Date(1990,11,22),h=new Date(),d=Math.floor((h-a)/864e5),f=Math.ceil((new Date(2026,11,22)-h)/864e5);
cuenta.textContent=`${d.toLocaleString('es')} días compartidos. `+(f>0?`Faltan ${f} ${f==1?'día':'días'} para los 36 años.`:'¡Ya son más de 36 años!')}
contar();
// Usa musica.mp3 si existe; si no, toca un vals suave generado aquí
const mp3=new Audio('musica.mp3');mp3.loop=true;let hayMp3=false,ctx,paso=0,sonando=false;
mp3.oncanplay=()=>hayMp3=true;
const acordes=[[48,64,67],[43,62,67],[45,60,64],[40,59,64],[41,57,60],[48,55,64],[41,57,65],[43,59,62]],melodia=[76,74,72,71,69,67,69,71];
function nota(m,t,dur,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+dur)}
function compas(){if(!sonando||hayMp3||ctx.state!='running')return;const i=paso++%8,[b,x,y]=acordes[i],t=ctx.currentTime+.05;nota(b,t,1.7,.12);for(const k of[.6,1.2]){nota(x,t+k,.7,.05);nota(y,t+k,.7,.05)}nota(melodia[i],t,1.8,.09)}
function tocar(si){sonando=si;musica.textContent=si?'Pausar música':'Tocar música';if(hayMp3)si?mp3.play():mp3.pause();else{ctx||=new AudioContext();si?(ctx.resume().then(compas)):ctx.suspend()}}
setInterval(compas,1800);
abrir.onclick=()=>{musica.hidden=false;tocar(true);album.scrollIntoView({behavior:'smooth'})};
musica.onclick=()=>tocar(!sonando);
