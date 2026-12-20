import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetCategoryProductsQuery } from '../../store/services/api';
import ProductCard from '../../components/ProductCard';
import FiltersBar from '../../components/FiltersBar';
import { applyProductFilters } from '../../utils/filterProducts';
import Breadcrumbs from '../../components/Breadcrumbs';
import s from './CategoryProductsPage.module.css';

export default function CategoryProductsPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useGetCategoryProductsQuery(id);

  const [filters, setFilters] = useState({
    priceFrom: '',
    priceTo: '',
    discountedOnly: false,
    sort: 'default',
  });

  const onChange = (patch) => setFilters((prev) => ({ ...prev, ...patch }));

  const filtered = useMemo(() => {
    if (!data?.data) return [];
    return applyProductFilters(data.data, filters);
  }, [data, filters]);

  if (isLoading) return <div className={s.page}><h1>Loading...</h1></div>;
  if (isError) return <div className={s.page}><h1>Error loading category</h1></div>;

  return (
    <div className={s.page}>
      <Breadcrumbs items={[
  { label: 'Home', to: '/' },
  { label: 'Categories', to: '/categories' },
  { label: data.category?.title || 'Category' },
]} />
      <h1 className={s.h1}>{data.category?.title || 'Category'}</h1>

      <FiltersBar filters={filters} onChange={onChange} />

      <div className={s.grid}>
        {filtered.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
