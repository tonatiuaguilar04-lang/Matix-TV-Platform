import { io } from "socket.io-client";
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
const socket=io(import.meta.env.VITE_API_URL||"http://127.0.0.1:3001",{transports:["websocket","polling"],reconnection:true});
socket.on("connect",()=>{$("connection").classList.add("connected");$("connection").textContent="● MATIX TV CONECTADO";});
socket.on("disconnect",()=>{$("connection").classList.remove("connected");$("connection").textContent="● SIN CONEXIÓN CON CONTROL";});
socket.on("scoreboard:state",m=>{
 if(!m)return;
 $("home").textContent=m.home||"LOCAL";$("away").textContent=m.away||"VISITANTE";
 $("hs").textContent=String(m.hs??0);$("as").textContent=String(m.as??0);
 $("clock").textContent=fmt(m.seconds);
 $("period").textContent=m.period===1?"1T":m.period===2?"2T":String(m.period)+"P";
});
