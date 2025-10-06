/* --- src/pages/_app.tsx --- */
// This file is essential for loading global styles like Tailwind CSS
// and for wrapping all your Next.js pages.

import '../styles/globals.css'; // <<-- This line imports your global Tailwind styles!
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
