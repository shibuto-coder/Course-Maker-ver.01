import React from 'react';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const modes = [
  { key: 'beginner', label: '初心者 (6km/h)' },
  { key: 'intermediate', label: '中級者 (8km/h)' },
  { key: 'advanced', label: '上級者 (10km/h)' },
];

export default function ModeSelect({ value, onChange }: Props) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">速度カテゴリ</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full border rounded px-3 py-2"
      >
        {modes.map(mode => (
          <option key={mode.key} value={mode.key}>{mode.label}</option>
        ))}
      </select>
    </div>
  );
}
