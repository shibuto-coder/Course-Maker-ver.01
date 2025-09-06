import React from 'react';

type Props = {
  label: string;
  value: number | string;
  onChange: (value: number | string) => void;
};

export default function InputField({ label, value, onChange }: Props) {
  const isNumber = typeof value === 'number';
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>
      <input
        type={isNumber ? 'number' : 'text'}
        value={value}
        min={isNumber ? 1 : undefined}
        max={isNumber ? 50 : undefined}
        step={isNumber ? 0.1 : undefined}
        onChange={e => onChange(isNumber ? Number(e.target.value) : e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}
