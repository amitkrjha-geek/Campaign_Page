'use client';
import React from 'react';
import { C, Ico, Pill, Btn, HeroBanner } from './lib.jsx';
import { findCampaign, LPA, LPA_EVENTS, LPA_COURSES, LPA_FACULTY, LPA_POSTS } from './data.js';
import { DfTopBar, DfSideNav } from './shells.jsx';

export default function DetailDesktop({ campaignId }) {
  const c = findCampaign(campaignId) || LPA;
  const [tab, setTab] = React.useState('Upcoming');
  const [following, setFollowing] = React.useState(false);
  const events = LPA_EVENTS.filter((e) => {
    if (tab === 'Live') return e.tone === 'live';
    if (tab === 'Upcoming') return e.tone === 'upcoming' || e.tone === 'live';
    if (tab === 'Past') return e.tone === 'past';
    return true;
  });

  const FollowBtn = ({ size }) => (
    <button onClick={()=>setFollowing(!following)} style={{
      display:'inline-flex', alignItems:'center', gap:6,
      padding: size==='lg' ? '11px 20px' : '9px 16px',
      borderRadius:8, fontSize: size==='lg' ? 14 : 13.5, fontWeight:500,
      background: following ? '#fff' : C.ink,
      color: following ? C.ink : '#fff',
      border:`1px solid ${C.ink}`, cursor:'pointer', fontFamily:'inherit', lineHeight:1,
    }}>
      {following ? Ico.check : Ico.plus}
      {following ? 'Following' : 'Follow campaign'}
    </button>
  );

  return (
    <div style={{width:'100%', minHeight:'100vh', background:C.bg, display:'flex', flexDirection:'column', fontFamily:'Inter, system-ui, sans-serif'}}>
      <DfTopBar tabs={['For you','Following','Campaigns']} activeTab="Campaigns"/>
      <div style={{display:'flex', flex:1, minHeight:0}}>
        <DfSideNav active="Campaigns"/>
        <div style={{flex:1, background:C.bg}}>

          {/* Breadcrumb */}
          <div style={{padding:'24px 56px 0'}}>
            <div style={{maxWidth:1100, margin:'0 auto', fontSize:12, color:C.inkSoft}}>
              <span style={{cursor:'pointer'}}>Campaigns</span>
              <span style={{margin:'0 8px', color:C.inkMute}}>/</span>
              <span style={{cursor:'pointer'}}>{c.speciality}</span>
              <span style={{margin:'0 8px', color:C.inkMute}}>/</span>
              <span style={{color:C.ink, fontWeight:500}}>{c.title}</span>
            </div>
          </div>

          {/* 1. Banner */}
          <div style={{padding:'18px 56px 0'}}>
            <div style={{maxWidth:1100, margin:'0 auto'}}>
              <div style={{borderRadius:14, overflow:'hidden', border:`1px solid ${C.line}`}}>
                <HeroBanner campaign={c} height={300}/>
              </div>
            </div>
          </div>

          {/* 2. Detailed campaign info + 3. Follow button */}
          <div style={{padding:'20px 56px 0'}}>
            <div style={{maxWidth:1100, margin:'0 auto'}}>
              <div style={{
                background:'#fff', border:`1px solid ${C.line}`, borderRadius:12,
                padding:'28px 32px',
                display:'grid', gridTemplateColumns:'1fr 320px', gap:36, alignItems:'flex-start',
              }}>
                <div>
                  <div style={{display:'flex', gap:6, flexWrap:'wrap', marginBottom:14}}>
                    <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>Live now: Ep 01</Pill>
                    <Pill small>{c.speciality}</Pill>
                    <Pill small>CME accredited</Pill>
                    <Pill small>{c.region}</Pill>
                    <Pill small>Free for clinicians</Pill>
                  </div>
                  <div style={{fontSize:14.5, color:C.ink, lineHeight:1.7, marginBottom:16}}>
                    Lp(a) is a genetically determined cardiovascular risk factor that stays stable across a lifetime, present in <b>1 in 5 adults</b>, and not corrected by statins. <b>Lp(a) CONNECT</b> is a 6-episode CME series for GCC clinicians, designed by an independent faculty board and supported by Novartis.
                  </div>
                  <div style={{fontSize:13.5, color:C.inkSoft, lineHeight:1.65, marginBottom:18}}>
                    Each episode pairs a 25-minute case-led talk with a 15-minute live Q&amp;A. Recordings, slide decks, and a printable referral pathway are available immediately after each session.
                  </div>
                  <div style={{
                    display:'grid', gridTemplateColumns:'repeat(4, 1fr)',
                    paddingTop:18, borderTop:`1px solid ${C.lineSoft}`,
                  }}>
                    {c.stats.map(([n,l],i)=>(
                      <div key={l} style={{
                        textAlign:'center',
                        borderLeft: i===0 ? 'none' : `1px solid ${C.lineSoft}`,
                      }}>
                        <div style={{fontSize:22, fontWeight:700, color:C.ink, fontFamily:'Georgia, serif', lineHeight:1}}>{n}</div>
                        <div style={{fontSize:11.5, color:C.inkSoft, marginTop:5, letterSpacing:0.2}}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Follow / share card */}
                <div style={{
                  background:'#fff', border:`1px solid ${C.line}`, borderRadius:10, padding:'20px 22px',
                  display:'flex', flexDirection:'column', gap:10,
                }}>
                  <div style={{fontSize:11, fontWeight:600, color:C.inkSoft, letterSpacing:1, textTransform:'uppercase', marginBottom:2}}>Stay in the loop</div>
                  <div style={{fontSize:14, color:C.ink, lineHeight:1.5}}>
                    Get a calendar invite for every new episode and a 30-min reminder before each goes live.
                  </div>
                  <FollowBtn/>
                  <div style={{display:'flex', gap:8}}>
                    <Btn small>{Ico.bookmark} Save</Btn>
                    <Btn small>{Ico.share} Share</Btn>
                  </div>
                  <div style={{fontSize:11, color:C.inkSoft, paddingTop:10, marginTop:4, borderTop:`1px solid ${C.lineSoft}`, lineHeight:1.5}}>
                    <b style={{color:C.ink}}>Disclosure.</b> Sponsored by {c.brand}. Editorial control rests with {c.partner || 'the Docfliq medical board'} and the Docfliq medical board.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Events */}
          <Section id="events" title="Events" subtitle={`${LPA_EVENTS.length} sessions · ${LPA_EVENTS.filter(e=>e.tone==='past').length} recorded, ${LPA_EVENTS.filter(e=>e.tone!=='past').length} ahead`}>
            <div style={{display:'flex', gap:6, marginBottom:18}}>
              {['Upcoming','Past'].map((t) => {
                const isOn = tab === t;
                const count = t==='Upcoming'
                  ? LPA_EVENTS.filter(e=>e.tone==='upcoming' || e.tone==='live').length
                  : LPA_EVENTS.filter(e=>e.tone==='past').length;
                return (
                  <button key={t} onClick={()=>setTab(t)} style={{
                    padding:'7px 14px', borderRadius:999, fontSize:12.5,
                    background: isOn ? C.ink : '#fff',
                    color: isOn ? '#fff' : C.ink,
                    border:`1px solid ${isOn ? C.ink : C.line}`,
                    fontWeight: isOn ? 500 : 400, cursor:'pointer',
                    display:'inline-flex', alignItems:'center', gap:6, fontFamily:'inherit',
                  }}>
                    {t} <span style={{fontSize:10.5, color: isOn ? 'rgba(255,255,255,0.6)' : C.inkMute}}>{count}</span>
                  </button>
                );
              })}
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:10}}>
              {events.map((e,i) => <EventRow key={i} e={e}/>)}
            </div>
          </Section>

          {/* 5. Courses (only if courseCount > 0) */}
          {c.courseCount > 0 && (
            <Section id="courses" title="Courses in this campaign" subtitle={`${LPA_COURSES.length} self-paced sessions that supplement the live series`}>
              <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14}}>
                {LPA_COURSES.map((co,i) => <CourseCard key={i} co={co}/>)}
              </div>
            </Section>
          )}

          {/* 6. Associated experts / faculty */}
          <Section id="faculty" title="Faculty" subtitle="The independent clinician board behind the series. Faculty have declared no conflicting financial interests.">
            <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:12}}>
              {LPA_FACULTY.map((f,i) => (
                <div key={i} style={{
                  background:'#fff', border:`1px solid ${C.line}`, borderRadius:12,
                  padding:'20px 14px 16px', display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
                }}>
                  <div style={{
                    width:56, height:56, borderRadius:999, background:f.c,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontWeight:700, color:C.ink, fontSize:15, marginBottom:12,
                    fontFamily:'Georgia, serif',
                  }}>{f.i}</div>
                  <div style={{fontSize:13, fontWeight:600, color:C.ink, lineHeight:1.3, marginBottom:4}}>{f.n}</div>
                  <div style={{fontSize:11, color:C.inkSoft, lineHeight:1.45, marginBottom:12, minHeight:32}}>{f.r}</div>
                  <button style={{
                    fontSize:11.5, padding:'5px 12px', borderRadius:999,
                    background:'#fff', color:C.ink, border:`1px solid ${C.line}`,
                    cursor:'pointer', fontFamily:'inherit',
                  }}>Follow</button>
                </div>
              ))}
            </div>
          </Section>

          {/* 7. Community posts shared by the campaign */}
          <Section id="posts" title="From the campaign" subtitle="Articles, announcements and resources posted by the campaign team.">
            <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:14}}>
              {LPA_POSTS.map((p,i) => <PostCard key={i} p={p} campaign={c}/>)}
            </div>
            <div style={{textAlign:'center', marginTop:18}}>
              <Btn>See all 12 posts</Btn>
            </div>
          </Section>

          <div style={{height:48}}/>
        </div>
      </div>
    </div>
  );
}

