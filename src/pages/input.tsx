import { useRouter } from 'next/navigation';
import ModeSelect from '../components/ModeSelect';
import Button from '../components/Button';
import React, { useState } from 'react';

export default function InputScreen() {
  const [distance, setDistance] = useState<string>(""); // デフォルト値を空文字列に設定
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [activity, setActivity] = useState<'walking' | 'running'>('running');
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const router = useRouter();

  // ページ表示時に自動で現在地を取得
  React.useEffect(() => {
    if (!navigator.geolocation) {
      setGeoError('このブラウザは位置情報取得に対応していません');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setGeoError(null);
      },
      err => {
        setGeoError('現在地の取得に失敗しました: ' + err.message);
      }
    );
  }, []);

  // 速度値の決定（カテゴリから自動計算）
  const getSpeed = () => {
    if (activity === 'walking') {
      if (level === 'beginner') return 4;
      if (level === 'intermediate') return 5;
      if (level === 'advanced') return 6;
    } else {
      if (level === 'beginner') return 6;
      if (level === 'intermediate') return 8;
      if (level === 'advanced') return 10;
    }
    return 6;
  };

  // 半角数字のみ許可（1〜20の整数のみ）
  const handleDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // 小数点第一位まで許可
    if (/^\d*(\.\d{0,1})?$/.test(value)) {
      setDistance(value);
    }
  };

  // ルート生成ボタン押下時
  const handleSubmit = () => {
    // 空文字列の場合は0を設定
    const numDistance = distance === "" ? 0 : Number(distance);

    // NaNチェック + 正の数値チェック
    if (
      Number.isNaN(numDistance) || // NaNを排除
      numDistance <= 0 // 正の数値のみ許可
    ) {
      alert('距離は正の数値で入力してください。');
      return;
    }
    const speed = getSpeed();
    const query = new URLSearchParams({
      distance: numDistance.toString(),
      speed: speed.toString(),
      lat: lat?.toString() || "",
      lng: lng?.toString() || "",
    }).toString();

    router.push(`/map?${query}`);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4vw 0' }}>
      <div style={{ width: '100vw', maxWidth: 420, background: '#fff', borderRadius: 20, boxShadow: '0 4px 24px rgba(80,180,255,0.10)', padding: '6vw 5vw', margin: '0 auto 5vw auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0, textAlign: 'center', letterSpacing: 1, color: '#222' }}>Set Your Course</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontWeight: 600, color: '#333', marginBottom: 4 }}>距離 (km)</label>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            step={1}
            value={distance || ""}
            onChange={handleDistanceChange}
            placeholder="" // プレースホルダーを空に設定
            autoComplete="off"
            style={{
              width: '100%',
              fontSize: 20,
              padding: '12px 16px',
              border: '1.5px solid #4fc3f7',
              borderRadius: 12,
              outline: 'none',
              background: '#f6fbff',
              fontWeight: 500,
              color: '#222',
              boxSizing: 'border-box',
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontWeight: 600, color: '#333', marginBottom: 4 }}>モード</label>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <button
              type="button"
              onClick={() => setActivity('walking')}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: 12,
                border: activity === 'walking' ? 'none' : '1.5px solid #4fc3f7',
                background: activity === 'walking' ? 'linear-gradient(90deg, #4fc3f7, #43e97b)' : '#fff',
                color: activity === 'walking' ? '#fff' : '#4fc3f7',
                fontWeight: 600,
                fontSize: 16,
                boxShadow: activity === 'walking' ? '0 2px 8px rgba(80,180,255,0.10)' : 'none',
                transition: 'all .15s',
                cursor: 'pointer',
              }}
            >
              ウォーキング
            </button>
            <button
              type="button"
              onClick={() => setActivity('running')}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: 12,
                border: activity === 'running' ? 'none' : '1.5px solid #43e97b',
                background: activity === 'running' ? 'linear-gradient(90deg, #43e97b, #4fc3f7)' : '#fff',
                color: activity === 'running' ? '#fff' : '#43e97b',
                fontWeight: 600,
                fontSize: 16,
                boxShadow: activity === 'running' ? '0 2px 8px rgba(80,180,255,0.10)' : 'none',
                transition: 'all .15s',
                cursor: 'pointer',
              }}
            >
              ランニング
            </button>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['beginner', 'intermediate', 'advanced'].map(lv => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv as any)}
                style={{
                  flex: 1,
                  padding: '10px 0',
                  borderRadius: 12,
                  border: level === lv ? 'none' : '1.5px solid #eee',
                  background: level === lv ? 'linear-gradient(90deg, #4fc3f7, #43e97b)' : '#f6fbff',
                  color: level === lv ? '#fff' : '#4fc3f7',
                  fontWeight: 600,
                  fontSize: 15,
                  boxShadow: level === lv ? '0 2px 8px rgba(80,180,255,0.10)' : 'none',
                  transition: 'all .15s',
                  cursor: 'pointer',
                }}
              >
                {activity === 'walking'
                  ? lv === 'beginner' ? '初心者' : lv === 'intermediate' ? '中級者' : '上級者'
                  : lv === 'beginner' ? '初心者' : lv === 'intermediate' ? '中級者' : '上級者'}
              </button>
            ))}
          </div>
          <div style={{ textAlign: 'center', color: '#888', fontSize: 14, marginTop: 4 }}>
            {activity === 'walking' && level === 'beginner' && '4km/h'}
            {activity === 'walking' && level === 'intermediate' && '5km/h'}
            {activity === 'walking' && level === 'advanced' && '6km/h'}
            {activity === 'running' && level === 'beginner' && '6km/h'}
            {activity === 'running' && level === 'intermediate' && '8km/h'}
            {activity === 'running' && level === 'advanced' && '10km/h'}
          </div>
        </div>
        {geoError && <div style={{ color: 'red', marginTop: 8, textAlign: 'center' }}>{geoError}</div>}
        <button
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '16px 0',
            borderRadius: 16,
            background: 'linear-gradient(90deg, #4fc3f7, #43e97b)',
            color: '#fff',
            fontWeight: 700,
            fontSize: 18,
            border: 'none',
            boxShadow: '0 2px 8px rgba(80,180,255,0.10)',
            marginTop: 8,
            cursor: 'pointer',
            letterSpacing: 1,
            transition: 'all .15s',
          }}
        >
          ルート生成
        </button>
      </div>
      {/* 広告バナー仮スペース */}
  <div style={{ width: '92vw', maxWidth: 420, height: 56, background: '#e3f7ff', borderRadius: 14, boxShadow: '0 1px 4px rgba(80,180,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4fc3f7', fontWeight: 600, fontSize: 16, position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
        広告バナー
      </div>
    </div>
  );
}
