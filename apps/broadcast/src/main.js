import "./style.css";

const root=document.querySelector("#root");
root.innerHTML=`
 <div class="broadcast-wrap">
  <div class="match-heading">
   <span class="tournament" id="tournament">TORNEO</span>
   <span class="matchday" id="matchday">JORNADA 1</span>
  </div>
  <section class="scorebug" aria-label="Marcador MATIX TV">
   <div class="brand"><span class="brand-mark">MT</span><span>MATIX TV</span></div>
   <div class="team home"><span class="team-name" id="home">LOCAL</span><strong id="hs">0</strong></div>
   <div class="divider"></div>
   <div class="team away"><strong id="as">0</strong><span class="team-name" id="away">VISITANTE</span></div>
   <div class="match-state"><span id="period">1T</span><span class="state-label" id="state">EN VIVO</span></div>
  </section>
  <div class="clock-panel"><span class="clock-label">TIEMPO DE JUEGO</span><strong class="clock" id="clock">00:00</strong></div>
  <section class="stats-panel">
   <div class="stats-title"><span>ESTADÍSTICAS DEL PARTIDO</span><i>MATIX DATA</i></div>
   <div class="stats-grid">
    <div class="stat"><b id="home-goals">0</b><span>GOLES</span><b id="away-goals">0</b></div>
    <div class="stat"><b id="home-cards">0</b><span>TARJETAS</span><b id="away-cards">0</b></div>
    <div class="stat"><b id="home-events">0</b><span>EVENTOS</span><b id="away-events">0</b></div>
   </div>
  </section>
  <div class="connection" id="connection"><i></i> ESPERANDO PANEL DE CONTROL</div>
 </div>`;
const $=id=>document.getElementById(id);
const fmt=s=>String(Math.floor(Number(s||0)/60)).padStart(2,"0")+":"+String(Number(s||0)%60).padStart(2,"0");
function applyMatch(m){
 if(!m)return;
 $("home").textContent=m.home||"LOCAL";$("away").textContent=m.away||"VISITANTE";
 $("tournament").textContent=m.tournament||"TORNEO";$("matchday").textContent=m.matchday||"JORNADA 1";
 $("hs").textContent=String(m.hs??0);$("as").textContent=String(m.as??0);
 $("clock").textContent=fmt(m.seconds);
 $("period").textContent=m.period===1?"1T":m.period===2?"2T":String(m.period)+"P";
 $("state").textContent=m.running?"EN VIVO":"PAUSA";
 const events=Array.isArray(m.events)?m.events:[];
 const local=events.filter(e=>e.team==="LOCAL"),away=events.filter(e=>e.team==="VISITANTE");
 $("home-goals").textContent=String(m.hs??0);$("away-goals").textContent=String(m.as??0);
 $("home-cards").textContent=String(local.filter(e=>e.kind==="AMARILLA"||e.kind==="ROJA").length);
 $("away-cards").textContent=String(away.filter(e=>e.kind==="AMARILLA"||e.kind==="ROJA").length);
 $("home-events").textContent=String(local.length);$("away-events").textContent=String(away.length);
 $("connection").classList.add("connected");
 $("connection").textContent="● MATIX TV · SINCRONIZADO";
}
try{const channel=new BroadcastChannel("matix-tv-match");channel.onmessage=event=>applyMatch(event.data);}catch{}
window.addEventListener("storage",event=>{if(event.key==="matix-tv-match"&&event.newValue){try{applyMatch(JSON.parse(event.newValue))}catch{}}});
try{const saved=localStorage.getItem("matix-tv-match");if(saved)applyMatch(JSON.parse(saved));}catch{}
