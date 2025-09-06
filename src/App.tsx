import React, { useEffect, useRef, useState } from 'react';

// Google Maps APIキー（.env.localから取得）
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const mapStyle = { width: '100%', height: '400px', margin: '16px 0' };

const App: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [map, setMap] = useState<any>(null);
  const [marker, setMarker] = useState<any>(null);
  const [selectedLatLng, setSelectedLatLng] = useState<{ lat: number; lng: number } | null>(null);

  // Google Maps JS APIの読み込み
  useEffect(() => {
    if (!(window as any).google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.onload = () => initMap();
      document.body.appendChild(script);
    } else {
      initMap();
    }
    // eslint-disable-next-line
  }, []);

  // 地図とオートコンプリートの初期化
  const initMap = () => {
    if (!mapRef.current || !(window as any).google) return;
    // デフォルトは東京駅
    const defaultCenter = { lat: 35.681236, lng: 139.767125 };
    const gMap = new (window as any).google.maps.Map(mapRef.current, {
      center: defaultCenter,
      zoom: 14,
    });
    setMap(gMap);

    // オートコンプリートのセットアップ
    if (inputRef.current) {
      const autocomplete = new (window as any).google.maps.places.Autocomplete(inputRef.current, {
        types: ['geocode'],
        componentRestrictions: { country: 'jp' }, // 日本国内に限定
      });

      autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();
        if (!place.geometry || !place.geometry.location) {
          alert('場所が見つかりませんでした');
          return;
        }
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        setSelectedLatLng({ lat, lng });

        // 地図を移動
        gMap.setCenter({ lat, lng });
        gMap.setZoom(16);

        // マーカーを表示
        if (marker) marker.setMap(null);
        const newMarker = new (window as any).google.maps.Marker({
          position: { lat, lng },
          map: gMap,
          title: place.formatted_address || place.name,
        });
        setMarker(newMarker);
      });
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
      <h2>出発地点を検索・選択</h2>
      {/* オートコンプリート対応のテキストボックス */}
      <input
        ref={inputRef}
        type="text"
        placeholder="例: 東京駅、新宿区西新宿2-8-1 など"
        style={{ width: '100%', padding: 8, fontSize: 16 }}
      />
      {/* 地図表示 */}
      <div ref={mapRef} style={mapStyle} />
      {/* 選択した座標の表示 */}
      {selectedLatLng && (
        <div>
          <strong>選択した座標:</strong>
          <div>緯度: {selectedLatLng.lat}</div>
          <div>経度: {selectedLatLng.lng}</div>
        </div>
      )}
      <p style={{ color: '#888', marginTop: 16 }}>
        ※APIキーは.env.localに <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> として設定してください。<br />
        Google Cloudで「Maps JavaScript API」「Places API」を有効化してください。
      </p>
    </div>
  );
};

export default App;
