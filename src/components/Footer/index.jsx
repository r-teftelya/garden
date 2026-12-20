import ContactBlock from '../ContactBlock';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.footer}>
      <ContactBlock />
      <div className={s.copy}>© {new Date().getFullYear()} Garden Shop</div>
    </footer>
  );
}
