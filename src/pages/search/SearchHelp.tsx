export function SearchHelp() {
  return (
    <details className="search-help">
      <summary>Search tips</summary>
      <div className="search-help__content">
        <p>Search across dataset names, descriptions, tags, owners, teams, domains, and platforms.</p>
        <ul>
          <li>Use more than one word to narrow the result set.</li>
          <li>Select multiple values within one filter group to match either value.</li>
          <li>Use filters from different groups together to narrow results further.</li>
          <li>Press <kbd>Enter</kbd> to run the current query immediately.</li>
        </ul>
      </div>
    </details>
  );
}
