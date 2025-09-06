import React from 'react';
import GoogleMap from '../components/GoogleMap';
import RouteInfoCard from '../components/RouteInfoCard';
import { useRouter } from 'next/router';

export default function MapScreen() {
  const router = useRouter();
  const { distance = 5, mode = 'beginner', lat, lng } = router.query;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
  {/* ...AppHeaderは_app.tsxで全ページ共通表示... */}
      {/* メイン */}
      <main style={{ flex: 1, width: '100%', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 0 80px 0' }}>
        <div style={{ width: '100%', height: 320, borderRadius: 20, overflow: 'hidden', boxShadow: '0 4px 24px rgba(80,180,255,0.10)', margin: '24px 0 0 0', background: '#e3f7ff' }}>
          <GoogleMap distance={Number(distance)} mode={String(mode)} />
        </div>
        {/* フローティングカード */}
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: 340,
          margin: '-40px auto 0 auto',
          zIndex: 10,
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 18,
            boxShadow: '0 4px 24px rgba(80,180,255,0.10)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}>
            <RouteInfoCard distance={Number(distance)} mode={String(mode)} />
          </div>
        </div>
      </main>
      {/* 広告バナー仮スペース */}
      <div style={{ width: '100%', maxWidth: 480, height: 56, background: '#e3f7ff', borderRadius: 14, boxShadow: '0 1px 4px rgba(80,180,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4fc3f7', fontWeight: 600, fontSize: 16, position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 30 }}>
        広告バナー
      </div>
    </div>
  );
}
