import React, { useState, useMemo } from 'react';
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import CategoryNav from '../components/CategoryNav';
import SortBar from '../components/SortBar';
import ProductGrid from '../components/ProductGrid';
import MeeshoBanner from '../components/MeeshoBanner';
import Footer from '../components/Footer';

const WOMEN_CATEGORIES = [
  { id: 'all', label: 'All', subcategories: [] },
  {
    id: 'kurthi',
    label: 'Kurthi',
    subcategories: ['kurthi'],
    image: '/products-webp/women/women-co.webp'
  },
  {
    id: 'modern',
    label: 'Western',
    subcategories: ['western'],
    image: '/products-webp/women/women-hi.webp'
  },
  {
    id: 'tops',
    label: 'Tops',
    subcategories: ['tops'],
    image: '/products-webp/women/women-002.webp'
  },
  {
    id: 'skirts',
    label: 'Skirts',
    subcategories: ['skirts'],
    image: '/products-webp/women/women-001.webp'
  },
  {
    id: 't-shirts',
    label: 'Unisex Tshirts',
    subcategories: ['T-shirts'],
    image: '/products-webp/men/men-036.webp'
  },
  {
    id: 'shirts',
    label: 'Shirts',
    subcategories: ['shirts'],
    image: '/products-webp/women/women-013.webp'
  },
  {
    id: 'jeans',
    label: 'Jeans',
    subcategories: ['jeans'],
    image: '/products-webp/women/women-011.webp'
  },
  {
    id: 'jackets',
    label: 'Jackets',
    subcategories: ['jackets'],
    image: '/products-webp/women/women-004.webp'
  },
  {
    id: 'pants',
    label: 'Pants',
    subcategories: ['pants'],
    image: '/products-webp/women/women-020.webp'
  }
];

const MEN_CATEGORIES = [
  { id: 'all', label: 'All', subcategories: [] },
  {
    id: 't-shirts',
    label: 'T-Shirts',
    subcategories: ['T-shirts', 'polo t-shirts'],
    image: '/products-webp/men/men-036.webp'
  },
  {
    id: 'shirts',
    label: 'Shirts',
    subcategories: ['shirts'],
    image: '/products-webp/men/men-001.webp'
  },
  {
    id: 'jeans',
    label: 'Jeans',
    subcategories: ['jeans'],
    image: '/products-webp/men/men-034.webp'
  },
  {
    id: 'trouser',
    label: 'Trousers',
    subcategories: ['korean trouser'],
    image: '/products-webp/men/men-032.webp'
  },
  {
    id: 'jackets',
    label: 'Outerwear',
    subcategories: ['jackets'],
    image: '/products-webp/men/men-035.webp'
  },
  {
    id: 'shoes',
    label: 'Shoes',
    subcategories: ['shoes'],
    image: '/products-webp/men/men-037.webp'
  },
  {
    id: 'watch',
    label: 'Watches',
    subcategories: ['watch'],
    image: '/products-webp/men/men-040.webp'
  },
  {
    id: 'coolers',
    label: 'Sunglasses',
    subcategories: ['coolers'],
    image: '/products-webp/men/men-042.webp'
  }
];

