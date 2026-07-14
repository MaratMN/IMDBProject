import {CategoryMovies} from '@/pages/CategoryMovies/CategoryMovies'
import {Main} from '@/pages/Main/Main'
import {Route, Routes} from 'react-router-dom'
import {FilteredMovies} from '@/pages/FilteredMovies/FilteredMovies'
import {Search} from '@/pages/Search/Search'
import {Favorites} from '@/pages/Favorites/Favorites'
import {PageNotFound} from '@/common/components'
import {Path} from '@/common/routing/path'
import {MovieDetails} from '@/pages/Movie/MovieDetails'



export const Routing = () => (
    <Routes>
        <Route path={Path.Main} element={<Main/>} />
        <Route path={Path.CategoryMovies} element={<CategoryMovies />} />
        <Route path={Path.FilteredMovies} element={<FilteredMovies />} />
        <Route path={Path.Search} element={<Search />} />
        <Route path={Path.Favorites} element={<Favorites />} />
        <Route path={Path.MovieDetails} element={<MovieDetails />} />
        <Route path={Path.NotFound} element={<PageNotFound />} />
    </Routes>
)