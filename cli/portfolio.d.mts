/** Search and read public portfolio sources. */
export interface PageSummary {
  id: string;
  title: string;
  url: string;
  markdown: string;
  summary: string;
}

export interface SearchHit extends PageSummary {
  excerpt: string;
}

export interface Page extends PageSummary {
  text: string;
}

export interface Pagination {
  /** Number of results to return, from 1 to 20. Defaults to 5. */
  limit?: number;
  /** Pass the previous next_cursor with the same query. */
  cursor?: string;
}

export interface Results<T> {
  items: T[];
  total: number;
  next_cursor: string | null;
}

export function listPages(options?: Pagination): Promise<Results<PageSummary>>;
export function searchPages(query: string, options?: Pagination): Promise<Results<SearchHit>>;
export function getPage(id: string): Promise<Page>;
