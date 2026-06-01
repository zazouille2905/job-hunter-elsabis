import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Job Hunter Agent for Elsa',
  description: 'Automated AI job hunter dashboard for Elsa Planes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
