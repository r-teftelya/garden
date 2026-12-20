import s from './Modal.module.css';

export default function Modal({ title, text, onClose }) {
  return (
    <div className={s.backdrop} onClick={onClose}>
      <div className={s.modal} onClick={(e) => e.stopPropagation()}>
        <div className={s.top}>
          <div className={s.title}>{title}</div>
          <button className={s.close} onClick={onClose}>×</button>
        </div>
        <div className={s.text}>{text}</div>
      </div>
    </div>
  );
}
