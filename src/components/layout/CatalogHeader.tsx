export function CatalogHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Atlas Catalog home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>Atlas Catalog</span>
        </a>
        <span className="environment-label">Internal data catalog</span>
      </header>
    </>
  );
}
