import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Plugin Editor - Plugin Web',
  description: 'Visual node-based audio plugin editor',
};

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="h-screen w-screen overflow-hidden">{children}</div>;
}
