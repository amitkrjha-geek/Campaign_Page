'use client';
import React from 'react';
import Link from 'next/link';

export const C = {
  bg: '#FAFAFA',
  card: '#FFFFFF',
  ink: '#0B1220',
  inkSoft: '#475467',
  inkMute: '#98A2B3',
  line: '#EAECF0',
  lineSoft: '#F2F4F7',
  chip: '#F4F4F5',
  accent: '#B42318',
  accentSoft: '#FEF2F2',
};

export const Ico = {
  globe: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>,
  cal: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
  bell: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 8a6 6 0 0112 0v5l2 3H4l2-3V8zM10 19a2 2 0 004 0"/></svg>,
  bookmark: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg>,
  share: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 11l8-4M8 13l8 4"/></svg>,
  play: <svg width="13" height="13" viewBox="0 0 24 24" fill="#0B1220"><path d="M8 5l11 7-11 7z"/></svg>,
  star: <svg width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B"><path d="M12 2l3 7 7 .5-5.5 4.5L18 21l-6-3.5L6 21l1.5-7L2 9.5 9 9z"/></svg>,
  arrow: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  plus: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>,
  check: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12l5 5L20 7"/></svg>,
  user: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>,
  clock: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
};

export const Pill = ({ children, tone, small }) => {
  const tones = {
    default: { bg: '#fff', col: C.inkSoft, bd: C.line },
    dark:    { bg: C.ink, col: '#fff', bd: C.ink },
    accent:  { bg: C.accentSoft, col: C.accent, bd: '#FECDCA' },
    ghost:   { bg: C.lineSoft, col: C.inkSoft, bd: C.lineSoft },
    soft:    { bg: '#F8F4EE', col: '#7B5436', bd: '#F0E6D6' },
  };
  const t = tones[tone] || tones.default;
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:5,
      padding: small ? '3px 9px' : '5px 11px', borderRadius:999,
      fontSize: small ? 10.5 : 12, fontWeight:500,
      background:t.bg, color:t.col, border:`1px solid ${t.bd}`,
      lineHeight:1.2,
    }}>{children}</span>
  );
};

export const Btn = ({ children, tone, small, full, icon, onClick, href, type, style: propStyle }) => {
  const tones = {
    default: { bg: '#fff', col: C.ink, bd: C.line },
    primary: { bg: C.ink, col: '#fff', bd: C.ink },
    ghost:   { bg: 'transparent', col: C.ink, bd: C.line },
    soft:    { bg: C.lineSoft, col: C.ink, bd: C.lineSoft },
  };
  const t = tones[tone] || tones.default;
  const css = {
    display:'inline-flex', alignItems:'center', justifyContent:'center', gap:6,
    padding: small ? '6px 12px' : '9px 16px',
    borderRadius:8, fontSize: small ? 12 : 13.5, fontWeight:500,
    background:t.bg, color:t.col, border:`1px solid ${t.bd}`,
    cursor:'pointer', width: full ? '100%' : 'auto', whiteSpace:'nowrap',
    lineHeight:1, fontFamily:'inherit', textDecoration:'none',
    ...(propStyle || {}),
  };
  const inner = <>{children}{icon ? <span style={{marginLeft:2}}>{Ico.arrow}</span> : null}</>;
  if (href) return <Link href={href} style={css}>{inner}</Link>;
  return <button onClick={onClick} type={type} style={css}>{inner}</button>;
};

export const HeroBanner = ({ campaign, height = 280 }) => {
  const uid = React.useId().replace(/:/g, '');
  const grad = campaign.hero;
  const gid = `g${campaign.id}-${uid}`;
  return (
    <div style={{
      width:'100%', height, position:'relative', overflow:'hidden',
      background: grad.bg, borderRadius:0,
    }}>
      <svg style={{position:'absolute', inset:0, width:'100%', height:'100%'}} preserveAspectRatio="xMidYMid slice" viewBox="0 0 600 280">
        <defs>
          <radialGradient id={gid} cx="80%" cy="0%">
            <stop offset="0" stopColor={grad.glow} stopOpacity="0.55"/>
            <stop offset="1" stopColor={grad.glow} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="600" height="280" fill={`url(#${gid})`}/>
        {[40, 70, 100, 130, 160, 190, 220].map((r,i)=>(
          <ellipse key={i} cx="500" cy="40" rx={r} ry={r*0.55} fill="none"
            stroke={grad.line} strokeWidth="0.7" strokeOpacity="0.6"/>
        ))}
      </svg>
      <div style={{
        position:'absolute', inset:0, padding:'28px 32px',
        display:'flex', flexDirection:'column', justifyContent:'space-between',
        color: grad.fg,
      }}>
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <div style={{
            width:34, height:34, borderRadius:8, background:'rgba(255,255,255,0.92)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'Georgia, serif', fontWeight:700, color:grad.bg, fontSize:14,
          }}>{campaign.brandInitial}</div>
          <div style={{fontSize:12, opacity:0.85}}>An initiative by <b style={{opacity:1}}>{campaign.brand}</b>{campaign.partner ? ` · with ${campaign.partner}` : ''}</div>
        </div>
        <div>
          <div style={{fontSize:11, fontWeight:600, letterSpacing:1.5, opacity:0.7, textTransform:'uppercase', marginBottom:6}}>{campaign.kicker}</div>
          <div style={{fontSize:36, fontWeight:700, fontFamily:'Georgia, serif', letterSpacing:-0.6, lineHeight:1.05}}>{campaign.title}</div>
        </div>
      </div>
    </div>
  );
};
