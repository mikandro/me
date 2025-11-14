import Header from './Header';
import Footer from './Footer';
import ThemeToggle from '../ui/ThemeToggle';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <ThemeToggle />
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
