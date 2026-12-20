export function applyProductFilters(products, filters) {
  const priceFrom = filters.priceFrom === '' ? null : Number(filters.priceFrom);
  const priceTo = filters.priceTo === '' ? null : Number(filters.priceTo);

  let result = [...products];

  // discounted only
  if (filters.discountedOnly) {
    result = result.filter((p) => p.discont_price !== null && p.discont_price !== undefined);
  }

  // price range (по фактической цене: discont_price если есть, иначе price)
  if (priceFrom !== null && !Number.isNaN(priceFrom)) {
    result = result.filter((p) => (p.discont_price ?? p.price) >= priceFrom);
  }
  if (priceTo !== null && !Number.isNaN(priceTo)) {
    result = result.filter((p) => (p.discont_price ?? p.price) <= priceTo);
  }

  // sort
  if (filters.sort === 'price_asc') {
    result.sort((a, b) => (a.discont_price ?? a.price) - (b.discont_price ?? b.price));
  } else if (filters.sort === 'price_desc') {
    result.sort((a, b) => (b.discont_price ?? b.price) - (a.discont_price ?? a.price));
  }

  return result;
}
