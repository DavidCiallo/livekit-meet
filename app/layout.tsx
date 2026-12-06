import '../styles/globals.css';
import '@livekit/components-styles';
import '@livekit/components-styles/prefabs';
import type { Metadata, Viewport } from 'next';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: {
    default: '线上会议',
    template: '%s',
  },
  description: '在线音视频会议',
  icons: {
    icon: { rel: 'icon', url: '/favicon.ico' },
  },
};

export const viewport: Viewport = {
  themeColor: '#070707',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body data-lk-theme="default">
        <Toaster />
        {children}
      </body>
    </html>
  );
}
