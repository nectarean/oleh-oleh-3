import Header from './Header/page';
import Banner from './Banner/page';
import LeftAside from './LeftSide/page';
import RightAside from './RightSide/page';
import MainContent from './MainContent/page';
import LowContent from './LowContent/page';
import Footer from './Footer/page';

export default function Page() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      border: '3px solid #000',
    }}>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        <LeftAside />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <Banner />
          <MainContent />
          <LowContent />
        </div>
        <RightAside />
      </div>
      <Footer />
    </div>
  );
}
