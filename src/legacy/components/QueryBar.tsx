import { Component, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react';

interface QueryBarProps {
  query: string;
  onSearch: (query: string, source: 'typing' | 'enter') => void;
  disabled?: boolean;
}

interface QueryBarState {
  value: string;
}

export class QueryBar extends Component<QueryBarProps, QueryBarState> {
  private debounceTimer: number | null = null;

  constructor(props: QueryBarProps) {
    super(props);
    this.state = { value: props.query };
  }

  UNSAFE_componentWillReceiveProps(nextProps: QueryBarProps): void {
    if (nextProps.query !== this.props.query) this.setState({ value: nextProps.query });
  }

  componentWillUnmount(): void {
    if (this.debounceTimer) window.clearTimeout(this.debounceTimer);
  }

  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const value = event.currentTarget.value;
    this.setState({ value });
    if (this.debounceTimer) window.clearTimeout(this.debounceTimer);
    this.debounceTimer = window.setTimeout(() => {
      this.props.onSearch(value, 'typing');
      this.debounceTimer = null;
    }, 300);
  };

  private handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    // The old Enter path leaves a scheduled typing search in place.
    this.props.onSearch(this.state.value, 'enter');
  };

  private handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Escape') this.setState({ value: this.props.query });
  };

  render() {
    return (
      <form className="query-bar" role="search" aria-label="Dataset search" onSubmit={this.handleSubmit}>
        <label className="visually-hidden" htmlFor="dataset-query">Search datasets</label>
        <input
          id="dataset-query"
          type="search"
          autoComplete="off"
          value={this.state.value}
          placeholder="Search datasets, owners, or tags"
          onChange={this.handleChange}
          onKeyDown={this.handleKeyDown}
          disabled={this.props.disabled}
        />
        <button type="submit" disabled={this.props.disabled}>Search</button>
      </form>
    );
  }
}

