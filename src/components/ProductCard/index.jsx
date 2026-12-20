import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { API_URL } from '../../store/services/api';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import s from './ProductCard.module.css';

export default function ProductCard({ id, title, price, discont_price, image, ...rest }) {
  const dispatch = useDispatch();
  const favIds = useSelector((state) => state.favorites.ids);
  const isFav = favIds.includes(id);

  const hasDiscount = discont_price !== null && discont_price !== undefined;
  const finalPrice = hasDiscount ? discont_price : price;

  const onAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ id, title, price, discont_price, image, ...rest }));
  };

  const onFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(id));
  };

  return (
    <Link to={`/products/${id}`} className={s.card}>
      <div className={s.imgWrap}>
        <img className={s.img} src={`${API_URL}${image}`} alt={title} />

        {hasDiscount && <div className={s.badge}>Sale</div>}

        <button
          className={`${s.favBtn} ${isFav ? s.favActive : ''}`}
          onClick={onFav}
          aria-label="Add to favorites"
          title="Favorites"
        >
          ♥
        </button>

        <button className={s.addBtn} onClick={onAdd}>
          Add to cart
        </button>
      </div>

      <div className={s.title}>{title}</div>

      <div className={s.prices}>
        <span className={s.price}>${finalPrice}</span>
        {hasDiscount && <span className={s.oldPrice}>${price}</span>}
      </div>
    </Link>
  );
}
