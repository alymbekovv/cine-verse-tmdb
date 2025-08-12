namespace ACTORS {
  export type GetCreditsReq = string | undefined;

  export type GetCreditsRes = {
    id: number;
    cast: Array<Cast>;
    crew: Array<Crew>;
  };

  export type Cast = {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
    gender: number;
    known_for_department: string;
    original_name: string;
    popularity: number;
    cast_id: number;
    credit_id: string;
    order: number;
  };

  export type Crew = {
    id: number;
    name: string;
    department: string;
    job: string;
    profile_path: string | null;
    credit_id: string;
  };
}
