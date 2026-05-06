'use client';
import React from 'react';
import Link from 'next/link';
import { C, Ico, Pill, Btn, HeroBanner } from './lib.jsx';
import { CAMPAIGNS } from './data.js';
import { DfTopBar, DfSideNav } from './shells.jsx';

export default function CatalogDesktop() {
  const featured = CAMPAIGNS[0];
  const rest = CAMPAIGNS.slice(1);
  const filters = [
    {label:'All campaigns', count:CAMPAIGNS.length, active:true},
    {label:'Live now', count:CAMPAIGNS.filter(c=>c.status==='Live').length},
    {label:'Upcoming', count:CAMPAIGNS.filter(c=>c.status==='Upcoming').length},
    {label:'Past', count:CAMPAIGNS.filter(c=>c.status==='Past').length},
    {label:'Following', count:2},
  ];
  const specs = ['All specialties','Cardiology','Endocrinology','Oncology','Pulmonology','Psychiatry','Nephrology'];
  return (
    <div style={{width:'100%', minHeight:'100vh', background:C.bg, display:'flex', flexDirection:'column', fontFamily:'Inter, system-ui, sans-serif'}}>
      <DfTopBar tabs={['For you','Following','Campaigns']} activeTab="Campaigns"/>
      <div style={{display:'flex', flex:1, minHeight:0}}>
        <DfSideNav active="Campaigns"/>
        <div style={{flex:1, background:C.bg}}>

          {/* Catalog header band */}
          <div style={{padding:'40px 56px 28px', borderBottom:`1px solid ${C.line}`, background:'#fff'}}>
            <div style={{maxWidth:1100, margin:'0 auto'}}>
              <div style={{fontSize:11, fontWeight:600, color:C.inkSoft, letterSpacing:1.5, textTransform:'uppercase', marginBottom:8}}>Brand campaigns</div>
              <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:24, marginBottom:6}}>
                <div style={{fontSize:38, fontWeight:700, color:C.ink, letterSpacing:-0.8, fontFamily:'Georgia, serif', lineHeight:1.05, maxWidth:720}}>
                  Educational initiatives, peer-reviewed and clinician-led.
                </div>
                <Btn tone="ghost">Pitch a campaign</Btn>
              </div>
              <div style={{fontSize:14, color:C.inkSoft, lineHeight:1.55, maxWidth:560, marginTop:8}}>
                Each campaign is a bounded series of events, courses, and posts curated by a sponsor brand and reviewed by an independent faculty board.
              </div>
            </div>
          </div>

          {/* Featured strip */}
          <div style={{padding:'32px 56px 0'}}>
            <div style={{maxWidth:1100, margin:'0 auto'}}>
              <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:14}}>
                <span style={{width:16, height:1, background:C.ink}}/>
                <span style={{fontSize:11, fontWeight:600, color:C.ink, letterSpacing:1.5, textTransform:'uppercase'}}>Featured this month</span>
              </div>
              <div style={{
                background:'#fff', border:`1px solid ${C.line}`, borderRadius:14, overflow:'hidden',
                display:'grid', gridTemplateColumns:'1.1fr 1fr',
              }}>
                <div style={{padding:'36px 36px 32px', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
                  <div>
                    <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:18}}>
                      <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>Live now</Pill>
                      <Pill small>{featured.speciality}</Pill>
                      <Pill small>{featured.region}</Pill>
                    </div>
                    <div style={{fontSize:11, fontWeight:600, color:C.inkSoft, letterSpacing:1.5, textTransform:'uppercase', marginBottom:6}}>{featured.kicker}</div>
                    <div style={{fontSize:34, fontWeight:700, color:C.ink, letterSpacing:-0.6, fontFamily:'Georgia, serif', lineHeight:1.05, marginBottom:14}}>{featured.title}</div>
                    <div style={{fontSize:14, color:C.inkSoft, lineHeight:1.6, maxWidth:440, marginBottom:18}}>{featured.summary}</div>
                  </div>
                  <div>
                    <div style={{display:'flex', gap:32, marginBottom:22, paddingTop:18, borderTop:`1px solid ${C.lineSoft}`}}>
                      {featured.stats.map(([n,l])=>(
                        <div key={l}>
                          <div style={{fontSize:22, fontWeight:700, color:C.ink, fontFamily:'Georgia, serif', lineHeight:1}}>{n}</div>
                          <div style={{fontSize:11, color:C.inkSoft, marginTop:4}}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{display:'flex', gap:8}}>
                      <Btn tone="primary" icon href={`/campaigns/${featured.id}`}>Open campaign</Btn>
                      <Btn>{Ico.plus} Follow</Btn>
                    </div>
                  </div>
                </div>
                <div style={{position:'relative', minHeight:380}}>
                  <HeroBanner campaign={featured} height={420}/>
                </div>
              </div>
            </div>
          </div>

          {/* Filter row */}
          <div style={{padding:'40px 56px 0'}}>
            <div style={{maxWidth:1100, margin:'0 auto'}}>
              <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18, gap:24, flexWrap:'wrap'}}>
                <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                  {filters.map((f) => (
                    <div key={f.label} style={{
                      padding:'7px 13px', borderRadius:999, fontSize:12.5,
                      background: f.active ? C.ink : '#fff',
                      color: f.active ? '#fff' : C.ink,
                      border:`1px solid ${f.active ? C.ink : C.line}`,
                      fontWeight: f.active ? 500 : 400, cursor:'pointer',
                      display:'flex', alignItems:'center', gap:6,
                    }}>
                      {f.label}
                      <span style={{
                        fontSize:10.5, color: f.active ? 'rgba(255,255,255,0.6)' : C.inkMute, fontWeight:500,
                      }}>{f.count}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:'flex', alignItems:'center', gap:6}}>
                  <span style={{fontSize:12, color:C.inkSoft}}>Specialty</span>
                  <select style={{
                    padding:'6px 10px', borderRadius:8, border:`1px solid ${C.line}`,
                    fontSize:12.5, color:C.ink, background:'#fff', fontFamily:'inherit', cursor:'pointer',
                  }}>
                    {specs.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div style={{padding:'4px 56px 64px'}}>
            <div style={{maxWidth:1100, margin:'0 auto'}}>
              <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:18}}>
                {rest.map((c) => <CatalogCard key={c.id} campaign={c}/>)}
              </div>
              <div style={{textAlign:'center', marginTop:32, fontSize:12.5, color:C.inkSoft}}>
                Showing 6 of 12 campaigns · <span style={{color:C.ink, fontWeight:500, cursor:'pointer'}}>Load more →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const CatalogCard = ({ campaign }) => (
  <Link href={`/campaigns/${campaign.id}`} style={{textDecoration:'none', color:'inherit'}}>
    <div style={{
      background:'#fff', border:`1px solid ${C.line}`, borderRadius:12, overflow:'hidden',
      display:'flex', flexDirection:'column', height:'100%',
    }}>
      <div style={{height:140, position:'relative'}}>
        <HeroBanner campaign={{...campaign}} height={140}/>
        <div style={{position:'absolute', top:12, right:12}}>
          {campaign.status === 'Live' && <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>Live</Pill>}
          {campaign.status === 'Upcoming' && <Pill tone="dark" small>Upcoming</Pill>}
          {campaign.status === 'Past' && <Pill tone="ghost" small>Past</Pill>}
        </div>
      </div>
      <div style={{padding:'18px 20px 16px', flex:1, display:'flex', flexDirection:'column'}}>
        <div style={{fontSize:11, color:C.inkSoft, fontWeight:500, marginBottom:6, display:'flex', alignItems:'center', gap:6}}>
          <span>{campaign.brand}</span>
          <span style={{color:C.inkMute}}>·</span>
          <span>{campaign.speciality}</span>
        </div>
        <div style={{fontSize:18, fontWeight:700, color:C.ink, letterSpacing:-0.3, fontFamily:'Georgia, serif', lineHeight:1.2, marginBottom:8}}>{campaign.title}</div>
        <div style={{fontSize:12.5, color:C.inkSoft, lineHeight:1.55, marginBottom:14, flex:1, display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden'}}>{campaign.summary}</div>
        <div style={{display:'flex', gap:14, paddingTop:12, borderTop:`1px solid ${C.lineSoft}`, fontSize:11.5, color:C.inkSoft}}>
          <span style={{display:'inline-flex', alignItems:'center', gap:5}}>{Ico.cal} {campaign.eventCount} events</span>
          {campaign.courseCount > 0 && <span style={{display:'inline-flex', alignItems:'center', gap:5}}>{Ico.play} {campaign.courseCount} courses</span>}
          <span style={{marginLeft:'auto', display:'inline-flex', alignItems:'center', gap:5}}>{Ico.user} {campaign.followers > 1000 ? (campaign.followers/1000).toFixed(1)+'k' : campaign.followers}</span>
        </div>
      </div>
    </div>
  </Link>
);
