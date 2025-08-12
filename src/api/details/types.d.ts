namespace DETAILS {
  export type GetDetailsReq = void;

  export type GetDetailsRes = {
    id: number | string;
    title?: string;
    name?: string;
    original_title: string;
    release_date?: string;
    first_air_date?: string;
    overview: string;
    poster_path: string;
    backdrop_path: string;
    vote_average: number;
    genres: Array<{ id: number; name: string }>;
    runtime?: number;
    episode_run_time?: number[];
    status: string;
    tagline: string;
    homepage: string;
    original_language: string;
    spoken_languages: Array<{
      english_name: string;
      iso_639_1: string;
      name: string;
    }>;
    production_companies: Array<{
      name: string;
      logo_path: string | null;
      origin_country: string;
    }>;
    production_countries: Array<{
      iso_3166_1: string;
      name: string;
    }>;
    budget?: number;
    revenue?: number;
    imdb_id?: string;
    number_of_seasons?: number;
    number_of_episodes?: number;
    last_air_date?: string;
    next_episode_to_air?: unknown;
  };
}
