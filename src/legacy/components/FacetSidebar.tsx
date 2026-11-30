import { Component, type ChangeEvent } from 'react';
import type { FacetCounts, FilterKind } from '../../api/contract';

interface FacetSidebarProps {
  facets: FacetCounts;
  filters: string[];
  loading: boolean;
  onToggle: (kind: FilterKind, value: string) => void;
}

interface FacetSidebarState {
  collapsed: Record<FilterKind, boolean>;
}

const GROUP_TITLES: Record<FilterKind, string> = {
  owner: 'Owner',
  tag: 'Tags',
  domain: 'Domain',
  platform: 'Platform',
  classification: 'Classification',
};

const GROUP_ORDER: FilterKind[] = ['owner', 'tag', 'domain', 'platform', 'classification'];

export class FacetSidebar extends Component<FacetSidebarProps, FacetSidebarState> {
  state: FacetSidebarState = {
    collapsed: { owner: false, tag: false, domain: false, platform: false, classification: false },
  };

  UNSAFE_componentWillReceiveProps(nextProps: FacetSidebarProps): void {
    const collapsed = { ...this.state.collapsed };
    let changed = false;
    nextProps.filters.forEach((filter) => {
      const separator = filter.indexOf(':');
      const kind = filter.slice(0, separator) as FilterKind;
      if (kind in collapsed && collapsed[kind]) {
        collapsed[kind] = false;
        changed = true;
      }
    });
    if (changed) this.setState({ collapsed });
  }

  private toggleGroup = (kind: FilterKind): void => {
    this.setState((state) => ({
      collapsed: { ...state.collapsed, [kind]: !state.collapsed[kind] },
    }));
  };

  private handleChange = (kind: FilterKind, value: string) => (event: ChangeEvent<HTMLInputElement>): void => {
    if (event.currentTarget.checked || this.props.filters.includes(`${kind}:${value}`)) {
      this.props.onToggle(kind, value);
    }
  };

  renderGroup(kind: FilterKind) {
    const values = this.props.facets[kind];
    const collapsed = this.state.collapsed[kind];
    const groupId = `facet-group-${kind}`;
    return (
      <fieldset className="facet-group" key={kind} aria-busy={this.props.loading}>
        <legend>
          <button className="facet-group__toggle" type="button" aria-expanded={!collapsed} aria-controls={groupId} onClick={() => this.toggleGroup(kind)}>
            <span>{GROUP_TITLES[kind]}</span>
            <span className="facet-group__chevron" aria-hidden="true">{collapsed ? '+' : '−'}</span>
          </button>
        </legend>
        {!collapsed && (
          <div id={groupId} className="facet-group__values">
            {values.slice(0, 8).map((facet) => {
              const checked = this.props.filters.includes(`${kind}:${facet.value}`);
              return (
                <label className="facet-option" key={facet.value}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={this.handleChange(kind, facet.value)}
                    aria-label={`${facet.label} (${facet.count})`}
                  />
                  <span className="facet-option__label">{facet.label}</span>
                  <span className="facet-option__count">{facet.count}</span>
                </label>
              );
            })}
            {values.length === 0 && <span className="facet-empty">No values available</span>}
          </div>
        )}
      </fieldset>
    );
  }

  render() {
    return (
      <div className="facet-sidebar" aria-busy={this.props.loading}>
        {GROUP_ORDER.map((kind) => this.renderGroup(kind))}
      </div>
    );
  }
}
