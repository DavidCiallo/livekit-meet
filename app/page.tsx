'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export default function Page() {
  const router = useRouter();
  const [room, setRoom] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    setName(localStorage.getItem('meet-name') || '');
  }, []);

  const enter = (e: React.FormEvent) => {
    e.preventDefault();
    const r = room.trim() || '默认会议室';
    const n = name.trim();
    if (n) localStorage.setItem('meet-name', n);
    const qs = n ? `?name=${encodeURIComponent(n)}` : '';
    router.push(`/rooms/${encodeURIComponent(r)}${qs}`);
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'radial-gradient(900px 600px at 20% 10%, #1b2040 0%, transparent 60%), #0d0f17',
        color: '#e9ecf6',
        fontFamily: 'system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif',
        padding: 24,
      }}
    >
      <form
        onSubmit={enter}
        style={{
          width: 'min(420px, 100%)',
          background: '#161a26',
          border: '1px solid #262b3b',
          borderRadius: 20,
          padding: '32px 28px',
          boxShadow: '0 24px 60px -24px #000',
        }}
      >
        <h1 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 650 }}>加入会议</h1>
        <p style={{ margin: '0 0 22px', color: '#9aa1b5', fontSize: 14 }}>
          输入会议室名称，和对方用同一个名称即可进同一个房间。
        </p>
        <label style={{ display: 'block', fontSize: 13, color: '#9aa1b5', marginBottom: 6 }}>会议室</label>
        <input
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          placeholder="例如：客户会议-张三"
          style={inputStyle}
        />
        <label style={{ display: 'block', fontSize: 13, color: '#9aa1b5', margin: '16px 0 6px' }}>你的名字</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：小王" style={inputStyle} />
        <button type="submit" style={buttonStyle}>
          进入会议
        </button>
      </form>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '11px 13px',
  borderRadius: 12,
  border: '1px solid #2b3145',
  background: '#0f1320',
  color: '#e9ecf6',
  fontSize: 14,
  outline: 'none',
};

const buttonStyle: React.CSSProperties = {
  width: '100%',
  marginTop: 24,
  padding: '12px 18px',
  borderRadius: 12,
  border: 0,
  cursor: 'pointer',
  fontSize: 15,
  fontWeight: 600,
  color: '#fff',
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
};
