import { createSlice} from '@reduxjs/toolkit';
import type { Movie } from '@/app/Api';

type FavoritesState = {
    items: Movie[];
};

const loadFavorites = (): Movie[] => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
};

const initialState: FavoritesState = {
    items: loadFavorites(),
};

export const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    selectors: {
        selectFavorites: (state) => state.items,
        selectIsFavorite: (state, id: number) => state.items.some((m) => m.id === id),
        selectFavoritesCount: (state) => state.items.length,
    },
    reducers: (create) => ({
        toggleFavorite: create.reducer<{ movie: Movie }>((state, action) => {
            const { movie } = action.payload;
            const index = state.items.findIndex((m) => m.id === movie.id);
            if (index === -1) {
                state.items.push(movie);
            } else {
                state.items.splice(index, 1);
            }
            localStorage.setItem('favorites', JSON.stringify(state.items));
        }),
    }),
});

export const { toggleFavorite} = favoritesSlice.actions;
export const { selectFavorites, selectIsFavorite} = favoritesSlice.selectors;
export const favoritesReducer = favoritesSlice.reducer;