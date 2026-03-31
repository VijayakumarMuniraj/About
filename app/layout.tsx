import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ThreatVet | Guardians of your digital realm',
  description:
    'ThreatVet is an elite cybersecurity consultancy focused on penetration testing, AI/ML security, DevSecOps, and enterprise red team exercises.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
