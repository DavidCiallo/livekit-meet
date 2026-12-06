'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

// RoomId 只允许英文、数字和 . _ -（半角）：直接过滤掉非法字符，不在界面上解释
const ROOM_ID_STRIP = /[^A-Za-z0-9._-]/g;

// 挂载后再生成随机示例，避免 SSR 水合不一致
const randomRoomId = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
};

export default function Page() {
  const router = useRouter();
  const [room, setRoom] = useState('');
  const [name, setName] = useState('');
  const [roomExample, setRoomExample] = useState('');

  useEffect(() => {
    setName(localStorage.getItem('meet-name') || '');
    setRoomExample(randomRoomId());
  }, []);

  const enter = (e: React.FormEvent) => {
    e.preventDefault();
    const id = room.trim();
    if (!id) return;
    const who = name.trim();
    if (who) localStorage.setItem('meet-name', who);
    const qs = who ? `?name=${encodeURIComponent(who)}` : '';
    router.push(`/rooms/${encodeURIComponent(id)}${qs}`);
  };

  return (
    <main style={pageStyle}>
      <form onSubmit={enter} style={cardStyle}>
        <h1 style={{ margin: '0 0 22px', fontSize: 22, fontWeight: 650 }}>Noworry Meeting</h1>

        <label style={labelStyle}>RoomId</label>
        <input
          autoFocus
          value={room}
          onChange={(e) => setRoom(e.target.value.replace(ROOM_ID_STRIP, ''))}
          placeholder={roomExample ? `e.g. ${roomExample}` : undefined}
          autoComplete="off"
          spellCheck={false}
          style={inputStyle}
        />

        <label style={{ ...labelStyle, marginTop: 16 }}>Your Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. David"
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Join
        </button>
      </form>
    </main>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'grid',
  placeItems: 'center',
  background: 'radial-gradient(900px 600px at 20% 10%, #1b2040 0%, transparent 60%), #0d0f17',
  color: '#e9ecf6',
  fontFamily: 'system-ui, -apple-system, "Segoe UI", "PingFang SC", sans-serif',
  padding: 24,
};

const cardStyle: React.CSSProperties = {
  width: 'min(420px, 100%)',
  background: '#161a26',
  border: '1px solid #262b3b',
  borderRadius: 20,
  padding: '32px 28px',
  boxShadow: '0 24px 60px -24px #000',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 13,
  color: '#9aa1b5',
  marginBottom: 6,
};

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
