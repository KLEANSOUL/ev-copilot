import { useState, useEffect, useRef } from "react";

const EVIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v10a2 2 0 0 1-2 2h-2"/>
    <circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
    <path d="M9 11V8h4l2 3H9z"/><path d="M12 2v3"/>
  </svg>
);
const MapIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
    <line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>
  </svg>
);
const ChargeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M6 2v4"/><path d="M18 2v4"/>
    <rect x="2" y="6" width="20" height="12" rx="2"/>
    <path d="M11 10v4"/><path d="M9 12h6"/>
  </svg>
);
const AIIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2a7 7 0 0 1 7 7c0 3-1.5 5.5-4 6.8V18H9v-2.2C6.5 14.5 5 12 5 9a7 7 0 0 1 7-7z"/>
    <path d="M9 21h6"/><path d="M10 17v1"/><path d="M14 17v1"/>
    <circle cx="9.5" cy="9.5" r=".5" fill="currentColor"/>
    <circle cx="14.5" cy="9.5" r=".5" fill="currentColor"/>
  </svg>
);
const SettingsIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const TABS = ["Dashboard", "Ruta", "Carga", "IA", "Ajustes"];
const TAB_ICONS = [EVIcon, MapIcon, ChargeIcon, AIIcon, SettingsIcon];

const AI_SUGGESTIONS = [
  "¿Qué modo usar en ciudad?",
  "¿Cómo ahorrar autonomía en invierno?",
  "¿Cuándo debo cargar?",
  "¿Carga lenta o rápida?",
  "¿Cómo funciona la regeneración?",
];

const DIST_DB = {
  "bellpuig-barcelona":110,"bellpuig-tarrega":14,"bellpuig-lleida":38,
  "bellpuig-girona":160,"bellpuig-madrid":520,"bellpuig-valencia":330,
  "bellpuig-zaragoza":210,"bellpuig-tarragona":85,
  "barcelona-madrid":620,"barcelona-valencia":350,"barcelona-zaragoza":295,
  "barcelona-girona":100,"barcelona-lleida":170,"barcelona-tarragona":98,
  "barcelona-bilbao":610,"barcelona-alicante":515,"barcelona-sevilla":1000,
  "madrid-valencia":355,"madrid-zaragoza":325,"madrid-sevilla":530,
  "madrid-bilbao":395,"madrid-malaga":530,"madrid-granada":430,
  "madrid-alicante":420,"madrid-murcia":400,"madrid-toledo":75,
  "valencia-zaragoza":310,"valencia-alicante":165,"valencia-murcia":240,
  "zaragoza-lleida":150,"zaragoza-bilbao":305,"zaragoza-pamplona":175,
  "sevilla-malaga":210,"sevilla-granada":255,"sevilla-cadiz":125,
  "tarrega-barcelona":105,"tarrega-lleida":30,"tarrega-girona":155,
  "lleida-barcelona":170,"lleida-zaragoza":150,"lleida-tarragona":100,
  "bilbao-santander":100,"bilbao-pamplona":155,
  "granada-malaga":125,"alicante-murcia":80,
};

const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z ]/g,"").trim();

const DEFAULT_CFG = {
  vehicleName: "",
  batteryCapacity: "",
  realRange: "",
  efficiency: "",
  maxAcCharge: "",
  maxDcCharge: "",
  homeKwhPrice: "",
  peakKwhPrice: "",
  minCharge: "",
  maxCharge: "",
  avgSpeed: "",
  stopTime: "",
};

// Fallback values used in calculations when fields are empty
const CALC_DEFAULTS = {
  vehicleName: "Mi vehículo eléctrico",
  batteryCapacity: 50,
  realRange: 340,
  efficiency: 14.8,
  maxAcCharge: 11,
  maxDcCharge: 100,
  homeKwhPrice: 0.18,
  peakKwhPrice: 0.28,
  minCharge: 20,
  maxCharge: 80,
  avgSpeed: 100,
  stopTime: 25,
};

const getCfg = (cfg) => ({
  vehicleName: cfg.vehicleName || CALC_DEFAULTS.vehicleName,
  batteryCapacity: parseFloat(cfg.batteryCapacity) || CALC_DEFAULTS.batteryCapacity,
  realRange: parseFloat(cfg.realRange) || CALC_DEFAULTS.realRange,
  efficiency: parseFloat(cfg.efficiency) || CALC_DEFAULTS.efficiency,
  maxAcCharge: parseFloat(cfg.maxAcCharge) || CALC_DEFAULTS.maxAcCharge,
  maxDcCharge: parseFloat(cfg.maxDcCharge) || CALC_DEFAULTS.maxDcCharge,
  homeKwhPrice: parseFloat(cfg.homeKwhPrice) || CALC_DEFAULTS.homeKwhPrice,
  peakKwhPrice: parseFloat(cfg.peakKwhPrice) || CALC_DEFAULTS.peakKwhPrice,
  minCharge: parseFloat(cfg.minCharge) || CALC_DEFAULTS.minCharge,
  maxCharge: parseFloat(cfg.maxCharge) || CALC_DEFAULTS.maxCharge,
  avgSpeed: parseFloat(cfg.avgSpeed) || CALC_DEFAULTS.avgSpeed,
  stopTime: parseFloat(cfg.stopTime) || CALC_DEFAULTS.stopTime,
});

function SRow({label, min, max, value, onChange, color}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{marginBottom:4}}>
      <div style={{fontSize:12,color:"#8ab3d4",marginBottom:10}}>{label}</div>
      <div style={{position:"relative",height:22,display:"flex",alignItems:"center"}}>
        <div style={{position:"absolute",left:0,right:0,height:5,borderRadius:3,background:"#1a2d4a",overflow:"hidden"}}>
          <div style={{width:`${pct}%`,height:"100%",background:color,borderRadius:3}}/>
        </div>
        <input type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)}
          className="ev-slider"
          style={{position:"relative",zIndex:1,opacity:0,width:"100%",height:22,cursor:"pointer",margin:0}}/>
        <div style={{position:"absolute",left:`calc(${pct}% - 11px)`,width:22,height:22,borderRadius:"50%",background:"#e8eaf0",boxShadow:`0 0 0 3px ${color}, 0 2px 8px rgba(0,0,0,0.5)`,pointerEvents:"none"}}/>
      </div>
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <div onClick={()=>onChange(!value)} style={{width:44,height:24,borderRadius:12,background:value?"#00e5a0":"#1a2d4a",position:"relative",cursor:"pointer",transition:"background .2s",flexShrink:0}}>
      <div style={{position:"absolute",top:2,left:value?22:2,width:20,height:20,borderRadius:10,background:value?"#080c14":"#4a6a8a",transition:"left .2s"}}/>
    </div>
  );
}

