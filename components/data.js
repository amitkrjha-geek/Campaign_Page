export const CAMPAIGNS = [
  {
    id:'lpa', kicker:'A clinical series', title:'Lp(a) CONNECT',
    brand:'Novartis', partner:'EDES', brandInitial:'N',
    speciality:'Cardiology', region:'GCC',
    hero: {bg:'#0F1E3A', fg:'#fff', glow:'#3B6FD9', line:'#88B0F2'},
    summary:'A 6-episode CME series on Lipoprotein(a), the silent cardiovascular risk marker that 97% of GCC patients have never been tested for.',
    stats:[['6','Episodes'],['12','CME credits'],['5','Faculty'],['2.4k','Followers']],
    status:'Live', followers:2412, eventCount:6, courseCount:3,
  },
  {
    id:'sdoh', kicker:'A practitioner program', title:'Diabetes after dark',
    brand:'Novo Nordisk', partner:'GCC Endo', brandInitial:'N',
    speciality:'Endocrinology', region:'GCC',
    hero: {bg:'#1F1A3D', fg:'#fff', glow:'#7C5CFF', line:'#B7A8FF'},
    summary:'A practical series on managing T2D and obesity outside the 9 to 5, covering shift workers, Ramadan, and adolescent care.',
    stats:[['4','Episodes'],['8','CME credits'],['7','Faculty'],['1.1k','Followers']],
    status:'Upcoming', followers:1083, eventCount:4, courseCount:2,
  },
  {
    id:'onc', kicker:'A multi-region initiative', title:'Breast cancer reframed',
    brand:'Roche', partner:null, brandInitial:'R',
    speciality:'Oncology', region:'MENA',
    hero: {bg:'#3D1F2A', fg:'#fff', glow:'#E0779A', line:'#F2B6CC'},
    summary:'New evidence on early-stage HER2+ breast cancer: biomarker testing, neo-adjuvant strategies, survivorship.',
    stats:[['8','Episodes'],['16','CME credits'],['9','Faculty'],['3.6k','Followers']],
    status:'Live', followers:3601, eventCount:8, courseCount:5,
  },
  {
    id:'rsv', kicker:'A vaccination program', title:'RSV across the lifespan',
    brand:'Pfizer', partner:'WHO EMRO', brandInitial:'P',
    speciality:'Pulmonology', region:'GCC',
    hero: {bg:'#0E2E2A', fg:'#fff', glow:'#3CC9A8', line:'#9BE3D2'},
    summary:'Updated immunisation schedules for older adults, pregnant women, and infants. What GCC clinicians need to know in 2026.',
    stats:[['3','Episodes'],['6','CME credits'],['4','Faculty'],['820','Followers']],
    status:'Upcoming', followers:824, eventCount:3, courseCount:1,
  },
  {
    id:'mh', kicker:'A primary-care series', title:'The 10-minute mind',
    brand:'Lundbeck', partner:'Arab Psych', brandInitial:'L',
    speciality:'Psychiatry', region:'MENA',
    hero: {bg:'#2A1812', fg:'#fff', glow:'#E89E5C', line:'#F4C99A'},
    summary:'Brief mental-health interventions a GP can deliver in a 10-minute consult. 5 episodes, no lecture, only role-played scenarios.',
    stats:[['5','Episodes'],['10','CME credits'],['6','Faculty'],['1.5k','Followers']],
    status:'Live', followers:1543, eventCount:5, courseCount:0,
  },
  {
    id:'ckd', kicker:'A risk-stratification project', title:'CKD: catch it earlier',
    brand:'AstraZeneca', partner:null, brandInitial:'A',
    speciality:'Nephrology', region:'GCC',
    hero: {bg:'#102A3D', fg:'#fff', glow:'#5CB7E8', line:'#A6D6F0'},
    summary:'eGFR + UACR screening protocols for primary care. New SGLT2 evidence + a downloadable referral pathway.',
    stats:[['4','Episodes'],['8','CME credits'],['5','Faculty'],['670','Followers']],
    status:'Past', followers:672, eventCount:4, courseCount:2,
  },
];

export const findCampaign = (id) => CAMPAIGNS.find((c) => c.id === id);
export const LPA = findCampaign('lpa');

