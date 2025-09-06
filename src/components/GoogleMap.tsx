
import React, { useEffect, useRef } from 'react';

// Google MapsのAPIキーは.env.localで管理
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

// 円形ルート生成（簡易版）
function generateCircleRoute(center: { lat: number; lng: number }, radiusKm: number, points: number = 36) {
  const route = [];
  const earthRadius = 6371; // km
  for (let i = 0; i < points; i++) {
    const angle = (2 * Math.PI * i) / points;
    const dx = radiusKm * Math.cos(angle);
    const dy = radiusKm * Math.sin(angle);
    // 緯度・経度の計算
    const lat = center.lat + (dy / earthRadius) * (180 / Math.PI);
    const lng = center.lng + (dx / earthRadius) * (180 / Math.PI) / Math.cos(center.lat * Math.PI / 180);
    route.push({ lat, lng });
  }
  return route;
}

type Props = {
  distance: number;
  mode: string;
};

export default function GoogleMap({ distance, mode }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const scriptId = 'google-maps-script';
    function safeInitMap(center: { lat: number; lng: number }) {
      const win = window as any;
      if (win.google && win.google.maps) {
        // 経由地を5点計算（円周上に分散配置）
        const earthRadius = 6371; // km
        const radius = distance / (2 * Math.PI);
        const waypoints = [];
        for (let i = 0; i < 5; i++) {
          const angle = (2 * Math.PI * i) / 5;
          const dx = radius * Math.cos(angle);
          const dy = radius * Math.sin(angle);
          const lat = center.lat + (dy / earthRadius) * (180 / Math.PI);
          const lng = center.lng + (dx / earthRadius) * (180 / Math.PI) / Math.cos(center.lat * Math.PI / 180);
          waypoints.push({ location: { lat, lng }, stopover: true });
        }
        const map = new win.google.maps.Map(mapRef.current, {
          center,
          zoom: 15,
        });
        // Directions APIで徒歩の周回ルートを取得
        const directionsService = new win.google.maps.DirectionsService();
  const directionsRenderer = new win.google.maps.DirectionsRenderer({ map, suppressMarkers: true });
        directionsService.route(
          {
            origin: center,
            destination: center, // 出発地と到着地を同一地点
            waypoints,
            optimizeWaypoints: true,
            travelMode: 'WALKING',
          },
          (result: any, status: any) => {
            if (status === 'OK') {
              directionsRenderer.setDirections(result);
            } // else 何も表示しない（ピンも出さない）
          }
        );
      } else {
        setTimeout(() => safeInitMap(center), 300);
      }
    }
    function loadMapWithCurrentLocation() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const center = {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            };
            safeInitMap(center);
          },
          () => {
            safeInitMap({ lat: 35.681236, lng: 139.767125 });
          }
        );
      } else {
        safeInitMap({ lat: 35.681236, lng: 139.767125 });
      }
    }
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
      script.async = true;
      document.body.appendChild(script);
      script.onload = loadMapWithCurrentLocation;
    } else {
      loadMapWithCurrentLocation();
    }
  }, [distance, mode]);

  return (
    <div ref={mapRef} style={{ width: '100%', height: '400px', background: '#eee' }} />
  );
}
