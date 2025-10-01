import React, { useState, useEffect } from 'react';

function uid() { return Math.random().toString(36).slice(2,9); }

export default function AplikasiHarian() {
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("notes")) || []; } catch(e){ return []; }
  });
  const [input, setInput] = useState("");

  useEffect(() => { localStorage.setItem("notes", JSON.stringify(notes)); }, [notes]);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Aplikasi Harian</h1>
      <div className="flex gap-2 mb-4">
        <input className="border p-2 flex-1 rounded" placeholder="Tulis catatan..." value={input} onChange={e=>setInput(e.target.value)} />
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={()=>{ if(!input) return; setNotes([...notes,{id:uid(),text:input}]); setInput(""); }}>Tambah</button>
      </div>
      <ul className="bg-white shadow rounded p-2">
        {notes.map(n => (
          <li key={n.id} className="border-b last:border-0 p-2 flex justify-between">
            {n.text}
            <button onClick={()=>setNotes(notes.filter(x=>x.id!==n.id))} className="text-red-500">Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
