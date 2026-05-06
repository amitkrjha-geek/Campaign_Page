'use client';
import React from 'react';
import Link from 'next/link';
import { C, Ico, Pill, Btn, HeroBanner } from './lib.jsx';
import { findCampaign, LPA, LPA_EVENTS, LPA_COURSES, LPA_FACULTY, LPA_POSTS } from './data.js';

export default function DetailMobile({ campaignId }) {
  const c = findCampaign(campaignId) || LPA;
  const [tab, setTab] = React.useState('Upcoming');
  const [following, setFollowing] = React.useState(false);
  const events = LPA_EVENTS.filter((e) => {
    if (tab === 'Live') return e.tone === 'live';
    if (tab === 'Upcoming') return e.tone === 'upcoming' || e.tone === 'live';
    if (tab === 'Past') return e.tone === 'past';
    return true;
  });

  return (
    <div style={{
      width:'100%', minHeight:'100vh', background:C.bg,
      fontFamily:'Inter, system-ui, sans-serif', position:'relative',
      paddingBottom:60,
    }}>
      {/* Top bar */}
      <div style={{
        position:'sticky', top:0, zIndex:10, background:'rgba(255,255,255,0.92)',
        backdropFilter:'blur(8px)', WebkitBackdropFilter:'blur(8px)',
        height:50, display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 14px', borderBottom:`1px solid ${C.line}`,
      }}>
        <Link href="/" style={{display:'inline-flex', alignItems:'center'}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2"><path d="M15 6l-6 6 6 6"/></svg>
        </Link>
        <div style={{display:'flex', gap:14, alignItems:'center'}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.8"><circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 11l8-4M8 13l8 4"/></svg>
        </div>
      </div>

      {/* 1. Banner */}
      <div style={{height:200, position:'relative'}}>
        <HeroBanner campaign={c} height={200}/>
      </div>

      {/* 2. Info + 3. Follow */}
      <div style={{padding:'18px 16px 16px', background:'#fff'}}>
        <div style={{display:'flex', gap:6, flexWrap:'wrap', marginBottom:12}}>
          <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>Live: Ep 01</Pill>
          <Pill small>{c.speciality}</Pill>
          <Pill small>CME</Pill>
          <Pill small>Free</Pill>
        </div>
        <div style={{fontSize:13.5, color:C.ink, lineHeight:1.65, marginBottom:14}}>
          A 6-episode CME series on <b>Lipoprotein(a)</b>, present in 1 in 5 adults and not corrected by statins. Designed by an independent faculty board.
        </div>
        <div style={{display:'flex', gap:8, marginBottom:14}}>
          <button onClick={()=>setFollowing(!following)} style={{
            flex:1, padding:'11px 14px', borderRadius:8, fontSize:13.5, fontWeight:500,
            background: following ? '#fff' : C.ink,
            color: following ? C.ink : '#fff',
            border:`1px solid ${C.ink}`, cursor:'pointer', fontFamily:'inherit',
            display:'inline-flex', alignItems:'center', justifyContent:'center', gap:6,
          }}>
            {following ? Ico.check : Ico.plus}
            {following ? 'Following' : 'Follow campaign'}
          </button>
          <button style={{
            width:42, padding:0, borderRadius:8, background:'#fff', color:C.ink,
            border:`1px solid ${C.line}`, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center',
          }}>{Ico.share}</button>
        </div>
        {/* Stats strip */}
        <div style={{
          display:'grid', gridTemplateColumns:'repeat(4, 1fr)',
          paddingTop:14, borderTop:`1px solid ${C.lineSoft}`,
        }}>
          {c.stats.map(([n,l],i)=>(
            <div key={l} style={{
              textAlign:'center',
              borderLeft: i===0 ? 'none' : `1px solid ${C.lineSoft}`,
            }}>
              <div style={{fontSize:18, fontWeight:700, color:C.ink, fontFamily:'Georgia, serif', lineHeight:1}}>{n}</div>
              <div style={{fontSize:10, color:C.inkSoft, marginTop:3, letterSpacing:0.2}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky section nav */}
      <div style={{
        position:'sticky', top:50, zIndex:9, background:'#fff',
        borderBottom:`1px solid ${C.line}`, borderTop:`1px solid ${C.line}`,
        padding:'0 4px', display:'flex', overflowX:'auto',
      }}>
        {[
          ['About','active'], ['Events',null], ['Courses',null], ['Faculty',null], ['Posts',null],
        ].map(([s,a]) => (
          <div key={s} style={{
            padding:'12px 14px', fontSize:13, fontWeight: a ? 600 : 400,
            color: a ? C.ink : C.inkSoft,
            borderBottom: a ? `2px solid ${C.ink}` : '2px solid transparent',
            whiteSpace:'nowrap',
          }}>{s}</div>
        ))}
      </div>

      {/* 4. Events */}
      <SectionM title="Events" sub={`${LPA_EVENTS.length} sessions · ${LPA_EVENTS.filter(e=>e.tone==='past').length} recorded`}>
        <div style={{display:'flex', gap:6, marginBottom:12, overflowX:'auto', paddingBottom:2}}>
          {['Upcoming','Past'].map((t) => {
            const isOn = tab === t;
            return (
              <button key={t} onClick={()=>setTab(t)} style={{
                padding:'6px 13px', borderRadius:999, fontSize:12, whiteSpace:'nowrap',
                background: isOn ? C.ink : '#fff',
                color: isOn ? '#fff' : C.inkSoft,
                border:`1px solid ${isOn ? C.ink : C.line}`,
                fontWeight:500, fontFamily:'inherit', cursor:'pointer',
              }}>{t}</button>
            );
          })}
        </div>
        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          {events.slice(0,3).map((e,i) => <EventRowM key={i} e={e}/>)}
          <div style={{
            padding:'11px', textAlign:'center', fontSize:12.5, color:C.ink,
            border:`1px dashed ${C.line}`, borderRadius:10, fontWeight:500,
          }}>See all {events.length} →</div>
        </div>
      </SectionM>

      {/* 5. Courses */}
      {c.courseCount > 0 && (
        <SectionM title="Courses" sub={`${LPA_COURSES.length} self-paced`}>
          <div style={{display:'flex', gap:10, overflowX:'auto', margin:'0 -16px', padding:'0 16px 4px'}}>
            {LPA_COURSES.map((co,i) => (
              <div key={i} style={{
                width:200, flexShrink:0,
                background:'#fff', border:`1px solid ${C.line}`, borderRadius:10, overflow:'hidden',
              }}>
                <div style={{height:96, background:co.hue, padding:8, display:'flex', justifyContent:'space-between', alignItems:'flex-start', position:'relative'}}>
                  <span style={{background:'#fff', padding:'2px 7px', borderRadius:3, fontSize:9.5, fontWeight:700, color:C.ink}}>{co.free ? 'FREE' : 'CME'}</span>
                  <div style={{position:'absolute', bottom:8, right:8, width:28, height:28, borderRadius:999, background:'rgba(255,255,255,0.9)', display:'flex', alignItems:'center', justifyContent:'center'}}>{Ico.play}</div>
                </div>
                <div style={{padding:12}}>
                  <div style={{fontSize:9.5, color:C.inkSoft, marginBottom:4, letterSpacing:0.5, textTransform:'uppercase', fontWeight:600}}>{co.tag}</div>
                  <div style={{fontSize:12.5, fontWeight:600, color:C.ink, lineHeight:1.3, marginBottom:8, minHeight:48, display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden'}}>{co.title}</div>
                  <div style={{fontSize:11, color:C.inkSoft, display:'flex', justifyContent:'space-between'}}>
                    <span style={{display:'inline-flex', alignItems:'center', gap:4}}>{Ico.star} {co.rating}</span>
                    <span>{co.lessons} lessons</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionM>
      )}

      {/* 6. Faculty */}
      <SectionM title="Faculty" sub="5 GCC clinicians">
        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          {LPA_FACULTY.map((f,i)=>(
            <div key={i} style={{display:'flex', alignItems:'center', gap:12}}>
              <div style={{
                width:42, height:42, borderRadius:999, background:f.c,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:700, color:C.ink, fontSize:13, flexShrink:0,
                fontFamily:'Georgia, serif',
              }}>{f.i}</div>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontSize:13, fontWeight:600, color:C.ink, lineHeight:1.3}}>{f.n}</div>
                <div style={{fontSize:11, color:C.inkSoft, lineHeight:1.4}}>{f.r}</div>
              </div>
              <button style={{
                fontSize:11.5, padding:'5px 12px', borderRadius:999, background:'#fff',
                color:C.ink, border:`1px solid ${C.line}`, cursor:'pointer', fontFamily:'inherit',
              }}>Follow</button>
            </div>
          ))}
        </div>
      </SectionM>

      {/* 7. Posts */}
      <SectionM title="From the campaign" sub="Articles, announcements & resources">
        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          {LPA_POSTS.map((p,i) => (
            <div key={i} style={{background:'#fff', border:`1px solid ${C.line}`, borderRadius:10, padding:14}}>
              <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:8}}>
                <div style={{
                  width:24, height:24, borderRadius:6, background:c.hero.bg,
                  color:c.hero.fg, display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily:'Georgia, serif', fontWeight:700, fontSize:11,
                }}>{c.title[0]}</div>
                <span style={{fontSize:11, color:C.inkSoft, flex:1}}>{p.meta.split('·')[1]?.trim()}</span>
                <Pill tone={p.kind === 'Announcement' ? 'accent' : 'soft'} small>{p.tag}</Pill>
              </div>
              <div style={{fontSize:9.5, color:C.inkSoft, fontWeight:600, letterSpacing:0.8, textTransform:'uppercase', marginBottom:4}}>{p.kind}</div>
              <div style={{fontSize:13.5, fontWeight:600, color:C.ink, lineHeight:1.3, marginBottom:6, letterSpacing:-0.1}}>{p.title}</div>
              <div style={{fontSize:12, color:C.inkSoft, lineHeight:1.55, marginBottom:10, display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden'}}>{p.body}</div>
              <div style={{fontSize:11, color:C.inkSoft, display:'flex', justifyContent:'space-between', paddingTop:8, borderTop:`1px solid ${C.lineSoft}`}}>
                <span>{p.stats.split('·')[0].trim()}</span>
                <span style={{color:C.ink, fontWeight:600}}>Read →</span>
              </div>
            </div>
          ))}
        </div>
      </SectionM>

      {/* Sticky bottom CTA */}
      <div style={{
        position:'fixed', left:0, right:0, bottom:0, background:'#fff', borderTop:`1px solid ${C.line}`,
        padding:'10px 14px', display:'flex', gap:8, alignItems:'center', zIndex:20,
      }}>
        <div style={{flex:1, minWidth:0}}>
          <div style={{fontSize:9.5, color:C.accent, fontWeight:600, letterSpacing:0.8, textTransform:'uppercase'}}>Live now</div>
          <div style={{fontSize:13, fontWeight:600, color:C.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>Episode 01 · Lp(a) as a CV risk marker</div>
        </div>
        <Btn tone="primary">Join now</Btn>
      </div>
    </div>
  );
}

const SectionM = ({ title, sub, children }) => (
  <div style={{padding:'20px 16px', background:'#fff', borderBottom:`8px solid ${C.lineSoft}`}}>
    <div style={{marginBottom:14}}>
      <div style={{fontSize:18, fontWeight:700, color:C.ink, letterSpacing:-0.3, fontFamily:'Georgia, serif', lineHeight:1.15}}>{title}</div>
      {sub && <div style={{fontSize:12, color:C.inkSoft, marginTop:2}}>{sub}</div>}
    </div>
    {children}
  </div>
);

const EventRowM = ({ e }) => {
  const isLive = e.tone === 'live';
  const isPast = e.tone === 'past';
  return (
    <div style={{
      border:`1px solid ${isLive ? '#FECDCA' : C.line}`,
      borderRadius:10, padding:'12px 14px', display:'flex', gap:12,
      borderLeft: isLive ? `3px solid ${C.accent}` : `1px solid ${C.line}`,
      background:'#fff',
    }}>
      <div style={{
        width:48, height:54, borderRadius:8,
        background: isPast ? C.lineSoft : C.bg,
        border:`1px solid ${isPast ? C.lineSoft : C.line}`,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        flexShrink:0,
      }}>
        <div style={{fontSize:8.5, color:C.inkSoft, fontWeight:600, letterSpacing:0.6, textTransform:'uppercase'}}>{e.date.split(' ')[0]}</div>
        <div style={{fontSize:18, fontWeight:700, color:C.ink, lineHeight:1, fontFamily:'Georgia, serif'}}>{e.date.split(' ')[1]}</div>
      </div>
      <div style={{flex:1, minWidth:0}}>
        <div style={{display:'flex', gap:6, alignItems:'center', marginBottom:3}}>
          <span style={{fontSize:10, color:C.inkSoft, fontWeight:600, letterSpacing:0.5}}>{e.ep}</span>
          {isLive && <Pill tone="accent" small><span style={{display:'inline-block', width:4, height:4, borderRadius:999, background:C.accent}}/>LIVE</Pill>}
          {isPast && <Pill tone="ghost" small>Recorded</Pill>}
        </div>
        <div style={{fontSize:12.5, fontWeight:600, color:C.ink, lineHeight:1.35, marginBottom:5, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden'}}>{e.title}</div>
        <div style={{fontSize:10.5, color:C.inkSoft, marginBottom:8}}>{e.speaker} · {e.time}</div>
        <div style={{display:'flex', gap:6}}>
          {isLive ? <Btn tone="primary" small>Join now</Btn>
            : isPast ? <Btn small>{Ico.play} Watch</Btn>
            : <Btn tone="primary" small>RSVP</Btn>}
          <Btn small>{Ico.cal}</Btn>
        </div>
      </div>
    </div>
  );
};