const Section = ({ id, title, subtitle, children }) => (
  <div id={id} style={{padding:'40px 56px 0'}}>
    <div style={{maxWidth:1100, margin:'0 auto'}}>
      <div style={{marginBottom:20, display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:24, flexWrap:'wrap'}}>
        <div>
          <div style={{fontSize:24, fontWeight:700, color:C.ink, letterSpacing:-0.4, fontFamily:'Georgia, serif', lineHeight:1.1}}>{title}</div>
          {subtitle && <div style={{fontSize:13, color:C.inkSoft, marginTop:4, lineHeight:1.5}}>{subtitle}</div>}
        </div>
      </div>
      {children}
    </div>
  </div>
);

const EventRow = ({ e }) => {
  const isLive = e.tone === 'live';
  const isPast = e.tone === 'past';
  return (
    <div style={{
      background:'#fff', border:`1px solid ${isLive ? '#FECDCA' : C.line}`,
      borderRadius:12, padding:'18px 22px',
      display:'grid', gridTemplateColumns:'72px 1fr 200px 140px',
      gap:22, alignItems:'center',
      borderLeft: isLive ? `3px solid ${C.accent}` : `1px solid ${C.line}`,
    }}>
      <div style={{
        textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center',
        padding:'8px 0', borderRadius:8,
        background: isPast ? C.lineSoft : C.bg,
        border:`1px solid ${isPast ? C.lineSoft : C.line}`,
      }}>
        <div style={{fontSize:9.5, color:C.inkSoft, fontWeight:600, letterSpacing:1, textTransform:'uppercase'}}>{e.date.split(' ')[0]}</div>
        <div style={{fontSize:22, fontWeight:700, color:C.ink, lineHeight:1.05, fontFamily:'Georgia, serif'}}>{e.date.split(' ')[1]}</div>
      </div>
      <div style={{minWidth:0}}>
        <div style={{display:'flex', gap:8, alignItems:'center', marginBottom:5}}>
          <span style={{fontSize:10.5, color:C.inkSoft, fontWeight:600, letterSpacing:0.8}}>{e.ep}</span>
          {isLive && <Pill tone="accent" small><span style={{display:'inline-block', width:5, height:5, borderRadius:999, background:C.accent}}/>LIVE NOW</Pill>}
          {isPast && <Pill tone="ghost" small>Recorded</Pill>}
        </div>
        <div style={{fontSize:14.5, fontWeight:600, color:C.ink, lineHeight:1.35, letterSpacing:-0.1}}>{e.title}</div>
      </div>
      <div style={{fontSize:12.5, color:C.inkSoft, display:'flex', flexDirection:'column', gap:4}}>
        <span style={{display:'inline-flex', alignItems:'center', gap:6}}>{Ico.user} {e.speaker}</span>
        <span style={{display:'inline-flex', alignItems:'center', gap:6}}>{Ico.clock} {e.time}</span>
      </div>
      <div style={{display:'flex', gap:6, justifyContent:'flex-end'}}>
        {isLive ? (
          <Btn tone="primary" small>Join now</Btn>
        ) : isPast ? (
          <Btn small>{Ico.play} Watch</Btn>
        ) : (
          <>
            <Btn tone="primary" small>RSVP</Btn>
            <Btn small>{Ico.cal}</Btn>
          </>
        )}
      </div>
    </div>
  );
};

