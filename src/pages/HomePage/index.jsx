import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useGetCategoriesQuery, useGetAllProductsQuery } from '../../store/services/api';
import CategoryCard from '../../components/CategoryCard';
import ProductCard from '../../components/ProductCard';
import CouponForm from '../../components/CouponForm';
import s from './HomePage.module.css';

export default function HomePage() {
  const { data: categories, isLoading: catLoading } = useGetCategoriesQuery();
  const { data: products, isLoading: prodLoading } = useGetAllProductsQuery();

  const categoriesPreview = useMemo(() => {
    if (!categories) return [];
    return categories.slice(0, 4);
  }, [categories]);

  const salePreview = useMemo(() => {
    if (!products) return [];
    const discounted = products.filter((p) => p.discont_price !== null && p.discont_price !== undefined);
    return discounted.slice(0, 4);
  }, [products]);

  return (
    <div className={s.page}>
      {/* HERO */}
      <section className={s.hero}>
        <div className={s.heroText}>
          <div className={s.heroTitle}>Amazing garden products</div>
          <div className={s.heroSub}>Everything for your garden in one place</div>
          <Link className={s.heroBtn} to="/products">Check out</Link>
        </div>
      </section>

      {/* CATEGORIES PREVIEW */}
      <section className={s.section}>
        <div className={s.sectionTop}>
          <h2 className={s.h2}>Categories</h2>
          <Link className={s.more} to="/categories">All categories →</Link>
        </div>

        {catLoading ? (
          <div>Loading...</div>
        ) : (
          <div className={s.grid}>
            {categoriesPreview.map((c) => <CategoryCard key={c.id} {...c} />)}
          </div>
        )}
      </section>

      {/* COUPON */}
      <section className={s.section}>
        <CouponForm />
      </section>

      {/* SALE PREVIEW */}
      <section className={s.section}>
        <div className={s.sectionTop}>
          <h2 className={s.h2}>Sale</h2>
          <Link className={s.more} to="/discount">All sales →</Link>
        </div>

        {prodLoading ? (
          <div>Loading...</div>
        ) : (
          <div className={s.grid}>
            {salePreview.map((p) => <ProductCard key={p.id} {...p} />)}
          </div>
        )}
      </section>
    </div>
  );
}
