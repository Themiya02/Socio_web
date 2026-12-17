import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import Footer from "../../components/layout/Footer";
import Container from "../../components/common/Container";
import FilterSidebar from "../../components/common/FilterSidebar";
import Pagination from "../../components/common/Pagination";
import ShopHeader from "../../components/shop/ShopHeader";
import ProductGrid from "../../components/shop/ProductGrid";
import { useFetchData } from "../../hooks/useFetchData";
import { fetchShopProducts } from "../../services/shopService";

const DEFAULT_FILTERS = {
  brand: "",
  category: "",
  maxPrice: 120000,
  onSale: false,
  inStockOnly: false,
};

const ITEMS_PER_PAGE = 6;

export default function ShopPage() {
  const {
    data: allProducts = [],
    isLoading,
    error,
    refetch,
  } = useFetchData(fetchShopProducts);

  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category") || "";

  const [cartCount, setCartCount] = useState(3);
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    category: urlCategory,
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: urlCategory }));
    setCurrentPage(1);
  }, [urlCategory]);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setCurrentPage(1);
    if (nextFilters.category) {
      setSearchParams({ category: nextFilters.category });
    } else if (urlCategory) {
      setSearchParams({});
    }
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleRemoveFilter = (key) => {
    setFilters((prev) => ({
      ...prev,
      [key]: typeof prev[key] === "boolean" ? false : "",
    }));
    if (key === "category" && urlCategory) {
      setSearchParams({});
    }
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchQuery("");
    setSearchParams({});
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = allProducts.filter((product) => {
      if (filters.brand && product.brand !== filters.brand) return false;
      if (filters.category && product.category !== filters.category) return false;
      if (product.price > filters.maxPrice) return false;
      if (filters.onSale && !product.onSale) return false;
      if (filters.inStockOnly && !product.inStock) return false;

      if (query) {
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesSpecs = product.specs.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        if (!matchesTitle && !matchesSpecs && !matchesBrand) return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [allProducts, filters, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const startItem = filteredProducts.length === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(
    startIndex + ITEMS_PER_PAGE,
    filteredProducts.length
  );

  const pageTitle = filters.category || "Accessories";

  return (
    <div id="top" className="min-h-screen bg-slate-50/40 text-slate-900 flex flex-col">
      <TopBanner />
      <AuthNavbar cartCount={cartCount} />

      <main className="flex-1 py-6 sm:py-10 pb-14">
        <Container>
          <div className="flex flex-col lg:flex-row items-start gap-6 xl:gap-8">
            {/* Reusable Filter Sidebar (Desktop) & Drawer (Mobile) */}
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
              mobileOpen={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />

            {/* Main Shop Content */}
            <div className="flex-1 w-full min-w-0">
              <ShopHeader
                title={pageTitle}
                totalCount={filteredProducts.length}
                startItem={startItem}
                endItem={endItem}
                filters={filters}
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                sortBy={sortBy}
                onSortChange={handleSortChange}
                onRemoveFilter={handleRemoveFilter}
                onOpenMobileFilters={() => setMobileFiltersOpen(true)}
              />

              <ProductGrid
                products={paginatedProducts}
                isLoading={isLoading}
                error={error}
                onRetry={refetch}
                onResetFilters={handleResetFilters}
                onAddToCart={handleAddToCart}
              />

              {!isLoading && !error && (
                <Pagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}