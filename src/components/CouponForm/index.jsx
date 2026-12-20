import { useForm } from 'react-hook-form';
import { useSendCouponMutation } from '../../store/services/api';
import Button from '../Button';
import Input from '../Input';
import s from './CouponForm.module.css';

export default function CouponForm() {
  const [sendCoupon, { isLoading, isSuccess }] = useSendCouponMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    await sendCoupon(data).unwrap();
    reset();
  };

  return (
    <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={s.title}>5% off on the first order</div>
      <div className={s.sub}>Leave your email and we’ll send you a coupon.</div>
<Input
  placeholder="Email"
  error={errors.email?.message}
  {...register('email', {
    required: 'Enter your email',
    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
  })}
/>
      {errors.email && <div className={s.error}>{errors.email.message}</div>}

      <Button type="submit" disabled={isLoading} fullWidth>
  {isLoading ? 'Sending...' : 'Get a discount'}
</Button>

      {isSuccess && <div className={s.success}>Sent! Check your email.</div>}
    </form>
  );
}