export const LPA_EVENTS = [
  {ep:'EP 01', date:'Nov 12', time:'7:00 PM GST', title:'Lp(a) as a residual cardiovascular risk marker', speaker:'Prof. Hani Sabbour', tone:'live', status:'Live now'},
  {ep:'EP 02', date:'Nov 26', time:'7:00 PM GST', title:'Who to test, when to test, and what to do with the result', speaker:'Dr. Khalid Al-Rasadi', tone:'upcoming', status:'In 14 days'},
  {ep:'EP 03', date:'Dec 10', time:'7:00 PM GST', title:'Familial hypercholesterolemia + Lp(a): a missed opportunity', speaker:'Dr. Wael Almahmeed', tone:'upcoming', status:'In 28 days'},
  {ep:'EP 04', date:'Dec 17', time:'7:00 PM GST', title:'Emerging Lp(a)-lowering therapeutics: olpasiran, pelacarsen', speaker:'Dr. Mona Tahlawi', tone:'upcoming', status:'In 35 days'},
  {ep:'PILOT', date:'Sep 18', time:'Recorded', title:'Pilot episode: meet the faculty and the data', speaker:'Faculty panel', tone:'past', status:'Recorded'},
  {ep:'KICK-OFF', date:'Oct 02', time:'Recorded', title:'Why GCC numbers may be the highest in the world', speaker:'Dr. Ihab Suliman', tone:'past', status:'Recorded'},
];

export const LPA_COURSES = [
  {tag:'Self-paced · CME', title:'Lp(a) for the everyday cardiologist', author:'Prof. Hani Sabbour', lessons:8, rating:4.9, free:false, hue:'#E5EBF7'},
  {tag:'Workshop replay', title:'Reading the Lp(a) lab report: a 25-min walkthrough', author:'Dr. Khalid Al-Rasadi', lessons:1, rating:4.8, free:true, hue:'#EFE8DD'},
  {tag:'Patient education', title:'Talking to your patient about a high Lp(a)', author:'Dr. Mona Tahlawi', lessons:3, rating:4.7, free:true, hue:'#E8F0EA'},
];

export const LPA_FACULTY = [
  {n:'Prof. Hani Sabbour', r:'Cardiology · Cleveland Clinic Abu Dhabi', i:'HS', c:'#FDE7D9'},
  {n:'Dr. Khalid Al-Rasadi', r:'Lipidology · Sultan Qaboos Univ.', i:'KR', c:'#E5EBF7'},
  {n:'Dr. Wael Almahmeed', r:'Cardiology · Heart & Vascular Inst.', i:'WA', c:'#E8F0EA'},
  {n:'Dr. Mona Tahlawi', r:'Endocrinology · Cairo Univ.', i:'MT', c:'#F4E4EC'},
  {n:'Dr. Ihab Suliman', r:'Internal medicine · KAMC', i:'IS', c:'#EFE8DD'},
];

export const LPA_POSTS = [
  {kind:'Article', tag:'6 min read', title:'Why Lp(a) screening should be standard of care in 2026', meta:'Posted by Lp(a) CONNECT · 2 days ago', body:'Lipoprotein(a) is genetically determined and remains stable across a lifetime, yet only 3% of GCC patients are ever tested. We argue for a one-time universal screen, anchored to the first lipid panel.', stats:'1.2k reads · 84 reactions · 23 comments'},
  {kind:'Announcement', tag:'Pinned', title:'Episode 02 RSVP is now open', meta:'Posted by Lp(a) CONNECT · 5 days ago', body:'Dr. Al-Rasadi will walk through the testing pathway, what to do with intermediate results, and how to counsel patients. Live Q&A in the second half.', stats:'2.1k reads · 412 reactions · 67 comments'},
  {kind:'Resource', tag:'PDF · 2.4 MB', title:'Lp(a) referral pathway: printable A4 poster', meta:'Posted by Lp(a) CONNECT · 1 week ago', body:'A one-page decision tree for primary-care clinicians. When to test, who to refer, what next. Reviewed by the campaign faculty board.', stats:'4.8k downloads · 312 reactions · 18 comments'},
];
