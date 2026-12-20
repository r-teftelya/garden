import { useGetCategoriesQuery } from '../../store/services/api';
import CategoryCard from '../../components/CategoryCard';
import s from './CategoriesPage.module.css';

export default function CategoriesPage() {
  const { data, isLoading, isError } = useGetCategoriesQuery();

  if (isLoading) return <div className={s.page}><h1>Categories</h1><p>Loading...</p></div>;
  if (isError) return <div className={s.page}><h1>Categories</h1><p>Error loading categories</p></div>;

  return (
    <div className={s.page}>
      <h1 className={s.h1}>Categories</h1>

      <div className={s.grid}>
        {data.map((c) => (
          <CategoryCard key={c.id} {...c} />
        ))}
      </div>
    </div>
  );
}
