import type { Metadata } from 'next';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './globals.css';
import { DesktopHeader } from '@/components/DesktopHeader';
import { TabletShowroomRail } from '@/components/TabletShowroomRail';
import { MobileTopBar } from '@/components/MobileTopBar';
import { MobileBottomDock } from '@/components/MobileBottomDock';
import { MainLayoutShell } from '@/components/MainLayoutShell';
import { CommandSearchModal } from '@/components/CommandSearchModal';
import { AdaptiveCart } from '@/components/AdaptiveCart';
import { CompareBar } from '@/components/CompareBar';
import { WhatsAppPreviewModal } from '@/components/WhatsAppPreviewModal';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Techno Computech | 24×7 Online Showroom Laptop Store & Service Lab · India',
  description:
    'Shop imported showroom-condition Apple MacBooks, Lenovo ThinkPads, Dell XPS/Latitude & HP EliteBooks 50–60% below MRP. Genuine laptop accessories & 24×7 repair booking backed by Hakim Para, Siliguri.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#0F172A]">
        <DesktopHeader />
        <TabletShowroomRail />
        <MobileTopBar />

        <MainLayoutShell>
          <main className="min-h-[calc(100vh-140px)]">{children}</main>
          <Footer />
        </MainLayoutShell>

        <MobileBottomDock />

        <CommandSearchModal />
        <AdaptiveCart />
        <CompareBar />
        <WhatsAppPreviewModal />
      </body>
    </html>
  );
}
