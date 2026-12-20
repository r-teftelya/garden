import { Link } from 'react-router-dom';
import s from './Breadcrumbs.module.css';

export default function Breadcrumbs({ items }) {
  return (
    <div className={s.wrap}>
      {items.map((it, idx) => {
        const last = idx === items.length - 1;

        if (last || !it.to) {
          return (
            <span key={idx} className={s.current}>
              {it.label}
            </span>
          );
        }

        return (
          <span key={idx} className={s.item}>
            <Link className={s.link} to={it.to}>{it.label}</Link>
            <span className={s.sep}>/</span>
          </span>
        );
      })}
    </div>
  );
}
