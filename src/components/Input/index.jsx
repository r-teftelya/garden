import s from './Input.module.css';

export default function Input({ error, ...props }) {
  return (
    <div className={s.wrap}>
      <input className={`${s.input} ${error ? s.error : ''}`} {...props} />
      {error && <div className={s.errorText}>{error}</div>}
    </div>
  );
}
