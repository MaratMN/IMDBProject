import type { GetMoviesResponse } from './MoviesApi.type';
import { BaseApi } from './BaseApi';
import { validateData } from '@/app/Api/validation';
import {
    getMoviesResponseSchema,
    genresResponseSchema,
    searchResponseSchema,
    discoverResponseSchema,
} from './validation/schemas';

export const moviesApi = BaseApi.injectEndpoints({
    endpoints: (build) => ({
        getMoviesByCategory: build.query<GetMoviesResponse, { category: string; page: number }>({
            query: ({ category, page = 1 }) => ({
                url: `/movie/${category}`,
                params: { page },
            }),
            transformResponse: (response) => {
                return validateData(getMoviesResponseSchema, response);
            },
            keepUnusedDataFor: 60,
        }),

        searchMovies: build.query<GetMoviesResponse, { query: string; page?: number }>({
            query: ({ query, page = 1 }) => ({
                url: '/search/movie',
                params: { query, page },
            }),
            transformResponse: (response) => {
                return validateData(searchResponseSchema, response);
            },
        }),

        getGenres: build.query<{ genres: { id: number; name: string }[] }, void>({
            query: () => ({
                url: '/genre/movie/list',
            }),
            transformResponse: (response) => {
                return validateData(genresResponseSchema, response);
            },
        }),

        discoverMovies: build.query<GetMoviesResponse, Record<string, any>>({
            query: (params) => ({
                url: '/discover/movie',
                params: { ...params },
            }),
            transformResponse: (response) => {
                return validateData(discoverResponseSchema, response);
            },
        }),
    }),
});

export const {
    useGetMoviesByCategoryQuery,
    useSearchMoviesQuery,
    useGetGenresQuery,
    useDiscoverMoviesQuery,
} = moviesApi;