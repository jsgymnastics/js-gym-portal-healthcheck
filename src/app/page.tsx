
'use client';
import { useEffect, useState } from 'react';
export default function Home() {
  const [status, setStatus] = useState<'checking'|'ok'|'fail'>('checking');
  const [msg, setMsg] = useState('');
  useEffect(() => {
    fetch('/api/health').then(async r => { const j=await r.json(); if(j.ok){setStatus('ok');setMsg(j.message||'');} else {setStatus('fail');setMsg(j.error||'');}}).catch(e=>{setStatus('fail');setMsg(String(e));});
  }, []);
  return (
    <main>
      <h1>JS Gymnastics Portal</h1>
      <p>This is a deployment + database healthcheck page.</p>
      <div style={{ padding:12, border:'1px solid #ddd', borderRadius:8, marginTop:12 }}>
        <strong>Status: </strong>
        {status === 'checking' && 'Checking…'}
        {status === 'ok' && '✅ Running — DB connection OK'}
        {status === 'fail' && '❌ Problem — check env vars'}
        <div style={{ color:'#666', marginTop:8, whiteSpace:'pre-wrap' }}>{msg}</div>
      </div>
      <p style={{ marginTop:16 }}>If this page says ✅ after deploy, your Vercel + DNS + Supabase are wired correctly.</p>
    </main>
  );
}
