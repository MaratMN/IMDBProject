
export type MovieDetailsResponse = {
    id: number;
    title: string;
    tagline: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    vote_count: number;
    release_date: string;
    runtime: number;
    genres: { id: number; name: string }[];
    status: string;
    budget: number;
    revenue: number;
};

export type CreditsResponse = {
    id: number;
    cast: {
        id: number;
        name: string;
        character: string;
        profile_path: string | null;
    }[];
    crew: {
        id: number;
        name: string;
        job: string;
        profile_path: string | null;
    }[];
};



export type Actor = {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
};


export type Genre = {
    id: number;
    name: string;
};

export type Movie = {
    id: number;
    title: string;
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
    vote_average: number;
    release_date: string;
};

