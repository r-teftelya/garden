import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductByIdQuery, API_URL } from '../../store/services/api';
import { addToCart } from '../../store/slices/cartSlice';
import Breadcrumbs from '../../components/Breadcrumbs';
import s from './ProductDetailsPage.module.css';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { data, isLoading, isError } = useGetProductByIdQuery(id);

  const product = useMemo(() => (Array.isArray(data) ? data[0] : null), [data]);

  const [count, setCount] = useState(1);

  if (isLoading) return <div className={s.page}><h1>Loading...</h1></div>;
  if (isError || !product) return <div className={s.page}><h1>Error loading product</h1></div>;

  const hasDiscount = product.discont_price !== null && product.discont_price !== undefined;
  const finalPrice = hasDiscount ? product.discont_price : product.price;

  const dec = () => setCount((c) => Math.max(1, c - 1));
  const inc = () => setCount((c) => c + 1);

  const onAdd = () => {
    for (let i = 0; i < count; i += 1) dispatch(addToCart(product));
  };

  return (
    <div className={s.page}>
      <Breadcrumbs items={[
  { label: 'Home', to: '/' },
  { label: 'All products', to: '/products' },
  { label: product.title },
]} />

      <h1 className={s.title}>{product.title}</h1>

      <div className={s.layout}>
        <img className={s.img} src={`${API_URL}${product.image}`} alt={product.title} />

        <div className={s.right}>
          <div className={s.prices}>
            <span className={s.price}>${finalPrice}</span>
            {hasDiscount && <span className={s.oldPrice}>${product.price}</span>}
          </div>

          <div className={s.counterRow}>
            <div className={s.counter}>
              <button className={s.counterBtn} onClick={dec}>-</button>
              <div className={s.counterValue}>{count}</div>
              <button className={s.counterBtn} onClick={inc}>+</button>
            </div>

            <button className={s.addBtn} onClick={onAdd}>
              Add to cart
            </button>
          </div>

          <div className={s.descTitle}>Description</div>
          <div className={s.desc}>
            {product.description || 'No description'}
          </div>
        </div>
      </div>
    </div>
  );
}
