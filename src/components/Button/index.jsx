import s from './Button.module.css';

export default function Button({
  children,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${s.btn} ${s[variant]}`}
    >
      {children}
    </button>
  );
}
