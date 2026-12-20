import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../../components/CartItem';
import OrderForm from '../../components/OrderForm';
import Modal from '../../components/Modal';
import { clearCart } from '../../store/slices/cartSlice';
import Breadcrumbs from '../../components/Breadcrumbs';
import s from './CartPage.module.css';

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);

  const total = useMemo(() => {
    return items.reduce((sum, x) => {
      const finalPrice = x.discont_price ?? x.price;
      return sum + finalPrice * x.count;
    }, 0);
  }, [items]);

  const onSuccess = () => {
    dispatch(clearCart());
    setShowModal(true);
  };

  return (
    <div className={s.page}>
      <Breadcrumbs items={[
  { label: 'Home', to: '/' },
  { label: 'Shopping cart' },
]} />

      <h1 className={s.h1}>Shopping cart</h1>

      {items.length === 0 ? (
        <div className={s.empty}>
          <div className={s.emptyTitle}>Your cart is empty</div>
          <div className={s.emptyText}>Add products from the catalog.</div>
        </div>
      ) : (
        <div className={s.layout}>
          <div className={s.list}>
            {items.map((x) => (
              <CartItem key={x.id} {...x} />
            ))}
          </div>

          <div className={s.side}>
            <OrderForm items={items} total={total} onSuccess={onSuccess} />
          </div>
        </div>
      )}

      {showModal && (
        <Modal
          title="Congratulations!"
          text="Your order has been placed successfully."
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
