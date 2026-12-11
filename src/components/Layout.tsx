import type { ReactNode } from 'react';
import { useElementHeight } from '../hooks/useElementHeight';
import Footer from './Footer';
import Header from './Header';

type LayoutProps = {
  children: ReactNode;
  headerClass?: string;
  homePath?: string;
};

const Layout = ({ children, headerClass, homePath = '' }: LayoutProps) => {
  const [footerRef, footerHeight] = useElementHeight<HTMLDivElement>();

  return (
    <>
      {/* .main-container is position: relative, which the footer's
          position: absolute; bottom: 0 resolves against. */}
      <div className="main-container">
        <div id="main-content" className="main-content">
          <Header path={homePath} className={headerClass} />

          <div className="content">{children}</div>

          <Footer ref={footerRef} />
        </div>
      </div>

      {/* The footer is out of normal flow, so this rule reserves its measured
          height below the content. It is a stylesheet rule, not an inline
          style on #main-content. */}
      {footerHeight > 0 && (
        <style id="footer-padding-style">{`#main-content { padding-bottom: ${footerHeight}px; }`}</style>
      )}
    </>
  );
};

export default Layout;