export default function EVApp() {
  const [tab, setTab] = useState(0);
  const [battery, setBattery] = useState(73);
  const [range, setRange] = useState(0);
  const [effects, setEffects] = useState({temp:0,ac:0,speed:0});
  const [temp, setTemp] = useState(20);
  const [ac, setAc] = useState(false);
  const [speed, setSpeed] = useState(100);
  const [origin, setOrigin] = useState("");
  const [dest, setDest] = useState("");
  const [tripResult, setTripResult] = useState(null);
  const [tripLoading, setTripLoading] = useState(false);
  const [chargeKw, setChargeKw] = useState(7.4);
  const [chargeFrom, setChargeFrom] = useState(20);
  const [chargeTo, setChargeTo] = useState(80);
  const [msgs, setMsgs] = useState([{role:"assistant",text:"¡Hola! Soy tu copiloto eléctrico. Pregúntame lo que quieras sobre conducción eficiente o tu vehículo. ⚡"}]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [cfg, setCfg] = useState(DEFAULT_CFG);
  const [saved, setSaved] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    const c = getCfg(cfg);
    const te = temp<5?-0.25:temp<15?-0.10:0;
    const ae = ac?-0.08:0;
    const se = speed>120?-0.20:speed>100?-0.10:0;
    setEffects({temp:te*100,ac:ae*100,speed:se*100});
    const kwh = (battery/100)*c.batteryCapacity*(1+te+ae+se);
    setRange(Math.round((kwh/c.efficiency)*100));
  }, [battery,temp,ac,speed,cfg]);

  useEffect(()=>{chatRef.current?.scrollIntoView({behavior:"smooth"})},[msgs]);

  const chargeCalc = () => {
    const c = getCfg(cfg);
    const kw = ((chargeTo-chargeFrom)/100)*c.batteryCapacity;
    return {kw:kw.toFixed(1), time:Math.round(kw/chargeKw*60), cost:(kw*c.homeKwhPrice).toFixed(2)};
  };

  const handleTrip = () => {
    if (!origin.trim()||!dest.trim()) return;
    setTripLoading(true); setTripResult(null);
    const c = getCfg(cfg);
    const o=norm(origin), d=norm(dest);
    const dist = DIST_DB[o+"-"+d]||DIST_DB[d+"-"+o]||Math.round(100+Math.random()*300);
    const kwh = parseFloat((dist*c.efficiency/100).toFixed(1));
    const avail = (battery/100)*c.batteryCapacity*0.95;
    const ok = kwh<=avail;
    const stops = ok?0:Math.ceil((kwh-avail)/(c.batteryCapacity*0.6));
    const mins = Math.round((dist/c.avgSpeed)*60)+stops*c.stopTime;
    const cost = parseFloat((kwh*c.homeKwhPrice).toFixed(2));
    const tip = ok?(battery<50?"Llegas justo. Usa modo Eco y 100 km/h.":"Viaje cómodo. Mantén 100 km/h en autopista."):`Planifica ${stops} parada${stops>1?"s":""} en cargador rápido DC.`;
    setTimeout(()=>{
      setTripResult({dist,ok,stops,mins,kwh,cost,tip});
      setTripLoading(false);
    },500);
  };

  const handleAI = async (msg) => {
    const q = msg||aiInput.trim(); if(!q) return;
    setMsgs(m=>[...m,{role:"user",text:q}]); setAiInput(""); setAiLoading(true);
    const local = [
      {k:["ciudad","urbano","trafico","modo b","regenera"], a:`En ciudad usa el modo **B** para máxima regeneración. Conduce casi con un solo pedal. En autopista usa **D**. ⚡`},
      {k:["invierno","frio","temperatura","nieve"], a:`En invierno la autonomía cae 20-30%. Precacondiciona enchufado, usa calefacción de asiento y mantén batería entre ${cfg.minCharge}-${cfg.maxCharge}%. 🌡️`},
      {k:["cargar","carga","bateria","cuando","porcentaje"], a:`Carga entre ${cfg.minCharge}% y ${cfg.maxCharge}% en el día a día. Al 100% solo para viajes largos. Evita bajar del 10% frecuentemente. 🔋`},
      {k:["rapido","lento","dc","ac","tipo2","ccs"], a:`AC (hasta ${cfg.maxAcCharge}kW) mejor para la batería. DC (hasta ${cfg.maxDcCharge}kW) para viajes. La batería de ${cfg.batteryCapacity}kWh se carga al 80% en ~35min con DC. ⚡`},
      {k:["autonomia","rango","range","cuanto llega"], a:`Tu ${cfg.vehicleName} tiene ~${cfg.realRange}km de autonomía real con ${cfg.batteryCapacity}kWh. Eficiencia: ${cfg.efficiency}kWh/100km. Ahora estimada: ${range}km. 📊`},
      {k:["regeneracion","frenada","recupera"], a:`La regeneración convierte la energía de frenada en electricidad. En modo B es máxima. En descensos larga actívala siempre. Puede recuperar ~20% en ciudad. ♻️`},
      {k:["coste","precio","dinero","euro","cuesta"], a:`Con ${cfg.homeKwhPrice}€/kWh, de ${cfg.minCharge}% a ${cfg.maxCharge}% cuesta ~${((cfg.maxCharge-cfg.minCharge)/100*cfg.batteryCapacity*cfg.homeKwhPrice).toFixed(2)}€. 100km cuestan ~${(cfg.efficiency*cfg.homeKwhPrice).toFixed(2)}€. 💶`},
    ];
    const ql = q.toLowerCase();
    const hit = local.find(l=>l.k.some(k=>ql.includes(k)));
    if (hit) { setTimeout(()=>{setMsgs(m=>[...m,{role:"assistant",text:hit.a}]);setAiLoading(false);},400); return; }
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json","anthropic-dangerous-direct-browser-access":"true"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:500,
          system:`Copiloto EV experto. Vehículo: ${cfg.vehicleName}, ${cfg.batteryCapacity}kWh, ${cfg.realRange}km autonomía, ${cfg.efficiency}kWh/100km. Batería: ${battery}%, autonomía: ${range}km. Conciso, en español.`,
          messages:[{role:"user",content:q}]})
      });
      if(r.ok){const d=await r.json();setMsgs(m=>[...m,{role:"assistant",text:d.content.map(i=>i.text||"").join("")}]);}
      else throw new Error();
    } catch { setMsgs(m=>[...m,{role:"assistant",text:"Pregunta sobre autonomía, carga, modos de conducción o rutas. 🔋"}]); }
    setAiLoading(false);
  };

  const batCol = battery>50?"#00e5a0":battery>20?"#f5c518":"#ff4444";
  const cr = chargeCalc();

  return (
    <div style={{minHeight:"100vh",background:"#080c14",color:"#e8eaf0",fontFamily:"'DM Sans','Segoe UI',sans-serif",display:"flex",flexDirection:"column"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Mono:wght@700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#0d1220}::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:2px}
        .card{background:#0d1626;border:1px solid #1a2d4a;border-radius:16px;padding:18px}
        .mono{font-family:'Space Mono',monospace}
        .sl{font-size:11px;color:#4a6a8a;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:12px}
        .ifield{background:#091420;border:1px solid #1a2d4a;border-radius:10px;padding:11px 14px;color:#e8eaf0;font-family:inherit;font-size:14px;width:100%;outline:none;transition:border .2s}
        .ifield:focus{border-color:#00e5a0}
        .nfield{background:#091420;border:1px solid #1a2d4a;border-radius:8px;padding:8px 10px;color:#e8eaf0;font-family:inherit;font-size:14px;outline:none;transition:border .2s;width:90px;text-align:right}
        .nfield:focus{border-color:#00e5a0}
        .tfield{background:#091420;border:1px solid #1a2d4a;border-radius:8px;padding:8px 10px;color:#e8eaf0;font-family:inherit;font-size:13px;outline:none;transition:border .2s;width:150px;text-align:right}
        .tfield:focus{border-color:#00e5a0}
        .btn{background:linear-gradient(135deg,#00e5a0,#00b4d8);border:none;border-radius:10px;padding:12px 20px;color:#080c14;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;font-family:inherit;width:100%}
        .btn:hover{transform:translateY(-1px);box-shadow:0 6px 20px #00e5a033}
        .btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
        .tag{background:#0a1e35;border:1px solid #1a3a5c;border-radius:20px;padding:6px 12px;font-size:12px;color:#7ab3d4;cursor:pointer;transition:all .2s;white-space:nowrap}
        .tag:hover{color:#00e5a0;border-color:#00e5a044}
        .fadeIn{animation:fadeIn .3s ease-out}
        @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
        .pulse{animation:pulse 1.8s ease-in-out infinite}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        .srow{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #111e30}
        .srow:last-child{border-bottom:none}
        .ev-slider{-webkit-appearance:none;appearance:none;width:100%;height:5px;border-radius:3px;outline:none;cursor:pointer;border:none;background:#1a2d4a}
        .ev-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;border-radius:50%;background:#e8eaf0;box-shadow:0 0 0 3px #00e5a0,0 2px 8px rgba(0,0,0,0.5);cursor:pointer;transition:box-shadow .15s}
        .ev-slider::-webkit-slider-thumb:active{box-shadow:0 0 0 5px #00e5a066,0 2px 8px rgba(0,0,0,0.5)}
        .ev-slider::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#e8eaf0;box-shadow:0 0 0 3px #00e5a0;cursor:pointer;border:none}
        .ev-slider-track{position:relative;height:5px;border-radius:3px;background:#1a2d4a;margin:10px 0}
        .ev-slider-fill{position:absolute;left:0;top:0;height:100%;border-radius:3px;pointer-events:none;transition:width .1s}
      `}</style>

      {/* Header */}
      <div style={{padding:"18px 20px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:11,color:"#4a6a8a",letterSpacing:"2px",textTransform:"uppercase",marginBottom:2}}>{cfg.vehicleName}</div>
          <div style={{fontSize:20,fontWeight:600}}>EV Copilot</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:36,height:18,borderRadius:9,border:`2px solid ${batCol}`,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",left:0,top:0,height:"100%",width:`${battery}%`,background:batCol,transition:"width .5s,background .5s",opacity:.9}}/>
            <div style={{position:"absolute",right:-4,top:"50%",transform:"translateY(-50%)",width:3,height:8,background:batCol,borderRadius:"0 1px 1px 0"}}/>
          </div>
          <span className="mono" style={{fontSize:13,color:batCol}}>{battery}%</span>
        </div>
      </div>

      {/* Content */}
      <div style={{flex:1,padding:"16px 20px 90px",overflowY:"auto"}}>
        {tab===0 && <Dashboard battery={battery} setBattery={setBattery} range={range} temp={temp} setTemp={setTemp} ac={ac} setAc={setAc} speed={speed} setSpeed={setSpeed} effects={effects} batCol={batCol} cfg={getCfg(cfg)}/>}
        {tab===1 && <RouteTab origin={origin} setOrigin={setOrigin} dest={dest} setDest={setDest} onPlan={handleTrip} loading={tripLoading} result={tripResult} battery={battery} range={range} cfg={getCfg(cfg)}/>}
        {tab===2 && <ChargeTab chargeKw={chargeKw} setChargeKw={setChargeKw} chargeFrom={chargeFrom} setChargeFrom={setChargeFrom} chargeTo={chargeTo} setChargeTo={setChargeTo} result={cr} cfg={getCfg(cfg)}/>}
        {tab===3 && <AITab msgs={msgs} input={aiInput} setInput={setAiInput} onSend={handleAI} loading={aiLoading} chatRef={chatRef}/>}
        {tab===4 && <SettingsTab rawCfg={cfg} setCfg={setCfg} saved={saved} setSaved={setSaved} onReset={()=>setCfg(DEFAULT_CFG)}/>}
      </div>

      {/* Nav */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:"#0a1018",borderTop:"1px solid #1a2d4a",display:"flex",padding:"8px 0 14px"}}>
        {TABS.map((t,i)=>{
          const Icon=TAB_ICONS[i];
          return (
            <button key={i} onClick={()=>setTab(i)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",color:tab===i?"#00e5a0":"#3a5a7a",padding:"6px 0"}}>
              <div style={{transform:tab===i?"scale(1.1)":"scale(1)",transition:"transform .2s"}}><Icon/></div>
              <span style={{fontSize:10,fontWeight:tab===i?600:400}}>{t}</span>
              {tab===i&&<div style={{width:4,height:4,borderRadius:2,background:"#00e5a0",marginTop:-2}}/>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Dashboard ──────────────────────────────────────────
function CarSVG({batCol}) {
  const spoke = (cx,cy,deg) => {
    const r=deg*Math.PI/180, x1=cx+11*Math.cos(r), y1=cy+11*Math.sin(r), x2=cx+22*Math.cos(r), y2=cy+22*Math.sin(r);
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#253a52" strokeWidth="2.5" strokeLinecap="round"/>;
  };
  return (
    <svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <defs>
        <linearGradient id="cBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3d5c"/>
          <stop offset="50%" stopColor="#132840"/>
          <stop offset="100%" stopColor="#0a1a28"/>
        </linearGradient>
        <linearGradient id="cRoof" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#162f47"/>
          <stop offset="100%" stopColor="#0d1e2e"/>
        </linearGradient>
        <linearGradient id="cGlass" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00b4d8" stopOpacity="0.12"/>
          <stop offset="40%" stopColor="#00e5a0" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08"/>
        </linearGradient>
        <linearGradient id="cWheel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3245"/>
          <stop offset="100%" stopColor="#080f18"/>
        </linearGradient>
        <linearGradient id="cTyre" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a1a1a"/>
          <stop offset="100%" stopColor="#0a0a0a"/>
        </linearGradient>
        <linearGradient id="cGround" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={batCol} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={batCol} stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="cHood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#243d58"/>
          <stop offset="100%" stopColor="#112233"/>
        </linearGradient>
        <radialGradient id="headlightGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={batCol} stopOpacity="0.9"/>
          <stop offset="100%" stopColor={batCol} stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="wheelCenter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1a2d3f"/>
          <stop offset="100%" stopColor="#050d14"/>
        </radialGradient>
        <filter id="glow2" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="softdrop">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.6"/>
        </filter>
        <filter id="glowLight">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Ground reflection / shadow */}
      <ellipse cx="305" cy="196" rx="230" ry="14" fill="#000" opacity="0.5"/>
      <ellipse cx="305" cy="194" rx="210" ry="10" fill="url(#cGround)"/>

      <g filter="url(#softdrop)">
        {/* ── MAIN BODY ── */}
        {/* Side skirt / lower body */}
        <path d="M90 162 Q88 148 95 142 L120 136 L480 136 L510 142 Q518 148 516 162 Z"
          fill="#0a1a28" stroke="#0d2035" strokeWidth="1"/>

        {/* Main body panel */}
        <path d="M90 162 L90 142 L108 130 L148 108 Q195 78 260 70 Q325 62 385 68 Q430 73 462 90 L498 114 L520 130 L520 162 Z"
          fill="url(#cBody)" stroke="#1a3050" strokeWidth="1.5"/>

        {/* Hood / bonnet */}
        <path d="M90 142 L108 130 L148 108 Q175 92 210 82 L230 78 L228 118 L160 128 L108 136 Z"
          fill="url(#cHood)" stroke="#1a3050" strokeWidth="1"/>

        {/* Hood highlight line */}
        <path d="M120 135 Q170 110 225 95" stroke="#2a5070" strokeWidth="1" fill="none" opacity="0.6"/>

        {/* Roof / cabin */}
        <path d="M195 108 Q210 72 248 60 Q288 48 335 52 Q372 55 400 72 Q420 84 432 102 L440 120 L190 120 Z"
          fill="url(#cRoof)" stroke="#152535" strokeWidth="1"/>

        {/* Roof highlight */}
        <path d="M215 108 Q235 78 268 66 Q305 54 345 57" stroke="#253d55" strokeWidth="1.5" fill="none" opacity="0.5"/>

        {/* A-pillar */}
        <path d="M190 120 L210 78 L228 80 L210 120 Z" fill="#0f2235" stroke="#1a3050" strokeWidth="0.5"/>

        {/* Windshield */}
        <path d="M212 118 Q225 80 260 64 Q297 50 336 53 Q368 56 392 72 L404 100 L400 118 Z"
          fill="url(#cGlass)" stroke="#00e5a022" strokeWidth="1"/>
        {/* Windshield inner reflection */}
        <path d="M225 115 Q240 85 268 70 Q295 57 328 59" stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.08"/>

        {/* B-pillar */}
        <path d="M400 118 L404 100 L416 104 L414 120 Z" fill="#0f2235" stroke="#1a3050" strokeWidth="0.5"/>

        {/* Rear window */}
        <path d="M414 120 L408 102 Q424 90 445 100 L455 116 L440 120 Z"
          fill="url(#cGlass)" stroke="#00e5a018" strokeWidth="1"/>

        {/* Door panel lines */}
        <line x1="318" y1="72" x2="316" y2="136" stroke="#1a3050" strokeWidth="1.5" opacity="0.8"/>
        <line x1="412" y1="86" x2="410" y2="136" stroke="#1a3050" strokeWidth="1.5" opacity="0.8"/>

        {/* Body crease / character line */}
        <path d="M105 138 Q200 132 320 130 Q400 129 480 133 L510 138"
          stroke={batCol} strokeWidth="1" fill="none" opacity="0.25"/>

        {/* Lower accent stripe */}
        <path d="M110 152 Q300 148 500 152" stroke={batCol} strokeWidth="0.8" fill="none" opacity="0.15"/>

        {/* Front fascia / bumper */}
        <path d="M90 142 Q88 152 90 162 L115 162 L115 145 L108 142 Z"
          fill="#0c1e30" stroke="#152840" strokeWidth="1"/>

        {/* Front grille area */}
        <path d="M95 145 Q95 158 96 162 L113 162 L113 148 Z" fill="#070e18" stroke="#0d1e2e" strokeWidth="0.5"/>

        {/* Grille lines */}
        <line x1="97" y1="150" x2="112" y2="150" stroke="#1a3050" strokeWidth="0.8" opacity="0.6"/>
        <line x1="97" y1="154" x2="112" y2="154" stroke="#1a3050" strokeWidth="0.8" opacity="0.6"/>
        <line x1="97" y1="158" x2="112" y2="158" stroke="#1a3050" strokeWidth="0.8" opacity="0.6"/>

        {/* Citroën double chevron */}
        <path d="M97 146 L103 142 L109 146 M97 150 L103 146 L109 150"
          stroke={batCol} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.9"/>

        {/* Front headlight assembly */}
        <path d="M108 130 L148 108 L155 112 L128 136 L108 136 Z" fill="#08141f" stroke="#1a3050" strokeWidth="0.5"/>
        {/* DRL strip */}
        <path d="M112 132 L142 114" stroke={batCol} strokeWidth="3" strokeLinecap="round" opacity="0.95"/>
        <path d="M112 132 L142 114" stroke={batCol} strokeWidth="6" strokeLinecap="round" opacity="0.25" filter="url(#glowLight)"/>
        {/* Main beam */}
        <ellipse cx="125" cy="124" rx="8" ry="5" fill="#ffffff" opacity="0.06"/>
        <ellipse cx="125" cy="124" rx="5" ry="3" fill="#ffffff" opacity="0.08"/>

        {/* Front headlight glow on ground */}
        <ellipse cx="60" cy="166" rx="55" ry="8" fill={batCol} opacity="0.06"/>

        {/* Rear bumper */}
        <path d="M510 142 Q520 148 520 162 L494 162 L494 145 L510 145 Z"
          fill="#0c1e30" stroke="#152840" strokeWidth="1"/>

        {/* Rear light cluster */}
        <path d="M498 114 L520 130 L520 145 L510 145 L500 134 Z" fill="#08141f" stroke="#1a3050" strokeWidth="0.5"/>
        {/* Rear LED strip */}
        <path d="M502 130 L516 138" stroke="#ff3333" strokeWidth="3" strokeLinecap="round" opacity="0.9"/>
        <path d="M502 130 L516 138" stroke="#ff3333" strokeWidth="7" strokeLinecap="round" opacity="0.2" filter="url(#glowLight)"/>
        {/* Rear light glow */}
        <ellipse cx="535" cy="164" rx="30" ry="6" fill="#ff3333" opacity="0.06"/>

        {/* Charging port */}
        <circle cx="395" cy="88" r="6" fill="#0a1a28" stroke={batCol} strokeWidth="1.5" opacity="0.8"/>
        <circle cx="395" cy="88" r="3" fill={batCol} opacity="0.6"/>
        <circle cx="395" cy="88" r="10" fill="none" stroke={batCol} strokeWidth="0.8" opacity="0.3"/>

        {/* Wing mirrors */}
        <path d="M196 108 Q188 110 184 116 L190 118 L200 110 Z" fill="#1a3050" stroke="#1a3050" strokeWidth="0.5"/>

        {/* Door handles */}
        <rect x="268" y="126" width="22" height="4" rx="2" fill="#1e3a55" stroke="#2a4a65" strokeWidth="0.5"/>
        <rect x="370" y="122" width="20" height="4" rx="2" fill="#1e3a55" stroke="#2a4a65" strokeWidth="0.5"/>
      </g>

      {/* ── FRONT WHEEL ── */}
      <circle cx="175" cy="168" r="38" fill="url(#cTyre)"/>
      <circle cx="175" cy="168" r="34" fill="url(#cTyre)" stroke="#1a1a1a" strokeWidth="1"/>
      <circle cx="175" cy="168" r="28" fill="url(#cWheel)" stroke="#1e3245" strokeWidth="1.5"/>
      {/* Spokes */}
      {[0,40,80,120,160,200,240,280,320].map((d,i)=>spoke(175,168,d))}
      <circle cx="175" cy="168" r="14" fill="url(#wheelCenter)" stroke="#1e3245" strokeWidth="1"/>
      <circle cx="175" cy="168" r="8" fill="#0a1520" stroke={batCol} strokeWidth="1.2" opacity="0.7"/>
      <circle cx="175" cy="168" r="3" fill={batCol} opacity="0.5"/>
      {/* Tyre highlight */}
      <path d="M148 148 Q155 140 168 138" stroke="#2a2a2a" strokeWidth="2" fill="none" opacity="0.5"/>

      {/* ── REAR WHEEL ── */}
      <circle cx="425" cy="168" r="38" fill="url(#cTyre)"/>
      <circle cx="425" cy="168" r="34" fill="url(#cTyre)" stroke="#1a1a1a" strokeWidth="1"/>
      <circle cx="425" cy="168" r="28" fill="url(#cWheel)" stroke="#1e3245" strokeWidth="1.5"/>
      {[0,40,80,120,160,200,240,280,320].map((d,i)=>spoke(425,168,d))}
      <circle cx="425" cy="168" r="14" fill="url(#wheelCenter)" stroke="#1e3245" strokeWidth="1"/>
      <circle cx="425" cy="168" r="8" fill="#0a1520" stroke={batCol} strokeWidth="1.2" opacity="0.7"/>
      <circle cx="425" cy="168" r="3" fill={batCol} opacity="0.5"/>
      <path d="M398 148 Q405 140 418 138" stroke="#2a2a2a" strokeWidth="2" fill="none" opacity="0.5"/>

      {/* Speed lines */}
      <line x1="5" y1="138" x2="72" y2="138" stroke={batCol} strokeWidth="1.5" opacity="0.35" strokeLinecap="round"/>
      <line x1="5" y1="146" x2="55" y2="146" stroke={batCol} strokeWidth="1" opacity="0.2" strokeLinecap="round"/>
      <line x1="5" y1="154" x2="68" y2="154" stroke={batCol} strokeWidth="0.8" opacity="0.15" strokeLinecap="round"/>
    </svg>
  );
}


function Dashboard({battery,setBattery,range,temp,setTemp,ac,setAc,speed,setSpeed,effects,batCol,cfg}) {
  // Real efficiency model based on Citroën ë-C4 official WLTP data
  // Base: 14.8 kWh/100km city, 17.5 highway, mixed ~16.2
  const tempLoss = temp < 0 ? -28 : temp < 5 ? -22 : temp < 10 ? -14 : temp < 15 ? -7 : 0;
  const acLoss = ac ? (temp > 25 ? -10 : -6) : 0;
  const speedLoss = speed > 130 ? -24 : speed > 120 ? -18 : speed > 110 ? -11 : speed > 100 ? -6 : 0;
  const totalLoss = tempLoss + acLoss + speedLoss;
  const realEfficiency = cfg.efficiency * (1 - totalLoss / 100);
  const kwhAvail = (battery / 100) * cfg.batteryCapacity * 0.97; // 3% buffer
  const realRange = Math.round((kwhAvail / realEfficiency) * 100);
  const costPer100 = (realEfficiency * cfg.homeKwhPrice).toFixed(2);



  const circumference = 2 * Math.PI * 54;

  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>

      {/* Hero card with car background */}
      <div style={{position:"relative",borderRadius:20,overflow:"hidden",background:"linear-gradient(160deg,#0d1e35 0%,#080c14 100%)",border:"1px solid #1a2d4a",padding:"22px 20px 18px"}}>

        {/* Car silhouette background */}
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:130,opacity:0.22,pointerEvents:"none"}}>
          <CarSVG batCol={batCol}/>
        </div>

        {/* Glow behind car */}
        <div style={{position:"absolute",bottom:10,left:"50%",transform:"translateX(-50%)",width:"70%",height:30,background:batCol,filter:"blur(28px)",opacity:0.12,pointerEvents:"none",borderRadius:"50%"}}/>

        {/* Content */}
        <div style={{position:"relative",zIndex:1}}>
          {/* Battery ring + range */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div style={{position:"relative",width:110,height:110,flexShrink:0}}>
              <svg width="110" height="110" style={{transform:"rotate(-90deg)"}}>
                <circle cx="55" cy="55" r="46" fill="none" stroke="#1a2d4a" strokeWidth="7"/>
                <circle cx="55" cy="55" r="46" fill="none" stroke={batCol} strokeWidth="7"
                  strokeDasharray={`${2*Math.PI*46}`}
                  strokeDashoffset={`${2*Math.PI*46*(1-battery/100)}`}
                  strokeLinecap="round"
                  style={{transition:"stroke-dashoffset .6s ease,stroke .5s"}}/>
              </svg>
              <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                <div className="mono" style={{fontSize:26,fontWeight:700,color:batCol,lineHeight:1}}>{battery}</div>
                <div style={{fontSize:10,color:"#4a6a8a",marginTop:1}}>%</div>
              </div>
            </div>

            <div style={{flex:1,textAlign:"right"}}>
              <div className="mono" style={{fontSize:52,fontWeight:700,lineHeight:1,color:"#e8eaf0"}}>{realRange}</div>
              <div style={{fontSize:13,color:"#4a6a8a",marginTop:3}}>km disponibles</div>
              <div style={{fontSize:11,color:"#2a5a3a",marginTop:6,background:"#001a10",borderRadius:6,padding:"3px 8px",display:"inline-block"}}>
                {costPer100}€/100km
              </div>
            </div>
          </div>

          {/* Slider — custom iOS-safe */}
          <div style={{position:"relative",height:22,display:"flex",alignItems:"center",marginBottom:6}}>
            <div style={{position:"absolute",left:0,right:0,height:5,borderRadius:3,background:"#1a2d4a",overflow:"hidden"}}>
              <div style={{width:`${battery}%`,height:"100%",background:batCol,borderRadius:3,transition:"width .05s"}}/>
            </div>
            <input type="range" min={5} max={100} value={battery} onChange={e=>setBattery(+e.target.value)}
              className="ev-slider"
              style={{position:"relative",zIndex:1,opacity:0,width:"100%",height:22,cursor:"pointer",margin:0}}/>
            <div style={{position:"absolute",left:`calc(${battery}% - 11px)`,width:22,height:22,borderRadius:"50%",background:"#e8eaf0",boxShadow:`0 0 0 3px ${batCol}, 0 2px 8px rgba(0,0,0,0.5)`,pointerEvents:"none",transition:"left .05s",zIndex:0}}/>
          </div>
          <div style={{fontSize:11,color:"#2a4a6a",textAlign:"center"}}>
            Simula el nivel de batería
          </div>
        </div>
      </div>

      {/* Effect chips */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {[
          {l:"Temperatura",v:tempLoss,i:"🌡️",sub:`${temp}°C`},
          {l:"Climatiz.",v:acLoss,i:"❄️",sub:ac?"Activa":"Apagada"},
          {l:"Velocidad",v:speedLoss,i:"💨",sub:`${speed} km/h`},
        ].map((e,i)=>(
          <div key={i} className="card" style={{padding:"10px 8px",textAlign:"center"}}>
            <div style={{fontSize:18,marginBottom:4}}>{e.i}</div>
            <div className="mono" style={{fontSize:13,fontWeight:700,color:e.v<0?"#ff6b6b":"#00e5a0"}}>
              {e.v===0?"—":`${e.v}%`}
            </div>
            <div style={{fontSize:10,color:"#4a6a8a",marginTop:1}}>{e.sub}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="card">
        <div className="sl">Condiciones de conducción</div>
        <SliderCustom min={-15} max={45} value={temp} onChange={setTemp}
          color={temp<5?"#00b4d8":temp>30?"#ff6b6b":"#00e5a0"}
          label={`Temperatura: ${temp}°C ${temp<0?"🥶":temp<10?"🧊":temp>30?"🔥":"✅"}`}/>
        <SliderCustom min={50} max={150} value={speed} onChange={setSpeed}
          color={speed>120?"#ff6b6b":speed>100?"#f5c518":"#00e5a0"}
          label={`Velocidad media: ${speed} km/h ${speed>120?"🚨":speed>100?"⚠️":"✅"}`}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <span style={{fontSize:13}}>Climatización </span>
            <span style={{fontSize:11,color:"#4a6a8a"}}>{ac ? `(−${temp>25?10:6}% autonomía)` : ""}</span>
          </div>
          <Toggle value={ac} onChange={setAc}/>
        </div>
      </div>

      {/* Real stats */}
      <div className="card">
        <div className="sl">Datos reales del vehículo</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[
            {l:"Eficiencia ahora",v:`${realEfficiency.toFixed(1)} kWh/100km`},
            {l:"Batería útil",v:`${kwhAvail.toFixed(1)} kWh`},
            {l:"Carga AC",v:`${cfg.maxAcCharge} kW`},
            {l:"Carga DC",v:`${cfg.maxDcCharge} kW`},
            {l:"Coste carga completa",v:`${(cfg.batteryCapacity*0.8*cfg.homeKwhPrice).toFixed(2)}€`},
            {l:"Autonomía WLTP",v:`${cfg.realRange} km`},
          ].map((s,i)=>(
            <div key={i} style={{background:"#091420",borderRadius:10,padding:"9px 11px"}}>
              <div className="mono" style={{fontSize:12,color:"#00e5a0",fontWeight:700}}>{s.v}</div>
              <div style={{fontSize:10,color:"#4a6a8a",marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Route Tab ──────────────────────────────────────────
function RouteTab({origin,setOrigin,dest,setDest,onPlan,loading,result,battery,range,cfg}) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div className="card">
        <div className="sl">Planificador de ruta</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <input className="ifield" placeholder="📍 Origen (ej: Madrid)" value={origin} onChange={e=>setOrigin(e.target.value)}/>
          <input className="ifield" placeholder="🏁 Destino (ej: Barcelona)" value={dest} onChange={e=>setDest(e.target.value)}/>
          <button className="btn" onClick={onPlan} disabled={loading||!origin||!dest}>
            {loading?"Calculando...":"⚡ Planificar ruta"}
          </button>
        </div>
      </div>

      {result&&(
        <div className="card fadeIn">
          <div className="sl">Resultado del viaje</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
            {[
              {l:"Distancia",v:`${result.dist} km`},
              {l:"Tiempo",v:`${Math.floor(result.mins/60)}h ${result.mins%60}min`},
              {l:"Consumo",v:`${result.kwh} kWh`},
              {l:"Coste energía",v:`${result.cost}€`},
            ].map((s,i)=>(
              <div key={i} style={{background:"#091420",borderRadius:10,padding:"10px 12px"}}>
                <div className="mono" style={{fontSize:15,color:"#00e5a0",fontWeight:700}}>{s.v}</div>
                <div style={{fontSize:11,color:"#4a6a8a",marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{padding:12,borderRadius:10,background:result.ok?"#001f14":"#1f0a0a",border:`1px solid ${result.ok?"#00e5a033":"#ff444433"}`,marginBottom:10}}>
            <div style={{fontSize:13,color:result.ok?"#00e5a0":"#ff6b6b",fontWeight:600}}>
              {result.ok?"✅ Llegas sin recargar":`⚡ Necesitas ${result.stops} parada${result.stops>1?"s":""} de carga`}
            </div>
          </div>
          <div style={{fontSize:12,color:"#8ab3d4",background:"#091420",borderRadius:10,padding:12,lineHeight:1.5}}>💡 {result.tip}</div>
        </div>
      )}

      <div className="card">
        <div className="sl">Resumen energético actual</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[
            {l:"Batería disponible",v:`${((battery/100)*cfg.batteryCapacity).toFixed(1)} kWh`,s:`${battery}% de ${cfg.batteryCapacity} kWh`},
            {l:"Autonomía estimada",v:`${range} km`,s:`a ${cfg.efficiency} kWh/100km`},
            {l:"Coste por 100 km",v:`${(cfg.efficiency*cfg.homeKwhPrice).toFixed(2)}€`,s:`a ${cfg.homeKwhPrice}€/kWh`},
          ].map((r,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",background:"#091420",borderRadius:10}}>
              <div>
                <div style={{fontSize:13}}>{r.l}</div>
                <div style={{fontSize:11,color:"#4a6a8a",marginTop:2}}>{r.s}</div>
              </div>
              <div className="mono" style={{fontSize:14,color:"#00e5a0",fontWeight:700}}>{r.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Reusable iOS-safe custom slider for all tabs outside Dashboard
function SliderCustom({min, max, value, onChange, color, label}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{marginBottom:14}}>
      {label && <div style={{fontSize:12,color:"#8ab3d4",marginBottom:10}}>{label}</div>}
      <div style={{position:"relative",height:22,display:"flex",alignItems:"center"}}>
        <div style={{position:"absolute",left:0,right:0,height:5,borderRadius:3,background:"#1a2d4a",overflow:"hidden"}}>
          <div style={{width:`${pct}%`,height:"100%",background:color,borderRadius:3}}/>
        </div>
        <input type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)}
          className="ev-slider"
          style={{position:"relative",zIndex:1,opacity:0,width:"100%",height:22,cursor:"pointer",margin:0}}/>
        <div style={{
          position:"absolute",left:`calc(${pct}% - 11px)`,
          width:22,height:22,borderRadius:"50%",background:"#e8eaf0",
          boxShadow:`0 0 0 3px ${color}, 0 2px 8px rgba(0,0,0,0.5)`,
          pointerEvents:"none"
        }}/>
      </div>
    </div>
  );
}

// ── Charge Tab ─────────────────────────────────────────
function ChargeTab({chargeKw,setChargeKw,chargeFrom,setChargeFrom,chargeTo,setChargeTo,result,cfg}) {
  const tiers=[
    {l:"Casa 3,6kW",kw:3.6},{l:"Casa 7,4kW",kw:7.4},
    {l:`AC ${Math.min(22,cfg.maxAcCharge)}kW`,kw:Math.min(22,cfg.maxAcCharge)},
    {l:`DC ${cfg.maxDcCharge}kW`,kw:cfg.maxDcCharge},
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div className="card">
        <div className="sl">Tipo de cargador</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
          {tiers.map((t,i)=>(
            <button key={i} onClick={()=>setChargeKw(t.kw)} style={{background:chargeKw===t.kw?"#001f14":"#091420",border:`1px solid ${chargeKw===t.kw?"#00e5a0":"#1a2d4a"}`,borderRadius:10,padding:"10px 12px",cursor:"pointer",textAlign:"left",transition:"all .2s"}}>
              <div style={{fontSize:12,color:chargeKw===t.kw?"#00e5a0":"#e8eaf0",fontWeight:500}}>{t.l}</div>
              <div className="mono" style={{fontSize:11,color:"#4a6a8a",marginTop:2}}>{t.kw} kW</div>
            </button>
          ))}
        </div>
        <SliderCustom min={5} max={90} value={chargeFrom} onChange={setChargeFrom} color="#00b4d8" label={`Desde: ${chargeFrom}%`}/>
        <SliderCustom min={chargeFrom+5} max={100} value={chargeTo} onChange={v=>setChargeTo(Math.max(v,chargeFrom+5))} color="#00e5a0" label={`Hasta: ${chargeTo}%`}/>
      </div>

      <div className="card" style={{borderColor:"#00e5a044"}}>
        <div className="sl">Estimación de carga</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
          {[{l:"Energía",v:`${result.kw} kWh`,i:"⚡"},{l:"Tiempo",v:`${result.time} min`,i:"⏱️"},{l:"Coste",v:`${result.cost}€`,i:"💶"}].map((r,i)=>(
            <div key={i} style={{background:"#091420",borderRadius:12,padding:"12px 8px",textAlign:"center"}}>
              <div style={{fontSize:20,marginBottom:6}}>{r.i}</div>
              <div className="mono" style={{fontSize:15,fontWeight:700,color:"#00e5a0"}}>{r.v}</div>
              <div style={{fontSize:11,color:"#4a6a8a",marginTop:2}}>{r.l}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:12,padding:"10px 12px",background:"#091420",borderRadius:10,display:"flex",justifyContent:"space-between"}}>
          <span style={{fontSize:12,color:"#4a6a8a"}}>Precio/kWh configurado</span>
          <span className="mono" style={{fontSize:13,color:"#00e5a0"}}>{cfg.homeKwhPrice}€</span>
        </div>
      </div>

      <div className="card">
        <div className="sl">Consejos de carga</div>
        {[
          {t:`Carga entre ${cfg.minCharge}%-${cfg.maxCharge}% para preservar la batería.`,i:"🔋"},
          {t:"Usa la carga rápida DC solo en viajes largos.",i:"⚡"},
          {t:"Programa la carga nocturna en tarifa valle para ahorrar.",i:"🌙"},
          {t:"Precacondiciona el vehículo enchufado en invierno.",i:"🌡️"},
        ].map((c,i,a)=>(
          <div key={i} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:i<a.length-1?"1px solid #1a2d4a":"none"}}>
            <span style={{fontSize:18}}>{c.i}</span>
            <span style={{fontSize:12,color:"#8ab3d4",lineHeight:1.5}}>{c.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AI Tab ─────────────────────────────────────────────
function AITab({msgs,input,setInput,onSend,loading,chatRef}) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:12,height:"calc(100vh - 200px)"}}>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:10,paddingBottom:4}}>
        {msgs.map((m,i)=>(
          <div key={i} className="fadeIn" style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"84%",padding:"11px 15px",borderRadius:m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:m.role==="user"?"linear-gradient(135deg,#005a3c,#00805a)":"#0d1626",border:m.role==="assistant"?"1px solid #1a2d4a":"none",fontSize:13,lineHeight:1.6}}>
              {m.text}
            </div>
          </div>
        ))}
        {loading&&(
          <div style={{display:"flex"}}>
            <div style={{padding:"11px 15px",background:"#0d1626",border:"1px solid #1a2d4a",borderRadius:"16px 16px 16px 4px"}}>
              <div className="pulse" style={{display:"flex",gap:4}}>
                {[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:3,background:"#00e5a0",animationDelay:`${i*.2}s`}}/>)}
              </div>
            </div>
          </div>
        )}
        <div ref={chatRef}/>
      </div>
      <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4}}>
        {AI_SUGGESTIONS.map((s,i)=><button key={i} className="tag" onClick={()=>onSend(s)}>{s}</button>)}
      </div>
      <div style={{display:"flex",gap:10}}>
        <input className="ifield" placeholder="Pregunta algo..." value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&!loading&&onSend()} style={{flex:1}}/>
        <button className="btn" onClick={()=>onSend()} disabled={loading||!input.trim()} style={{width:"auto",padding:"12px 18px"}}>➤</button>
      </div>
    </div>
  );
}

// ── Settings Tab ───────────────────────────────────────
// NRow is defined OUTSIDE SettingsTab so React never recreates it on re-render.
// Inputs use defaultValue (uncontrolled) — no state on every keystroke, no focus loss.
function NRow({label, fieldKey, unit, hint, refs}) {
  return (
    <div className="srow">
      <div style={{flex:1,paddingRight:12}}>
        <div style={{fontSize:13}}>{label}</div>
        {hint&&<div style={{fontSize:11,color:"#4a6a8a",marginTop:2}}>{hint}</div>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
        <input
          ref={el => { if(el) refs.current[fieldKey] = el; }}
          type="number"
          defaultValue={refs.current.__initial?.[fieldKey] ?? ""}
          placeholder="—"
          className="nfield"
          inputMode="decimal"
        />
        <span style={{fontSize:11,color:"#4a6a8a",minWidth:40}}>{unit}</span>
      </div>
    </div>
  );
}

function SettingsTab({rawCfg,setCfg,saved,setSaved,onReset}) {
  // refs hold actual DOM inputs — zero re-renders while typing
  const refs = useRef({ __initial: rawCfg });

  // When parent resets, update DOM inputs directly without re-render
  useEffect(() => {
    refs.current.__initial = rawCfg;
    Object.keys(rawCfg).forEach(k => {
      if (refs.current[k]) refs.current[k].value = rawCfg[k] ?? "";
    });
  }, [rawCfg]);

  const collectAll = () => {
    const out = {};
    Object.keys(rawCfg).forEach(k => {
      if (k === "vehicleName") {
        out[k] = refs.current[k]?.value ?? rawCfg[k];
      } else {
        out[k] = refs.current[k]?.value ?? rawCfg[k];
      }
    });
    return out;
  };

  const handleSave = () => {
    setCfg(collectAll());
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>

      <div className="card">
        <div className="sl">🚗 Vehículo</div>
        <div className="srow">
          <div style={{flex:1,paddingRight:12}}>
            <div style={{fontSize:13}}>Nombre del vehículo</div>
            <div style={{fontSize:11,color:"#4a6a8a",marginTop:2}}>Aparece en el encabezado</div>
          </div>
          <input
            ref={el => { if(el) refs.current["vehicleName"] = el; }}
            type="text"
            defaultValue={rawCfg.vehicleName ?? ""}
            placeholder="Ej: Renault Zoe"
            className="tfield"
          />
        </div>
        <NRow label="Capacidad de batería" fieldKey="batteryCapacity" unit="kWh" hint="kWh totales de la batería" refs={refs}/>
        <NRow label="Autonomía real" fieldKey="realRange" unit="km" hint="Tu autonomía media real" refs={refs}/>
        <NRow label="Eficiencia media" fieldKey="efficiency" unit="kWh/100km" hint="Tu consumo real habitual" refs={refs}/>
        <NRow label="Carga AC máxima" fieldKey="maxAcCharge" unit="kW" refs={refs}/>
        <NRow label="Carga DC máxima" fieldKey="maxDcCharge" unit="kW" refs={refs}/>
      </div>

      <div className="card">
        <div className="sl">💶 Tarifas eléctricas</div>
        <NRow label="Precio kWh en casa" fieldKey="homeKwhPrice" unit="€/kWh" hint="Tarifa valle o tarifa plana" refs={refs}/>
        <NRow label="Precio kWh punta" fieldKey="peakKwhPrice" unit="€/kWh" hint="Tarifa en horas punta" refs={refs}/>
      </div>

      <div className="card">
        <div className="sl">🔋 Hábitos de carga</div>
        <NRow label="Mínimo recomendado" fieldKey="minCharge" unit="%" hint="No bajar de este nivel" refs={refs}/>
        <NRow label="Máximo diario" fieldKey="maxCharge" unit="%" hint="Límite para el día a día" refs={refs}/>
      </div>

      <div className="card">
        <div className="sl">🗺️ Preferencias de ruta</div>
        <NRow label="Velocidad media" fieldKey="avgSpeed" unit="km/h" hint="Para el cálculo de tiempos" refs={refs}/>
        <NRow label="Tiempo por parada" fieldKey="stopTime" unit="min" hint="Minutos por recarga en ruta" refs={refs}/>
      </div>

      <button className="btn" onClick={handleSave}>
        {saved ? "✅ Guardado correctamente" : "Guardar ajustes"}
      </button>
      <button onClick={onReset} style={{background:"none",border:"1px solid #1a2d4a",borderRadius:10,padding:12,color:"#4a6a8a",fontSize:13,cursor:"pointer",fontFamily:"inherit",marginTop:4}}>
        Limpiar todos los campos
      </button>
    </div>
  );
}
