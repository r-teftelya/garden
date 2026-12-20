import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useGetAllProductsQuery } from '../../store/services/api';
import ProductCard from '../../components/ProductCard';
import Breadcrumbs from '../../components/Breadcrumbs';
import s from './FavoritesPage.module.css';

export default function FavoritesPage() {
  const favIds = useSelector((state) => state.favorites.ids);
  const { data: products, isLoading, isError } = useGetAllProductsQuery();

  const favProducts = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => favIds.includes(p.id));
  }, [products, favIds]);

  if (isLoading) return <div className={s.page}><h1 className={s.h1}>Favorites</h1><p>Loading...</p></div>;
  if (isError) return <div className={s.page}><h1 className={s.h1}>Favorites</h1><p>Error loading products</p></div>;

  return (
    <div className={s.page}> 
    <Breadcrumbs items={[
  { label: 'Home', to: '/' },
  { label: 'Favorites' },
]} />

      <h1 className={s.h1}>Favorites</h1>

      {favIds.length === 0 ? (
        <div className={s.empty}>
          <div className={s.emptyTitle}>No favorites yet</div>
          <div className={s.emptyText}>Click ♥ on product cards to add them here.</div>
        </div>
      ) : (
        <div className={s.grid}>
          {favProducts.map((p) => <ProductCard key={p.id} {...p} />)}
        </div>
      )}
    </div>
  );
}
