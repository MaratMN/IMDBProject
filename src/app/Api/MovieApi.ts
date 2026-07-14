import { BaseApi } from './BaseApi';
import type { GetMoviesResponse } from './MoviesApi.type';
import { validateData } from '@/app/Api/validation';
import {
    movieDetailsSchema,
    creditsResponseSchema,
    getMoviesResponseSchema,
} from './validation/schemas';
import type {CreditsResponse, MovieDetailsResponse} from '@/app/Api/MovieApi.type'


export const movieApi = BaseApi.injectEndpoints({
    endpoints: (build) => ({

        getMovieDetails: build.query<MovieDetailsResponse, number>({
            query: (id) => ({
                url: `/movie/${id}`,
            }),
            transformResponse: (response) => {
                return validateData(movieDetailsSchema, response);
            },
        }),


        getMovieCredits: build.query<CreditsResponse, number>({
            query: (id) => ({
                url: `/movie/${id}/credits`,
            }),
            transformResponse: (response) => {
                return validateData(creditsResponseSchema, response);
            },
        }),


        getSimilarMovies: build.query<GetMoviesResponse, number>({
            query: (id) => ({
                url: `/movie/${id}/similar`,
            }),
            transformResponse: (response) => {
                return validateData(getMoviesResponseSchema, response);
            },
        }),
    }),
});

export const {
    useGetMovieDetailsQuery,
    useGetMovieCreditsQuery,
    useGetSimilarMoviesQuery,
} = movieApi;


