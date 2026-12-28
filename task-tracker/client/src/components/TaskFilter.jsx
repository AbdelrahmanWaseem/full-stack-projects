const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

/**
 * Presentational component: receives the current filter + counts as props
 * and notifies App.jsx when the user clicks a filter tab.
 */
export function TaskFilter({ activeFilter, onChange, counts }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Filter tasks">
      {FILTERS.map(({ key, label }) => {
        const isActive = activeFilter === key;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`filter-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChange(key)}
          >
            {label} <span className="count">{counts[key]}</span>
          </button>
        );
      })}
    </div>
  );
}
