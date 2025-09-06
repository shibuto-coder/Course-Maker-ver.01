import '../styles/globals.css';
import type { AppProps } from 'next/app';
import AppHeader from '../components/AppHeader';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <AppHeader />
      <Component {...pageProps} />
    </div>
  );
}
