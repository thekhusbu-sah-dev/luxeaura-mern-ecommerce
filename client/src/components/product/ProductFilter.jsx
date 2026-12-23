import { CATEGORIES, OCCASIONS, PRICE_RANGES, SORT_OPTIONS } from '../../utils/constants';
import './Product.css';

const ProductFilter = ({ filters, onChange, onReset }) => {
  const handlePriceChange = (e) => {
    const selected = PRICE_RANGES[Number(e.target.value)] || PRICE_RANGES[0];
    onChange({
      minPrice: selected.min,
      maxPrice: selected.max,
      priceIndex: e.target.value,
      page: 1,
    });
  };

  return (
    <div className="home-filter-bar" role="search" aria-label="Filter products">
      <div className="filter-item">
        <select
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value, page: 1 })}
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'Category: All' : cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-item">
        <select
          value={filters.occasion}
          onChange={(e) => onChange({ occasion: e.target.value, page: 1 })}
          aria-label="Filter by occasion"
        >
          {OCCASIONS.map((occ) => (
            <option key={occ} value={occ}>
              {occ === 'All' ? 'Occasion: All' : occ}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-item">
        <select
          value={filters.priceIndex ?? 0}
          onChange={handlePriceChange}
          aria-label="Filter by price range"
        >
          {PRICE_RANGES.map((range, idx) => (
            <option key={range.label} value={idx}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-item">
        <select
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value, page: 1 })}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-search">
        <input
          type="text"
          placeholder="Search gowns, jewellery, suits…"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value, page: 1 })}
          aria-label="Search products"
        />
        <i className="fa-solid fa-magnifying-glass search-icon" />
      </div>

      {onReset && (
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={onReset}
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default ProductFilter;
