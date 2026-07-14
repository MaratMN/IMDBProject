import { useAppDispatch, useAppSelector } from '@/common/hooks';
import type {Movie} from '@/app/Api'
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import {selectIsFavorite, toggleFavorite} from '@/app/ui/App/Slices/favorites-slice'


type Props = {
    movie: Movie;
};

export const FavoriteButton = ({ movie }: Props) => {
    const dispatch = useAppDispatch();
    const isFavorite = useAppSelector((state) => selectIsFavorite(state, movie.id));

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch(toggleFavorite({ movie }));
    };

    return (
        <IconButton onClick={handleClick}>
            {isFavorite ? (
                <FavoriteIcon color="error" />
            ) : (
                <FavoriteBorderIcon />
            )}
        </IconButton>
    );
};

