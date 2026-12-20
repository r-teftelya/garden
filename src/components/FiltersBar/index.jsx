import s from './FiltersBar.module.css';

export default function FiltersBar({ filters, onChange }) {
  return (
    <div className={s.bar}>
      <div className={s.group}>
        <span className={s.label}>Price</span>

        <input
          className={s.input}
          type="number"
          placeholder="from"
          value={filters.priceFrom}
          onChange={(e) => onChange({ priceFrom: e.target.value })}
        />
        <input
          className={s.input}
          type="number"
          placeholder="to"
          value={filters.priceTo}
          onChange={(e) => onChange({ priceTo: e.target.value })}
        />
      </div>

      <label className={s.checkbox}>
        <input
          type="checkbox"
          checked={filters.discountedOnly}
          onChange={(e) => onChange({ discountedOnly: e.target.checked })}
        />
        <span>Discounted items</span>
      </label>

      <div className={s.group}>
        <span className={s.label}>Sorted</span>
        <select
          className={s.select}
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          <option value="default">by default</option>
          <option value="price_asc">price: low → high</option>
          <option value="price_desc">price: high → low</option>
        </select>
      </div>
    </div>
  );
}
