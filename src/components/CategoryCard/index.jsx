import { Link } from 'react-router-dom';
import { API_URL } from '../../store/services/api';
import s from './CategoryCard.module.css';

export default function CategoryCard({ id, title, image }) {
  return (
    <Link to={`/categories/${id}`} className={s.card}>
      <img className={s.img} src={`${API_URL}${image}`} alt={title} />
      <div className={s.title}>{title}</div>
    </Link>
  );
}
