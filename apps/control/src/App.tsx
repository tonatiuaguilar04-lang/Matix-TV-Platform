import { useState } from "react";
import { Activity, AudioLines, BarChart3, CalendarDays, Camera, Clapperboard, Cloud, Command, Database, FileVideo, Gauge, LayoutDashboard, LifeBuoy, Radio, Settings, ShieldCheck, Trophy, Users, Wifi } from "lucide-react";

const modules = [
  ["Panel principal", LayoutDashboard], ["Marcador", Gauge], ["Gráficos", Clapperboard],
  ["Producción", Camera], ["Audio", AudioLines], ["Repeticiones", FileVideo],
  ["Streaming", Radio], ["Torneos", Trophy], ["Estadísticas", BarChart3],
  ["Proyectos y clientes", Users], ["Calendario", CalendarDays], ["Biblioteca", Database],
  ["Nube y sincronización", Cloud], ["Conexiones", Wifi], ["Seguridad", ShieldCheck],
  ["Centro de ayuda", LifeBuoy], ["Configuración", Settings]
] as const;

export default function App() {
  const [active, setActive] = useState("Panel principal");
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">MT</div><div><b>MATIX TV</b><small>SPORTS PRODUCTION</small></div></div>
      <div className="workspace-label">PLATAFORMA</div>
      <nav>{modules.map(([label, Icon]) => <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => setActive(label)}><Icon size={17}/><span>{label}</span></button>)}</nav>
      <div className="sidebar-bottom"><span className="status-dot"/> Sistema local preparado <small>Versión 1.0.0 · 2027.1</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">MATIX TV / CONTROL</span><h1>{active}</h1></div><div className="top-status"><span className="status-dot"/> MODO LOCAL <span className="avatar">MT</span></div></header>
      {active === "Panel principal" ? <section className="content">
        <div className="welcome"><div><span className="eyebrow blue">CENTRO DE OPERACIONES</span><h2>Todo el deporte.<br/><em>Una sola plataforma.</em></h2><p>Control central de marcador, gráficos y producción deportiva.</p></div><div className="live-card"><span className="live-pill">● EN ESPERA</span><div className="score">MATIX <b>— : —</b> TV</div><small>Sin partido activo</small></div></div>
        <div className="section-head"><div><span className="eyebrow">VISTA GENERAL</span><h3>Centro de operaciones</h3></div><span className="muted">Todos los módulos integrados</span></div>
        <div className="stats-grid"><article className="stat-card"><Activity/><small>PRODUCCIÓN</small><b>Inactiva</b><span>Lista para configurar</span></article><article className="stat-card"><Radio/><small>TRANSMISIÓN</small><b>Desconectada</b><span>OBS / PRISM</span></article><article className="stat-card"><Camera/><small>CÁMARA</small><b>Sin señal</b><span>GoPro / capturadora</span></article><article className="stat-card"><Database/><small>BASE DE DATOS</small><b>Por configurar</b><span>PostgreSQL local</span></article></div>
        <div className="section-head"><div><span className="eyebrow">ACCESO RÁPIDO</span><h3>Módulos de trabajo</h3></div></div>
        <div className="module-grid">{modules.slice(1,9).map(([label, Icon])=><button className="module-card" key={label} onClick={()=>setActive(label)}><Icon/><b>{label}</b><span>Abrir módulo <span aria-hidden>↗</span></span></button>)}</div>
        <div className="notice"><Command size={18}/><span>Esta es la base inicial de la interfaz. Las funciones operativas se conectarán progresivamente a los servicios locales, la base de datos y las integraciones autorizadas.</span></div>
      </section> : <section className="content placeholder"><span className="eyebrow blue">MÓDULO MATIX TV</span><h2>{active}</h2><p>El espacio de trabajo de este módulo está definido en la arquitectura integral y se implementará con sus conexiones compartidas.</p><button className="primary" onClick={()=>setActive("Panel principal")}>Volver al panel principal</button></section>}
      <footer>MATIX TV · DEPORTES • ENTREVISTAS • PASIÓN <span>INTERFAZ DE CONTROL</span></footer>
    </main>
  </div>;
}