export default function CollectionPage({
  category = 'women',
  products = [],
  onNavigate
}) {
  const isWomen = category === 'women';
  const categoriesList = isWomen ? WOMEN_CATEGORIES : MEN_CATEGORIES;

  const [selectedCategory, setSelectedCategory] = useState(isWomen ? 'all' : 't-shirts');
  const [sortBy, setSortBy] = useState('oldest');
  const [visibleCount, setVisibleCount] = useState(16);

  // 1. Filter by category
  // 1. Filter by category (includes unisex products)
  const baseCategoryProducts = useMemo(() => {
    return products.filter(
      (p) => p.category === category || p.category === 'both'
    );
  }, [products, category]);

  // 2. Filter by subcategory
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return baseCategoryProducts;

    const matchedCategoryConfig = categoriesList.find((c) => c.id === selectedCategory);
    if (!matchedCategoryConfig || matchedCategoryConfig.subcategories.length === 0) {
      return baseCategoryProducts;
    }

    return baseCategoryProducts.filter((p) => {
      const pSub = (p.subcategory || '').toLowerCase();
      return matchedCategoryConfig.subcategories.some(
        (sub) => sub.toLowerCase() === pSub
      );
    });
  }, [baseCategoryProducts, selectedCategory, categoriesList]);

  // 3. Sort products deterministically
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'newest') {
      // Newest first (highest id)
      return list.sort((a, b) => b.id - a.id);
    }
    if (sortBy === 'oldest') {
      // Oldest first (lowest id)
      return list.sort((a, b) => a.id - b.id);
    }
    if (sortBy === 'price-low') {
      return list.sort((a, b) => {
        const priceA = Number((a.price || '').replace(/[₹,\s]/g, ''));
        const priceB = Number((b.price || '').replace(/[₹,\s]/g, ''));

        return priceA - priceB;
      });
    }

    if (sortBy === 'price-high') {
      return list.sort((a, b) => {
        const priceA = Number((a.price || '').replace(/[₹,\s]/g, ''));
        const priceB = Number((b.price || '').replace(/[₹,\s]/g, ''));

        return priceB - priceA;
      });
    }
    
    return list;
  }, [filteredProducts, sortBy]);

  // 4. Products to render based on load more
  const displayedProducts = useMemo(() => {
    return sortedProducts.slice(0, visibleCount);
  }, [sortedProducts, visibleCount]);

  const handleCategorySelect = (id) => {
    setSelectedCategory(id);
    setVisibleCount(16); // Reset pagination on category change
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 16);
  };

  return (
    <div className="tiora-page-wrapper">
      <AnnouncementBar />

      <div className="tiora-main-container">
        <Header
          currentPath={`/${category}`}
          onNavigate={onNavigate}
          showBack={true}
        />

        {/* Collection Hero Banner matching Reference Image 2 */}
        <section className="tiora-collection-hero" aria-label="Collection Banner">
          <div className="tiora-col-hero-card">
            <div className="tiora-col-hero-bg">
              <img
                src={isWomen ? '/products-webp/women/women-front.webp' : '/products-webp/men/men-front.webp'}
                alt={isWomen ? "Women's Collection Cover" : "Men's Collection Cover"}
                className="tiora-col-hero-img"
                loading="eager"
                fetchpriority="high"
              />
              <div className="tiora-col-hero-overlay" />
            </div>

            <div className="tiora-col-hero-content">
              <h1 className="tiora-col-hero-title">
                {isWomen ? (
                  <>
                    <span>Women's</span>
                    <span>Looks</span>
                  </>
                ) : (
                  <>
                    <span>Men's</span>
                    <span>Looks</span>
                  </>
                )}
              </h1>

              <p className="tiora-col-hero-sub">
                {isWomen ? (
                  <>
                    Trendy outfits for every mood.
                    <br />
                    Everyday style, effortless you.
                  </>
                ) : (
                  <>
                    Refined looks for everyday wear.
                    <br />
                    Effortless style, curated for you.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Category Navigation with Circular Items matching Reference Image 2 */}
        <CategoryNav
          categories={categoriesList}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />

        {/* Sort Bar with real Sort Options & Dynamic Count */}
        <SortBar
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={sortedProducts.length}
        />

        {/* 2-Column Portrait Product Grid */}
        <ProductGrid products={displayedProducts} />

        {/* Load More Button if more products exist */}
        {visibleCount < sortedProducts.length && (
          <div className="tiora-load-more-wrap">
            <p className="tiora-load-more-counter">
              Showing {displayedProducts.length} of {sortedProducts.length} styles
            </p>
            <button
              type="button"
              className="tiora-load-more-btn"
              onClick={handleLoadMore}
              aria-label="Load more styles"
            >
              <span>LOAD MORE STYLES ↓</span>
            </button>
          </div>
        )}

        {/* Meesho Collection Promotional CTA */}
        <MeeshoBanner category={category} />

        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  );
}
