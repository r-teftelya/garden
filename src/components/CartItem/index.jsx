import { useDispatch } from 'react-redux';
import { API_URL } from '../../store/services/api';
import { changeCount, removeFromCart } from '../../store/slices/cartSlice';
import s from './CartItem.module.css';

export default function CartItem({ id, title, price, discont_price, image, count }) {
  const dispatch = useDispatch();
  const finalPrice = discont_price ?? price;

  const dec = () => dispatch(changeCount({ id, count: count - 1 }));
  const inc = () => dispatch(changeCount({ id, count: count + 1 }));

  return (
    <div className={s.item}>
      <img className={s.img} src={`${API_URL}${image}`} alt={title} />

      <div className={s.main}>
        <div className={s.top}>
          <div className={s.title}>{title}</div>
          <button className={s.remove} onClick={() => dispatch(removeFromCart(id))}>×</button>
        </div>

        <div className={s.bottom}>
          <div className={s.counter}>
            <button className={s.btn} onClick={dec}>-</button>
            <div className={s.count}>{count}</div>
            <button className={s.btn} onClick={inc}>+</button>
          </div>

          <div className={s.priceBlock}>
            <span className={s.price}>${finalPrice}</span>
            {discont_price !== null && discont_price !== undefined && (
              <span className={s.oldPrice}>${price}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
