export interface Game {
  id: string;
  name: string;
  slug: string;
  thumb: string;
  description: string;
  category: string;
  tags: string[];
  url: string;
  instructions?: string;
}

export interface GameFeedResponse {
  games: Game[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export interface GameFeedParams {
  number?: number;
  order?: "Hot" | "New" | "Top";
  page?: number;
  cid?: string;
}
