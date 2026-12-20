import { useForm } from 'react-hook-form';
import { useSendOrderMutation } from '../../store/services/api';
import Button from '../Button';
import Input from '../Input';
import s from './OrderForm.module.css';

export default function OrderForm({ items, total, onSuccess }) {
  const [sendOrder, { isLoading }] = useSendOrderMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (formData) => {
    const payload = {
      ...formData,
      items: items.map((x) => ({ id: x.id, count: x.count })),
      total,
    };

    await sendOrder(payload).unwrap();
    reset();
    onSuccess();
  };

  return (
    <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={s.title}>Order details</div>

      <Input
  placeholder="Name"
  error={errors.name?.message}
  {...register('name', { required: 'Enter your name' })}
/>
      {errors.name && <div className={s.error}>{errors.name.message}</div>}

      <Input
  placeholder="Phone"
  error={errors.phone?.message}
  {...register('phone', { required: 'Enter your phone' })}
/>
      {errors.phone && <div className={s.error}>{errors.phone.message}</div>}

      <Input
  placeholder="Email"
  error={errors.email?.message}
  {...register('email', {
    required: 'Enter your email',
    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
  })}
/>
      {errors.email && <div className={s.error}>{errors.email.message}</div>}

      <div className={s.totalRow}>
        <span>Total</span>
        <span className={s.total}>${total}</span>
      </div>

     <Button type="submit" disabled={isLoading || items.length === 0} fullWidth>
  {isLoading ? 'Sending...' : 'Order'}
</Button>
    </form>
  );
}
