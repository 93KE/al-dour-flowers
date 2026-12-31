import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'الدور فلاورژ | AL-DOUR FLOWERS', description: 'متجر الورود والهدايا - AL-DOUR FLOWERS' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