const CourseCard = ({ co }) => (
  <div style={{
    background:'#fff', border:`1px solid ${C.line}`, borderRadius:12, overflow:'hidden',
    display:'flex', flexDirection:'column',
  }}>
    <div style={{height:140, background:co.hue, padding:14, display:'flex', justifyContent:'space-between', alignItems:'flex-start', position:'relative'}}>
      <span style={{
        background:'#fff', padding:'4px 10px', borderRadius:4,
        fontSize:10, fontWeight:700, color:C.ink, letterSpacing:0.5,
      }}>{co.free ? 'FREE' : 'CME'}</span>
      <div style={{
        position:'absolute', bottom:14, right:14, width:36, height:36,
        borderRadius:999, background:'rgba(255,255,255,0.92)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>{Ico.play}</div>
    </div>
    <div style={{padding:'16px 18px 14px', flex:1, display:'flex', flexDirection:'column'}}>
      <div style={{fontSize:10, color:C.inkSoft, marginBottom:6, letterSpacing:0.6, textTransform:'uppercase', fontWeight:600}}>{co.tag}</div>
      <div style={{fontSize:14, fontWeight:600, color:C.ink, lineHeight:1.35, marginBottom:8, letterSpacing:-0.1, flex:1}}>{co.title}</div>
      <div style={{fontSize:11.5, color:C.inkSoft, marginBottom:12}}>{co.author}</div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:11.5, color:C.inkSoft, paddingTop:10, borderTop:`1px solid ${C.lineSoft}`}}>
        <span style={{display:'inline-flex', alignItems:'center', gap:5}}>{Ico.star} {co.rating}</span>
        <span>{co.lessons} {co.lessons === 1 ? 'lesson' : 'lessons'}</span>
      </div>
    </div>
  </div>
);

