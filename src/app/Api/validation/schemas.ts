import { z } from 'zod';

export const movieSchema = z.object({
    id: z.number(),
    title: z.string(),
    overview: z.string(),
    poster_path: z.string().nullable(),
    backdrop_path: z.string().nullable(),
    vote_average: z.number(),
    vote_count: z.number(),
    release_date: z.string(),
    genre_ids: z.array(z.number()),
    original_language: z.string(),
    original_title: z.string(),
    popularity: z.number(),
    adult: z.boolean(),
    video: z.boolean(),
});

export const getMoviesResponseSchema = z.object({
    page: z.number(),
    results: z.array(movieSchema),
    total_pages: z.number(),
    total_results: z.number(),
});

export const movieDetailsSchema = z.object({
    id: z.number(),
    title: z.string(),
    tagline: z.string().default(''), // 👈 Если нет, будет пустая строка
    overview: z.string(),
    poster_path: z.string().nullable(),
    backdrop_path: z.string().nullable(),
    vote_average: z.number(),
    vote_count: z.number(),
    release_date: z.string(),
    runtime: z.number(),
    genres: z.array(z.object({
        id: z.number(),
        name: z.string(),
    })),
    status: z.string(),
    budget: z.number(),
    revenue: z.number(),
});

export const creditsResponseSchema = z.object({
    id: z.number(),
    cast: z.array(z.object({
        id: z.number(),
        name: z.string(),
        character: z.string(),
        profile_path: z.string().nullable(),
    })),
    crew: z.array(z.object({
        id: z.number(),
        name: z.string(),
        job: z.string(),
        profile_path: z.string().nullable(),
    })),
});

export const genresResponseSchema = z.object({
    genres: z.array(z.object({
        id: z.number(),
        name: z.string(),
    })),
});

export const searchResponseSchema = getMoviesResponseSchema;

export const discoverResponseSchema = getMoviesResponseSchema;