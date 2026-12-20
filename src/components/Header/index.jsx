import { NavLink } from 'react-router-dom';
import s from './Header.module.css';
import { useSelector } from 'react-redux';

export default function Header() {
  const totalCount = useSelector((state) =>
  state.cart.items.reduce((sum, x) => sum + x.count, 0)
  
);
const favCount = useSelector((state) => state.favorites.ids.length);
  return (
    <header className={s.header}>
      <div className={s.logo}>Garden Shop</div>

      <nav className={s.nav}>
        <NavLink to="/" className={({ isActive }) => isActive ? s.active : ''}>
          Home
        </NavLink>
        <NavLink to="/categories" className={({ isActive }) => isActive ? s.active : ''}>
          Categories
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => isActive ? s.active : ''}>
          All products
        </NavLink>
        <NavLink to="/discount" className={({ isActive }) => isActive ? s.active : ''}>
          Discounted items
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => (isActive ? s.active : '')}>
         Favorites ({favCount})
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => isActive ? s.active : ''}>
          Cart ({totalCount})
        </NavLink>
      </nav>
    </header>
  );
}