const PostCard = ({ p, campaign }) => (
  <div style={{background:'#fff', border:`1px solid ${C.line}`, borderRadius:12, padding:'20px 22px'}}>
    <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:12}}>
      <div style={{
        width:32, height:32, borderRadius:8, background:campaign.hero.bg,
        color: campaign.hero.fg, display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'Georgia, serif', fontWeight:700, fontSize:13,
      }}>{campaign.title[0]}</div>
      <div style={{flex:1, minWidth:0}}>
        <div style={{fontSize:12.5, color:C.ink, fontWeight:600, lineHeight:1.2}}>{campaign.title}</div>
        <div style={{fontSize:11, color:C.inkSoft}}>{p.meta.split('·')[1]?.trim()}</div>
      </div>
      <Pill tone={p.kind === 'Announcement' ? 'accent' : 'soft'} small>{p.tag}</Pill>
    </div>
    <div style={{fontSize:10.5, color:C.inkSoft, fontWeight:600, letterSpacing:0.8, textTransform:'uppercase', marginBottom:6}}>{p.kind}</div>
    <div style={{fontSize:16, fontWeight:700, color:C.ink, lineHeight:1.3, marginBottom:8, letterSpacing:-0.2}}>{p.title}</div>
    <div style={{fontSize:13, color:C.ink, lineHeight:1.6, marginBottom:14}}>{p.body}</div>
    <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:11.5, color:C.inkSoft, paddingTop:12, borderTop:`1px solid ${C.lineSoft}`}}>
      <span>{p.stats}</span>
      <span style={{color:C.ink, fontWeight:600, cursor:'pointer'}}>Read post →</span>
    </div>
  </div>
);
