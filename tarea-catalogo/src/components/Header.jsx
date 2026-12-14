function Header({ businessName, isOpen }) {
  return (
    <header className="site-header">
      <div className="page-width header-content">
        <h1>{businessName}</h1>
        <p className={isOpen ? 'business-status' : 'business-status business-status-closed'}>
          {isOpen ? 'Abierto' : 'Cerrado'}
        </p>
      </div>
    </header>
  );
}

export default Header;
