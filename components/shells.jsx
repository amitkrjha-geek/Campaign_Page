'use client';
import React from 'react';
import Link from 'next/link';
import { C } from './lib.jsx';

export const DfLogo = () => (
  <Link href="/" style={{display:'flex', alignItems:'center', gap:8, textDecoration:'none'}}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="4" cy="8" r="2" fill="#0B1220"/>
      <circle cx="4" cy="16" r="2" fill="#0B1220"/>
      <circle cx="10" cy="4" r="2" fill="#0B1220"/>
      <circle cx="10" cy="12" r="2" fill="#0B1220"/>
      <circle cx="10" cy="20" r="2" fill="#0B1220"/>
      <circle cx="16" cy="8" r="2" fill="#0B1220"/>
      <circle cx="16" cy="16" r="2" fill="#0B1220"/>
    </svg>
    <div style={{fontWeight:700, fontSize:18, letterSpacing:-0.3, color:C.ink}}>Docfliq</div>
  </Link>
);

export const DfTopBar = ({ tabs, activeTab }) => (
  <div style={{
    height:56, borderBottom:`1px solid ${C.line}`, padding:'0 24px',
    display:'grid', gridTemplateColumns:'1fr auto 1fr', alignItems:'center',
    background:'#fff'
  }}>
    <DfLogo/>
    <div style={{display:'flex', gap:28, alignItems:'center', height:56}}>
      {(tabs || []).map((t) => (
        <div key={t} style={{
          fontSize:14, fontWeight: activeTab===t ? 600 : 400,
          color: activeTab===t ? C.ink : C.inkSoft,
          borderBottom: activeTab===t ? `2px solid ${C.ink}` : '2px solid transparent',
          height:56, display:'flex', alignItems:'center'
        }}>{t}</div>
      ))}
    </div>
    <div style={{justifySelf:'end'}}>
      <button style={{
        background:C.ink, color:'#fff', border:'none', borderRadius:8,
        padding:'8px 16px', fontSize:13, fontWeight:500, cursor:'pointer'
      }}>Sign in</button>
    </div>
  </div>
);

export const DfSideNav = ({ active }) => {
  const items = [
    ['Home', 'M3 12l9-9 9 9M5 10v10h14V10'],
    ['Search', 'M21 21l-4.3-4.3M10 18a8 8 0 110-16 8 8 0 010 16z'],
    ['Courses', 'M4 6h16M4 12h16M4 18h10'],
    ['Events', 'M7 3v4M17 3v4M3 9h18M5 5h14v16H5z'],
    ['Profile', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0'],
    ['Creator studio', 'M12 3v12m0 0l-4-4m4 4l4-4M4 21h16'],
    ['Settings', 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12a7 7 0 01-.2 1.6l2 1.6-2 3.4-2.3-.9a7 7 0 01-2.8 1.6L13 21h-2l-.7-2.7a7 7 0 01-2.8-1.6l-2.3 1-2-3.5 2-1.6A7 7 0 015 12'],
  ];
  return (
    <div style={{width:200, padding:'20px 12px', borderRight:`1px solid ${C.line}`, background:'#fff', minHeight:'100%'}}>
      {items.map(([label, d]) => (
        <div key={label} style={{
          display:'flex', alignItems:'center', gap:10,
          padding:'8px 10px', borderRadius:8,
          background: active===label ? C.lineSoft : 'transparent',
          fontSize:13.5, fontWeight: active===label ? 600 : 400,
          color: active===label ? C.ink : C.inkSoft, marginBottom:2
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={d}/>
          </svg>
          {label}
        </div>
      ))}
      <button style={{
        width:'100%', marginTop:16, background:C.ink, color:'#fff', border:'none',
        borderRadius:8, padding:'10px 12px', fontSize:13, fontWeight:500,
        display:'flex', alignItems:'center', justifyContent:'center', gap:8, cursor:'pointer'
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
          <path d="M12 20V4M4 12h16"/>
        </svg>
        New post
      </button>
    </div>
  );
};
