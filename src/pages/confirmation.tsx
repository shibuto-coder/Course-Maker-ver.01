import React from 'react';

export default function SaveConfirmation() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col items-center p-8 bg-white rounded shadow">
        <span className="text-green-500 text-5xl mb-4">✔️</span>
        <h2 className="text-2xl font-bold mb-2">保存完了！</h2>
        <p className="text-lg text-gray-600 mb-6">コースが正常に保存されました。</p>
        <a href="/input" className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700">新しいコースを作成</a>
      </div>
    </div>
  );
}
