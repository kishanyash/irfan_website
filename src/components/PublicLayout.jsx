import Header from './Header.jsx';
import Footer from './Footer.jsx';
import WhatsAppFAB from './WhatsAppFAB.jsx';
import BackToTop from './BackToTop.jsx';

export default function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFAB />
      <BackToTop />
    </>
  );
}
