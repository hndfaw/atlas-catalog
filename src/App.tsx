export default function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Atlas Catalog home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>Atlas Catalog</span>
        </a>
        <span className="environment-label">Internal data catalog</span>
      </header>
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <p className="eyebrow">DATA DISCOVERY</p>
        <h1 id="welcome-title">Find the data you need.</h1>
        <p className="intro-copy">Search datasets, owners, and compliance tags across Atlas.</p>
        <form className="search-placeholder" role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="visually-hidden" htmlFor="dataset-search">Search datasets</label>
          <input id="dataset-search" type="search" placeholder="Search datasets, owners, or tags" />
          <button type="submit">Search</button>
        </form>
        <p className="catalog-note">Search results will appear here.</p>
      </section>
    </main>
  );
}
