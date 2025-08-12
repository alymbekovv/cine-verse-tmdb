type IMovieItem = {
  adult: boolean;
  backdrop_path: string;
  media_type: "movie" | "tv";
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title?: string;
  original_name?: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date?: string;
  first_air_date?: string;
  title?: string;
  name?: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

type IMoviesResponse = {
  page: number;
  results: IMovieItem[];
  total_pages: number;
  total_results: number;
};

export type ISearchItem = {
  id: number;
  media_type: "movie" | "tv";
  title?: string;
  name?: string;
  poster_path?: string;
  profile_path?: string;
  backdrop_path?: string;
  overview?: string;
};

export type ISearchResponse = {
  page: number;
  results: ISearchItem[];
  total_pages: number;
  total_results: number;
};
