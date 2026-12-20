import { useMemo, useState } from 'react';
import { useGetAllProductsQuery } from '../../store/services/api';
import FiltersBar from '../../components/FiltersBar';
import ProductCard from '../../components/ProductCard';
import { applyProductFilters } from '../../utils/filterProducts';
import Breadcrumbs from '../../components/Breadcrumbs';
import s from './AllProductsPage.module.css';

export default function AllProductsPage() {
  const { data, isLoading, isError } = useGetAllProductsQuery();

  const [filters, setFilters] = useState({
    priceFrom: '',
    priceTo: '',
    discountedOnly: false,
    sort: 'default',
  });

  const onChange = (patch) => setFilters((prev) => ({ ...prev, ...patch }));

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    return applyProductFilters(data, filters);
  }, [data, filters]);

  if (isLoading) return <div className={s.page}><h1 className={s.h1}>All products</h1><p>Loading...</p></div>;
  if (isError) return <div className={s.page}><h1 className={s.h1}>All products</h1><p>Error loading products</p></div>;

  return (
    <div className={s.page}>
      <Breadcrumbs items={[
  { label: 'Home', to: '/' },
  { label: 'All products' },
]} />
      <h1 className={s.h1}>All products</h1>

      <FiltersBar filters={filters} onChange={onChange} />

      <div className={s.grid}>
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
