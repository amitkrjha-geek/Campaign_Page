'use client';
import React from 'react';
import Link from 'next/link';
import { C, Ico, Pill, Btn, HeroBanner } from './lib.jsx';
import { CAMPAIGNS } from './data.js';

export default function CatalogMobile() {
  const featured = CAMPAIGNS[0];
  const rest = CAMPAIGNS.slice(1);
  const filters = [
    {label:'All', count:CAMPAIGNS.length, active:true},
    {label:'Live', count:CAMPAIGNS.filter(c=>c.status==='Live').length},
    {label:'Upcoming', count:CAMPAIGNS.filter(c=>c.status==='Upcoming').length},
    {label:'Past', count:CAMPAIGNS.filter(c=>c.status==='Past').length},
    {label:'Following', count:2},
  ];

  return (
    <div style={{
      width:'100%', minHeight:'100vh', background:C.bg,
      fontFamily:'Inter, system-ui, sans-serif', position:'relative',
    }}>
      {/* Top bar */}
      <div style={{
        position:'sticky', top:0, zIndex:10, background:'rgba(255,255,255,0.92)',
        backdropFilter:'blur(8px)', WebkitBackdropFilter:'blur(8px)',
        height:50, display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 14px', borderBottom:`1px solid ${C.line}`,
      }}>
        <Link href="/" style={{display:'flex', alignItems:'center', gap:8, textDecoration:'none'}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="4" cy="8" r="2" fill={C.ink}/><circle cx="4" cy="16" r="2" fill={C.ink}/>
            <circle cx="10" cy="4" r="2" fill={C.ink}/><circle cx="10" cy="12" r="2" fill={C.ink}/>
            <circle cx="10" cy="20" r="2" fill={C.ink}/>
            <circle cx="16" cy="8" r="2" fill={C.ink}/><circle cx="16" cy="16" r="2" fill={C.ink}/>
          </svg>
          <div style={{fontWeight:700, fontSize:16, letterSpacing:-0.3, color:C.ink}}>Docfliq</div>
        </Link>
        <div style={{display:'flex', gap:14, alignItems:'center'}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3-3"/></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.8"><path d="M6 8a6 6 0 0112 0v5l2 3H4l2-3V8zM10 19a2 2 0 004 0"/></svg>
        </div>
      </div>

      {/* Header */}
      <div style={{padding:'24px 18px 22px', background:'#fff', borderBottom:`1px solid ${C.line}`}}>
        <div style={{fontSize:10.5, fontWeight:600, color:C.inkSoft, letterSpacing:1.5, textTransform:'uppercase', marginBottom:8}}>Brand campaigns</div>
        <div style={{fontSize:26, fontWeight:700, color:C.ink, letterSpacing:-0.5, fontFamily:'Georgia, serif', lineHeight:1.1, marginBottom:8}}>
          Educational initiatives, peer-reviewed and clinician-led.
        </div>
        <div style={{fontSize:13, color:C.inkSoft, lineHeight:1.55}}>
          Each campaign is a bounded series of events, courses, and posts curated by a sponsor brand and reviewed by an independent faculty board.
        </div>
      </div>

      {/* Featured */}
      <div style={{padding:'22px 16px 0'}}>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:12}}>
          <span style={{width:14, height:1, background:C.ink}}/>
          <span style={{fontSize:10.5, fontWeight:600, color:C.ink, letterSpacing:1.5, textTransform:'uppercase'}}>Featured this month</span>
        </div>
        <div style={{
          background:'#fff', border:`1px solid ${C.line}`, borderRadius:14, overflow:'hidden',
        }}>
          <div style={{height:170}}>
            <HeroBanner campaign={featured} height={170}/>
          </div>
          <div style={{padding:'18px 20px 20px'}}>
            <div style={{display:'flex', gap:6, flexWrap:'wrap', marginBottom:12}}>
              <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>Live now</Pill>
              <Pill small>{featured.speciality}</Pill>
              <Pill small>{featured.region}</Pill>
            </div>
            <div style={{fontSize:10.5, fontWeight:600, color:C.inkSoft, letterSpacing:1.2, textTransform:'uppercase', marginBottom:5}}>{featured.kicker}</div>
            <div style={{fontSize:24, fontWeight:700, color:C.ink, letterSpacing:-0.4, fontFamily:'Georgia, serif', lineHeight:1.1, marginBottom:10}}>{featured.title}</div>
            <div style={{fontSize:13, color:C.inkSoft, lineHeight:1.6, marginBottom:14}}>{featured.summary}</div>
            <div style={{
              display:'grid', gridTemplateColumns:'repeat(4, 1fr)',
              paddingTop:14, paddingBottom:16, borderTop:`1px solid ${C.lineSoft}`,
            }}>
              {featured.stats.map(([n,l],i)=>(
                <div key={l} style={{
                  textAlign:'center',
                  borderLeft: i===0 ? 'none' : `1px solid ${C.lineSoft}`,
                }}>
                  <div style={{fontSize:18, fontWeight:700, color:C.ink, fontFamily:'Georgia, serif', lineHeight:1}}>{n}</div>
                  <div style={{fontSize:9.5, color:C.inkSoft, marginTop:4, letterSpacing:0.2}}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{display:'flex', gap:8}}>
              <Btn tone="primary" full href={`/campaigns/${featured.id}`}>Open campaign</Btn>
              <Btn>{Ico.plus}</Btn>
            </div>
          </div>
        </div>
      </div>

      {/* Filter row */}
      <div style={{padding:'22px 0 14px'}}>
        <div style={{display:'flex', gap:6, overflowX:'auto', padding:'0 16px 4px'}}>
          {filters.map((f) => (
            <div key={f.label} style={{
              padding:'7px 13px', borderRadius:999, fontSize:12.5, whiteSpace:'nowrap',
              background: f.active ? C.ink : '#fff',
              color: f.active ? '#fff' : C.ink,
              border:`1px solid ${f.active ? C.ink : C.line}`,
              fontWeight: f.active ? 500 : 400, cursor:'pointer',
              display:'flex', alignItems:'center', gap:6, flexShrink:0,
            }}>
              {f.label}
              <span style={{fontSize:10.5, color: f.active ? 'rgba(255,255,255,0.6)' : C.inkMute, fontWeight:500}}>{f.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid (single column on mobile) */}
      <div style={{padding:'0 16px 32px', display:'flex', flexDirection:'column', gap:14}}>
        {rest.map((campaign) => (
          <Link key={campaign.id} href={`/campaigns/${campaign.id}`} style={{textDecoration:'none', color:'inherit'}}>
            <div style={{
              background:'#fff', border:`1px solid ${C.line}`, borderRadius:12, overflow:'hidden',
            }}>
              <div style={{height:130, position:'relative'}}>
                <HeroBanner campaign={campaign} height={130}/>
                <div style={{position:'absolute', top:12, right:12}}>
                  {campaign.status === 'Live' && <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>Live</Pill>}
                  {campaign.status === 'Upcoming' && <Pill tone="dark" small>Upcoming</Pill>}
                  {campaign.status === 'Past' && <Pill tone="ghost" small>Past</Pill>}
                </div>
              </div>
              <div style={{padding:'16px 18px 14px'}}>
                <div style={{fontSize:11, color:C.inkSoft, fontWeight:500, marginBottom:5, display:'flex', alignItems:'center', gap:6}}>
                  <span>{campaign.brand}</span>
                  <span style={{color:C.inkMute}}>·</span>
                  <span>{campaign.speciality}</span>
                </div>
                <div style={{fontSize:17, fontWeight:700, color:C.ink, letterSpacing:-0.3, fontFamily:'Georgia, serif', lineHeight:1.2, marginBottom:8}}>{campaign.title}</div>
                <div style={{fontSize:12.5, color:C.inkSoft, lineHeight:1.55, marginBottom:12, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden'}}>{campaign.summary}</div>
                <div style={{display:'flex', gap:14, paddingTop:10, borderTop:`1px solid ${C.lineSoft}`, fontSize:11.5, color:C.inkSoft, alignItems:'center'}}>
                  <span style={{display:'inline-flex', alignItems:'center', gap:5}}>{Ico.cal} {campaign.eventCount} events</span>
                  {campaign.courseCount > 0 && <span style={{display:'inline-flex', alignItems:'center', gap:5}}>{Ico.play} {campaign.courseCount} courses</span>}
                  <span style={{marginLeft:'auto', display:'inline-flex', alignItems:'center', gap:5}}>{Ico.user} {campaign.followers > 1000 ? (campaign.followers/1000).toFixed(1)+'k' : campaign.followers}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
        <div style={{
          textAlign:'center', padding:14, fontSize:13, color:C.ink,
          border:`1px dashed ${C.line}`, borderRadius:10, fontWeight:500,
        }}>Load 6 more campaigns</div>
      </div>
    </div>
  );
}
