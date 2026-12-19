import { useEffect, useRef, useState } from "react";

type Fighter = "Mountain" | "Crater" | "Tiger" | "Shadow";
type Mode = "Campaign" | "Survival" | "Challenge";
type Panel = "start" | "modes" | "achievements" | "settings" | "exit" | "gifts" | "notifications" | "gold" | "gems" | "profile" | "ready";
type Profile = { name: string; level: number; xp: number; maxXp: number; gold: number; gems: number; fighter: Fighter };
type Settings = { volume: number; music: boolean; effects: boolean; motion: boolean };
export type MenuRequest =
  | { type: "start"; fighter: Fighter; mode: Mode }
  | { type: "exit" }
  | { type: "wallet"; currency: "gold" | "gems" };
export type WuxiaMenuProps = { initialProfile?: Profile; onRequest?: (request: MenuRequest) => void };

const assets = `${import.meta.env.BASE_URL}assets/`;
const initial: Profile = { name: "Player", level: 12, xp: 720, maxXp: 1000, gold: 12350, gems: 520, fighter: "Crater" };
const fighterNames: Fighter[] = ["Mountain", "Crater", "Tiger", "Shadow"];
const sections: { panel: Panel; title: string; sub: string; icon: string }[] = [
  { panel: "start", title: "Start Game", sub: "Begin your Wuxia journey", icon: "start" },
  { panel: "modes", title: "Game Modes", sub: "Story • Endless • Challenge", icon: "modes" },
  { panel: "achievements", title: "Achievements", sub: "Track your progress", icon: "trophy" },
  { panel: "settings", title: "Settings", sub: "Adjust your experience", icon: "gear" },
  { panel: "exit", title: "Exit Game", sub: "See you again!", icon: "exit" }
];
const titles: Record<Panel, string> = { start: "Choose your fighter", modes: "Game Modes", achievements: "Achievements", settings: "Settings", exit: "Exit Game", gifts: "Rewards", notifications: "Notifications", gold: "Gold", gems: "Gems", profile: "Player Profile", ready: "Ready to fight" };
const fmt = (n: number) => n.toLocaleString("en-US");
const asset = (p: string) => assets + p;
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <img draggable={false} className={`icon ${className}`} src={asset(`icons/${name}.svg`)} alt="" />;
}
function readLocal<T>(name: string, fallback: T): T {
  try { const stored = localStorage.getItem(name); return stored ? { ...fallback, ...JSON.parse(stored) } : fallback; }
  catch { return fallback; }
}
function saveLocal(name: string, value: unknown) {
  try { localStorage.setItem(name, JSON.stringify(value)); } catch { /* storage can be unavailable */ }
}
export default function App({ initialProfile, onRequest }: WuxiaMenuProps = {}) {
  const [profile, setProfile] = useState<Profile>(() => initialProfile ?? readLocal("wuxia-menu-profile", initial));
  const [settings, setSettings] = useState<Settings>(() => readLocal("wuxia-menu-settings", { volume: 75, music: true, effects: true, motion: true }));
  const [panel, setPanel] = useState<Panel | null>(null);
  const [mode, setMode] = useState<Mode>("Campaign");
  const [unread, setUnread] = useState(true);
  const [rewardClaimed, setRewardClaimed] = useState(() => readLocal("wuxia-menu-reward", { claimed: false }).claimed);
  const [status, setStatus] = useState("");
  const [nameDraft, setNameDraft] = useState(profile.name);
  const stage = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  useEffect(() => { saveLocal("wuxia-menu-profile", profile); }, [profile]);
  useEffect(() => { saveLocal("wuxia-menu-settings", settings); }, [settings]);
  useEffect(() => { saveLocal("wuxia-menu-reward", { claimed: rewardClaimed }); }, [rewardClaimed]);
  useEffect(() => {
    if (!panel) return;
    closeBtn.current?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setPanel(null); return; }
      if (event.key !== "Tab") return;
      const tabbables = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]') ?? []);
      if (!tabbables.length) return;
      const first = tabbables[0], last = tabbables[tabbables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", handler);
    return () => { document.removeEventListener("keydown", handler); };
  }, [panel]);
  useEffect(() => { if (panel === null) lastFocus.current?.focus(); }, [panel]);
  function open(p: Panel) {
    if (!panel && document.activeElement instanceof HTMLElement) lastFocus.current = document.activeElement;
    setStatus(""); if (p === "notifications") setUnread(false);
    if (p === "profile") setNameDraft(profile.name);
    if (p === "start") setMode("Campaign");
    setPanel(p);
  }
  function request(req: MenuRequest) {
    onRequest?.(req);
    window.dispatchEvent(new CustomEvent<MenuRequest>("wuxia:menu-request", { detail: req }));
  }
  function begin() {
    request({ type: "start", fighter: profile.fighter, mode });
    setPanel("ready");
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (stage.current?.requestFullscreen) await stage.current.requestFullscreen();
      else setStatus("Fullscreen is unavailable in this browser.");
    } catch { setStatus("Fullscreen is unavailable in this browser."); }
  }
  function selectMode(next: Mode) { setMode(next); setPanel("start"); }
  function toggle(key: "music" | "effects" | "motion") { setSettings(old => ({ ...old, [key]: !old[key] })); }
  const xpPercent = profile.maxXp > 0 ? Math.min(100, Math.max(0, profile.xp / profile.maxXp * 100)) : 0;

  return <main ref={stage} className={`game-screen ${settings.motion ? "" : "reduce-motion"}`} aria-label="Wuxia Combat main menu">
    <div className="backdrop" aria-hidden="true" />
    <div className="atmosphere" aria-hidden="true" />
    <div className="artwork" aria-hidden="true">
      <img className="wordmark" src={asset("branding/wuxia-combat-logo.png")} alt="" draggable={false} />
      <div className="fighter-shadow shadow-crater" />
      <div className="fighter-shadow shadow-tiger" />
      <img className="fighter crater" src={asset("characters/crater.png")} alt="" draggable={false} />
      <img className="fighter tiger" src={asset("characters/tiger.png")} alt="" draggable={false} />
    </div>
    <div className="interface" inert={panel !== null}>
      <button className="profile" onClick={() => open("profile")} aria-label={`Level ${profile.level}, ${profile.name}, profile`}>
        <div className="profile-plaque">
          <div className="profile-label">Lv. {profile.level}<span className="profile-divider">|</span><span>{profile.name}</span></div>
          <div className="xp-track" role="progressbar" aria-label="Experience" aria-valuenow={xpPercent} aria-valuemin={0} aria-valuemax={100}><div className="xp-fill" style={{ width: `${xpPercent}%` }} /></div>
        </div>
        <div className="avatar-ring"><img src={asset("avatars/crater-avatar.svg")} alt="" /></div>
      </button>
      <header className="hud" aria-label="Game resources">
        <button className="currency gold-balance" onClick={() => open("gold")} aria-label={`${fmt(profile.gold)} gold, view wallet`}>
          <Icon name="coin" className="currency-symbol"/><span>{fmt(profile.gold)}</span><Icon name="plus" className="currency-add"/>
        </button>
        <button className="currency gem-balance" onClick={() => open("gems")} aria-label={`${fmt(profile.gems)} gems, view wallet`}>
          <Icon name="gem" className="currency-symbol"/><span>{fmt(profile.gems)}</span><Icon name="plus" className="currency-add"/>
        </button>
        <button className="square-button" aria-label="Rewards" onClick={() => open("gifts")}><Icon name="gift" /></button>
        <button className="square-button" aria-label="Settings" onClick={() => open("settings")}><Icon name="gear" /></button>
        <button className="square-button" aria-label={`Notifications${unread ? ", 1 unread" : ""}`} onClick={() => open("notifications")}><Icon name="bell"/>{unread && <span className="alert-dot">!</span>}</button>
      </header>
      <nav className="menu" aria-label="Main menu">
        {sections.map((s, i) => <button key={s.panel} type="button" className={`menu-button ${i === 0 ? "primary" : ""}`} onClick={() => open(s.panel)}>
          <span className="menu-button-shape" aria-hidden="true" />
          <Icon name={s.icon} className="menu-icon"/>
          <span className="menu-copy"><strong>{s.title}</strong><small>{s.sub}</small></span>
          <Icon name="chevron" className="menu-chevron"/>
        </button>)}
      </nav>
    </div>
    <div className="tagline"><span>Fight · Improve · Become a <em>Legend</em></span></div>
    <div className="version">WUXIA COMBAT<br/><span>v1.5.0</span></div>
    {panel && <div className="modal-backdrop" onClick={() => setPanel(null)}>
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="panel-title" className="modal" onClick={e => e.stopPropagation()}>
        <button ref={closeBtn} className="close-panel" onClick={() => setPanel(null)} aria-label="Close panel"><Icon name="close"/></button>
        <h1 id="panel-title">{titles[panel]}</h1>
        {panel === "start" && <><p>Select one character for your entire {mode.toLowerCase()} run.</p>
          <div className="fighter-options">{fighterNames.map(f => <button key={f} className={`option ${profile.fighter === f ? "selected" : ""}`} onClick={() => setProfile(p => ({ ...p, fighter:f }))}><span className={`fighter-dot ${f.toLowerCase()}`}/>{f}</button>)}</div>
          <button className="action" onClick={begin}>Start {mode}</button></>}
        {panel === "modes" && <div className="panel-list">{(["Campaign","Survival","Challenge"] as Mode[]).map(m => <button key={m} className="option" onClick={() => selectMode(m)}>{m}<small>{m==="Campaign"?"The Broken Order • 30 missions":m==="Survival"?"Endless escalating waves":"Special combat trials"}</small></button>)}</div>}
        {panel === "achievements" && <><p>Sample milestones — progress will be supplied by your combat system.</p><div className="panel-list">{["First victory", "Defeat the Iron Disciple", "Survive 20 waves", "Conquer the Hollow"].map(t => <div key={t} className="achievement"><Icon name="trophy"/><span>{t}</span><small>Not yet tracked</small></div>)}</div></>}
        {panel === "settings" && <div className="panel-list">
          <label className="setting">Master volume <input aria-label="Master volume" type="range" min={0} max={100} value={settings.volume} onChange={e=>setSettings(s=>({...s,volume:Number(e.target.value)}))}/><span>{settings.volume}%</span></label>
          <label className="setting">Music <input type="checkbox" checked={settings.music} onChange={()=>toggle("music")}/></label>
          <label className="setting">Sound effects <input type="checkbox" checked={settings.effects} onChange={()=>toggle("effects")}/></label>
          <label className="setting">Menu animation <input type="checkbox" checked={settings.motion} onChange={()=>toggle("motion")}/></label>
          <button className="option" onClick={fullscreen}>Toggle fullscreen</button>
          <p className="note">Audio preferences are stored locally; connect them to the game audio system.</p>
        </div>}
        {panel === "profile" && <><p>Level {profile.level} · {profile.xp}/{profile.maxXp} XP</p><label className="setting">Display name <input className="name-input" value={nameDraft} maxLength={20} onChange={e=>setNameDraft(e.target.value)} /></label><button className="action" onClick={()=>{setProfile(p=>({...p,name:nameDraft.trim() || "Player"}));setPanel(null)}}>Save profile</button></>}
        {panel === "gifts" && <><p>Demo welcome reward: 100 gold.</p><button className="action" disabled={rewardClaimed} onClick={()=>{if(rewardClaimed)return;setProfile(p=>({...p,gold:p.gold+100}));setRewardClaimed(true);setStatus("100 demo gold added to your local balance.");}}>{rewardClaimed?"Already claimed":"Claim reward"}</button></>}
        {panel === "notifications" && <p>Welcome to Wuxia Combat. Your journey awaits.</p>}
        {(panel === "gold" || panel === "gems") && <><p className="balance-display"><Icon name={panel==="gold"?"coin":"gem"}/>{fmt(panel==="gold"?profile.gold:profile.gems)}</p><p>This is a local prototype wallet. Real rewards and purchases require integration.</p><button className="action" onClick={()=>{request({type:"wallet",currency:panel});setStatus("Wallet request emitted for host integration.")}}>View wallet</button></>}
        {panel === "exit" && <><p>Return to your device or launcher?</p><div className="actions"><button className="option" onClick={()=>setPanel(null)}>Cancel</button><button className="action" onClick={()=>{request({type:"exit"});setStatus("Exit request sent. Your game host can handle the close action.");}}>Exit</button></div></>}
        {panel === "ready" && <><p><strong>{profile.fighter}</strong> selected for <strong>{mode}</strong>.</p><p>The menu has emitted a start event. Connect this event to the existing combat engine to begin the run.</p><button className="action" onClick={()=>setPanel(null)}>Return to menu</button></>}
        {status && <p className="status" role="status">{status}</p>}
      </div>
    </div>}
  </main>;
}
