import "./style.css";

const root=document.querySelector("#root");
root.innerHTML=`
 <div class="broadcast-wrap">
  <section class="scorebug" aria-label="Marcador MATIX TV">
   <div class="brand"><span class="brand-mark">MT</span><span>MATIX TV</span></div>
   <div class="team home"><span class="team-name" id="home">LOCAL</span><strong id="hs">0</strong></div>
   <div class="divider"></div>
   <div class="team away"><strong id="as">0</strong><span class="team-name" id="away">VISITANTE</span></div>
   <div class="match-state"><span id="period">1T</span><span class="clock" id="clock">00:00</span></div>
  </section>
  <div class="connection" id="connection"><i></i> ESPERANDO PANEL DE CONTROL</div>
 </div>`;
const $=id=>document.getElementById(id);
const fmt=s=>String(Math.floor(Number(s||0)/60)).padStart(2,"0")+":"+String(Number(s||0)%60).padStart(2,"0");
function applyMatch(m){
 if(!m)return;
 $("home").textContent=m.home||"LOCAL";$("away").textContent=m.away||"VISITANTE";
 $("hs").textContent=String(m.hs??0);$("as").textContent=String(m.as??0);
 $("clock").textContent=fmt(m.seconds);
 $("period").textContent=m.period===1?"1T":m.period===2?"2T":String(m.period)+"P";
 $("connection").classList.add("connected");
 $("connection").textContent="● MATIX TV · SINCRONIZADO";
}
try{
 const channel=new BroadcastChannel("matix-tv-match");
 channel.onmessage=event=>applyMatch(event.data);
}catch{}
window.addEventListener("storage",event=>{
 if(event.key==="matix-tv-match"&&event.newValue){
  try{applyMatch(JSON.parse(event.newValue))}catch{}
 }
});
try{const saved=localStorage.getItem("matix-tv-match");if(saved)applyMatch(JSON.parse(saved));}catch{}
