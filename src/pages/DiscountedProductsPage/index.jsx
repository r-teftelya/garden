import { useGetAllProductsQuery } from '../../store/services/api';
import ProductCard from '../../components/ProductCard';
import Breadcrumbs from '../../components/Breadcrumbs';
import s from './DiscountedProductsPage.module.css';

export default function DiscountedProductsPage() {
  const { data, isLoading, isError } = useGetAllProductsQuery();

  if (isLoading) return <div className={s.page}><h1>Discounted items</h1><p>Loading...</p></div>;
  if (isError) return <div className={s.page}><h1>Discounted items</h1><p>Error loading products</p></div>;

  const discounted = data.filter((p) => p.discont_price !== null && p.discont_price !== undefined);

  return (
    <div className={s.page}>
      <Breadcrumbs items={[
  { label: 'Home', to: '/' },
  { label: 'Discounted items' },
]} />
      <h1 className={s.h1}>Discounted items</h1>

      <div className={s.grid}>
        {discounted.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
