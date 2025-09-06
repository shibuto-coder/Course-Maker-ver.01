import React from 'react';
import { calculateTime } from '../utils/calculateTime';

type Props = {
  distance: number;
  mode: string;
};

const speedMap: Record<string, number> = {
  beginner: 6,
  intermediate: 8,
  advanced: 10,
};

export default function RouteInfoCard({ distance, mode }: Props) {
  const speed = speedMap[mode] || 6;
  const time = calculateTime(distance, speed);
  return (
    <div className="mt-4 p-4 bg-white rounded shadow w-full max-w-md">
      <div>距離: {distance} km</div>
      <div>速度: {speed} km/h</div>
      <div>所要時間: {time} 分</div>
    </div>
  );
}
