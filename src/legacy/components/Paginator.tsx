import { Component } from 'react';

interface PaginatorProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export class Paginator extends Component<PaginatorProps> {
  private get pageCount(): number {
    return Math.max(1, Math.ceil(this.props.total / this.props.pageSize));
  }

  private renderPageButton(page: number) {
    const current = page === this.props.page;
    return (
      <button
        className={`page-button${current ? ' page-button--current' : ''}`}
        type="button"
        key={page}
        aria-label={`Page ${page}`}
        aria-current={current ? 'page' : undefined}
        onClick={() => this.props.onPageChange(page)}
      >
        {page}
      </button>
    );
  }

  render() {
    const visiblePageCount = Math.min(this.pageCount, 5);
    const firstPage = Math.min(Math.max(1, this.props.page - 2), this.pageCount - visiblePageCount + 1);
    const pages = Array.from({ length: visiblePageCount }, (_, index) => firstPage + index);
    return (
      <nav className="paginator" aria-label="Search result pages">
        <button type="button" aria-label="Previous page" disabled={this.props.page <= 1} onClick={() => this.props.onPageChange(this.props.page - 1)}>
          Previous
        </button>
        <div className="paginator__pages">{pages.map((page) => this.renderPageButton(page))}</div>
        <span className="paginator__summary">Page {this.props.page} of {this.pageCount}</span>
        <button type="button" aria-label="Next page" disabled={this.props.page >= this.pageCount} onClick={() => this.props.onPageChange(this.props.page + 1)}>
          Next
        </button>
      </nav>
    );
  }
}
