import Footer from '@/components/layout/Footer/Footer';
import Navbar from '@/components/layout/Navbar/Navbar';
import SmoothScroll from '@/components/layout/SmoothScroll/SmoothScroll';
import Cursor from '@/components/ui/Cursor/Cursor';
import FloatingContact from '@/components/ui/FloatingContact/FloatingContact';
import Preloader from '@/components/ui/Preloader/Preloader';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Preloader />
      <Cursor />
      <SmoothScroll>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
      </SmoothScroll>
    </>
  );
}
