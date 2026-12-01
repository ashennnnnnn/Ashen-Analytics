"use client";
import { useEffect, useRef, useState } from "react";
const IG = "https://www.instagram.com/ashencrm/", YT = "https://www.youtube.com/@ashencrm", MAIL = "ashenoryx@gmail.com";
const ACHIEVEMENT = "Runners-up, VCT 2027 South Asia Kickoff"; // edit here if the wording needs to change
const PER: [string, number][] = [["24h", 1], ["7d", 7], ["28d", 28], ["90d", 90], ["All", 0]];
const fmt = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const when = (t: string) => new Date(t).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
function R({ children, c = "" }: { children: any; c?: string }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => { const o = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && (x.target.classList.add("in"), o.disconnect())), { threshold: 0.15 }); r.current && o.observe(r.current); return () => o.disconnect(); }, []);
  return <div ref={r} className={"rv " + c}>{children}</div>;
}
function Chart({ rows, k }: { rows: any[]; k: string }) {
  const [h, setH] = useState<number | null>(null);
  if (rows.length < 2) return <p className="mut" style={{ fontSize: 13, marginTop: 14 }}>The graph appears once two snapshots are saved in this range.</p>;
  const v = rows.map(x => +x[k]), mn = Math.min(...v), mx = Math.max(...v), W = 600, H = 150;
  const pt = (i: number) => [(i / (rows.length - 1)) * W, H - 10 - (mx === mn ? 0.5 : (v[i] - mn) / (mx - mn)) * (H - 24)];
  const at = (x: number, el: Element) => { const b = el.getBoundingClientRect(); setH(Math.max(0, Math.min(rows.length - 1, Math.round(((x - b.left) / b.width) * (rows.length - 1))))); };
  return <div className="chart"><svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" onMouseMove={e => at(e.clientX, e.currentTarget)} onTouchMove={e => at(e.touches[0].clientX, e.currentTarget)} onMouseLeave={() => setH(null)}>
    <path pathLength={1} d={rows.map((_, i) => (i ? "L" : "M") + pt(i).join(" ")).join("")} />{h !== null && <circle cx={pt(h)[0]} cy={pt(h)[1]} r="5" />}</svg>
    <div className="tip">{h !== null ? `${when(rows[h].taken_at)}: ${fmt(v[h])}` : "Hover or touch the line for exact values"}</div></div>;
}
function M({ label, all, k, days, chart }: { label: string; all: any[]; k: string; days: number; chart?: boolean }) {
  const rows = all.filter(x => x[k] != null);
  if (!rows.length) return <R c="m"><small>{label}</small><div className="n mut">—</div><small>Not available yet. Waiting for the first successful update.</small></R>;
  const cur = rows[rows.length - 1], t = new Date(cur.taken_at).getTime();
  const prev = days ? [...rows].reverse().find(x => new Date(x.taken_at).getTime() <= t - days * 864e5) : rows[0];
  const ok = prev && prev !== cur, abs = ok ? +cur[k] - +prev[k] : 0, pct = ok && +prev[k] > 0 ? (abs / +prev[k]) * 100 : null;
  const cls = !ok || abs === 0 ? "z" : abs > 0 ? "u" : "dn", stale = Date.now() - t > 3 * 864e5;
  const view = rows.filter(x => !days || new Date(x.taken_at).getTime() >= t - days * 864e5);
  return <R c="m"><small>{label}</small><div className="n">{fmt(+cur[k])}</div>
    <div className={"g " + cls}>{!ok ? "No earlier data for this range yet" : `${abs > 0 ? "↑" : abs < 0 ? "↓" : "–"} ${pct === null ? "n/a" : Math.abs(pct).toFixed(1) + "%"}   ${abs > 0 ? "+" : ""}${fmt(abs)}`}</div>
    <small>Updated {when(cur.taken_at)}</small>{stale && <div className="stale">Stale: last successful update shown</div>}
    {chart && <Chart rows={view} k={k} />}</R>;
}
export default function Home() {
  const [d, setD] = useState<any>(null), [p, setP] = useState(28), [busy, setBusy] = useState(false), [nav, setNav] = useState(false), [f, setF] = useState("all");
  const load = () => fetch("/api/stats").then(r => r.json()).then(setD).catch(() => setD({ snapshots: [], content: [], error: true }));
  useEffect(() => { load(); const s = () => setNav(scrollY > 40); addEventListener("scroll", s); return () => removeEventListener("scroll", s); }, []);
  const go = async () => { setBusy(true); await fetch("/api/refresh", { method: "POST" }).catch(() => 0); await load(); setBusy(false); };
  const S = (pl: string) => (d?.snapshots || []).filter((x: any) => x.platform === pl);
  const yt = S("youtube"), ig = S("instagram"), l = (a: any[]) => a[a.length - 1];
  const comb = (l(yt)?.followers ?? 0) + (l(ig)?.followers ?? 0);
  const items = (d?.content || []).filter((c: any) => f === "all" || c.platform === f);
  return (<main>
    <nav className={nav ? "solid" : ""}><b>ASHEN</b><div>{["about", "numbers", "content", "contact"].map(x => <a key={x} href={"#" + x}>{x.toUpperCase()}</a>)}</div></nav>
    <section className="hero"><h1 className="d">Ashen</h1><div className="s">a voice of its own</div>
      <h2>GAMING. ENTERTAINMENT. A VOICE OF ITS OWN.</h2><p>Creating entertainment through gaming, character performances, comedy and voice acting.</p>
      <div className="links"><a className="btn" href={IG} target="_blank" rel="noreferrer">Instagram</a><a className="btn" href={YT} target="_blank" rel="noreferrer">YouTube</a></div><div className="scroll">SCROLL</div></section>
    <section id="about" className="about"><R><h2 className="d">More than just gameplay.</h2>
      <p>ASHEN is a VALORANT creator who performs, not just plays. Character impersonations, gaming voiceovers and voice trolling sit alongside Hinglish comedy rooted in Indian gaming culture, and livestreams that turn chat into a community.</p>
      <div className="tags">{["VALORANT", "Impersonations", "Voice acting", "Voice trolling", "Hinglish comedy", "Indian gaming culture", "Livestreaming"].map(t => <span key={t}>{t}</span>)}</div>
      <div className="kryon">Part of KRYON Esports<small>{ACHIEVEMENT}</small></div></R>
      <R c="photo"><img src="/ashen-portrait.png" alt="Ashen in KRYON Esports jersey" /></R></section>
    <section id="numbers"><div className="bar"><div><div className="s" style={{ fontSize: 48, color: "var(--grape)" }}>the numbers</div><h2 className="d hd">Updated by itself.</h2></div>
      <div><div className="per">{PER.map(([n, v]) => <button key={n} className={p === v ? "on" : ""} onClick={() => setP(v)}>{n}</button>)}</div>
      <button className="btn" style={{ marginTop: 12 }} onClick={go} disabled={busy}>{busy ? "Refreshing…" : "Refresh now"}</button></div></div>
      {d?.error && <p className="stale">Live data is unavailable right now. Showing the last saved values.</p>}
      <R><small className="mut">Combined platform audience (Instagram followers + YouTube subscribers, not unique people)</small><div className="d comb">{comb ? fmt(comb) : "—"}</div></R>
      <div className="grid"><M label="Instagram followers (@ashencrm)" all={ig} k="followers" days={p} chart /><M label="YouTube subscribers (@ashencrm)" all={yt} k="followers" days={p} chart />
        <M label="YouTube total channel views" all={yt} k="views" days={p} chart /><M label="Instagram posts" all={ig} k="posts" days={p} /><M label="YouTube videos" all={yt} k="posts" days={p} /></div>
      <p className="note">Sources: Instagram Graph API and YouTube Data API, saved daily. Growth compares the latest value with the closest earlier snapshot in the chosen range. Instagram views are not shown because they are not part of this integration yet.</p></section>
    <section id="content"><div className="s" style={{ fontSize: 48, color: "var(--grape)" }}>the work</div><h2 className="d hd">Made to be watched. Built to be remembered.</h2>
      <div className="per" style={{ marginTop: 24 }}>{["all", "youtube", "instagram"].map(x => <button key={x} className={f === x ? "on" : ""} onClick={() => setF(x)}>{x[0].toUpperCase() + x.slice(1)}</button>)}</div>
      {!d ? <p className="empty">Loading content…</p> : !items.length ? <p className="empty">No content yet. It appears after the first successful update.</p> :
        <div className="rail">{items.map((c: any) => <a key={c.id} className="card" href={c.url} target="_blank" rel="noreferrer"><div className="im">{c.thumb && <img src={c.thumb} alt="" loading="lazy" />}</div>
          <b>{c.title || "Untitled"}</b><small>{c.platform === "youtube" ? "YouTube" : "Instagram"}{c.views != null ? ` · ${fmt(c.views)} views` : c.likes != null ? ` · ${fmt(c.likes)} likes` : ""}{c.published_at ? ` · ${new Date(c.published_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}` : ""}</small></a>)}</div>}</section>
    <section id="contact" className="dark"><R><div className="s" style={{ fontSize: 48, color: "var(--smoke)" }}>work with me</div><h2 className="d hd">Let’s create something worth remembering.</h2>
      <p style={{ maxWidth: "46ch", marginTop: 24 }}>Creative campaigns, gaming integrations, voice-led storytelling and entertainment built around your brand.</p>
      <ul>{["Sponsored Reels", "Gaming product integrations", "Voiceover campaigns", "Character-based advertising", "Gaming gear demonstrations", "Sponsored livestreams", "Cross-platform campaigns", "Creative storytelling"].map(x => <li key={x}>{x}</li>)}</ul>
      <div className="links"><a className="btn" href={"mailto:" + MAIL}>{MAIL}</a><a className="btn" href={IG} target="_blank" rel="noreferrer">Instagram</a><a className="btn" href={YT} target="_blank" rel="noreferrer">YouTube</a></div></R></section>
    <footer><div className="s">Ashen</div><small>© {new Date().getFullYear()} ASHEN · KRYON Esports</small></footer>
  </main>);
}
