import './globals.css';

export const metadata = {
  title: 'Privacy Policy – School ERP by Good Luck Technologies',
  description:
    'How the School ERP app and website by Good Luck Technologies collect, use and protect information.',
};

export default function RootLayout({ children }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <a href={`${base}/`} className="brand">
              <img src={`${base}/logo.png`} alt="" width="40" height="40" />
              <span>
                <strong>School ERP</strong>
                <small>by Good Luck Technologies</small>
              </span>
            </a>
            <nav>
              <a href={`${base}/`}>Privacy Policy</a>
              <a href={`${base}/account-deletion/`}>Account Deletion</a>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            © {new Date().getFullYear()} Good Luck Technologies · Sales &amp; support: 0304 8799087
          </div>
        </footer>
      </body>
    </html>
  );
}
