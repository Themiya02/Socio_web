import { useState, useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";
import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import Container from "../../components/common/Container";
import ProductGallery from "../../components/product/ProductGallery";
import ProductPurchasePanel from "../../components/product/ProductPurchasePanel";
import ProductDetailsTabs from "../../components/product/ProductDetailsTabs";
import RelatedProducts from "../../components/product/RelatedProducts";
import Footer from "../../components/layout/Footer";
import { DEFAULT_PRODUCT_DETAIL } from "../../data/productDetailData";
import {
  FLASH_OFFERS,
  NEW_ARRIVALS,
  SHOP_PRODUCTS,
} from "../../data/mockData";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [cartCount, setCartCount] = useState(3);
  const [activeTab, setActiveTab] = useState("specs");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const activeProduct = useMemo(() => {
    if (!id) return DEFAULT_PRODUCT_DETAIL;

    const catalog = [...SHOP_PRODUCTS, ...FLASH_OFFERS, ...NEW_ARRIVALS];
    const matched = catalog.find((item) => String(item.id) === String(id));
    if (!matched) return DEFAULT_PRODUCT_DETAIL;

    const saveAmount =
      matched.saveAmount ??
      Math.max(0, (matched.originalPrice || matched.price) - matched.price);
    const discountPercent = matched.originalPrice
      ? Math.round((saveAmount / matched.originalPrice) * 100)
      : DEFAULT_PRODUCT_DETAIL.discountPercent;

    return {
      ...DEFAULT_PRODUCT_DETAIL,
      ...matched,
      brand: matched.brand || DEFAULT_PRODUCT_DETAIL.brand,
      brandStoreLabel: `${(
        matched.brand || DEFAULT_PRODUCT_DETAIL.brand
      ).toUpperCase()} | Official Store Sri Lanka`,
      saveAmount,
      discountPercent,
      gallery: matched.image
        ? [
            { id: "main", image: matched.image, alt: matched.title },
            ...DEFAULT_PRODUCT_DETAIL.gallery.slice(1),
          ]
        : DEFAULT_PRODUCT_DETAIL.gallery,
    };
  }, [id]);

  const handleAddToCart = (qty = 1) => {
    setCartCount((prev) => prev + qty);
  };

  const handleJumpToReviews = () => {
    setActiveTab("reviews");
    const target = document.getElementById("product-details-tabs");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50/40 text-slate-900 flex flex-col">
      <TopBanner />
      <AuthNavbar cartCount={cartCount} />

      <main className="flex-1 py-6 sm:py-10 pb-14 sm:pb-16">
        <Container>
          {/* Top Split Section: Gallery + Purchase Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-6 xl:col-span-7 min-w-0">
              <ProductGallery
                gallery={activeProduct.gallery}
                quickSpecs={activeProduct.quickSpecs}
                genuineLabel={`100% Genuine ${activeProduct.brand}`}
                techBadge={activeProduct.techBadge}
              />
            </div>

            <div className="lg:col-span-6 xl:col-span-5 min-w-0">
              <ProductPurchasePanel
                product={activeProduct}
                onAddToCart={handleAddToCart}
                onReviewsClick={handleJumpToReviews}
              />
            </div>
          </div>

          {/* Middle Tabbed Specifications, Architecture, Reviews & Warranty */}
          <ProductDetailsTabs
            product={activeProduct}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Bottom Related Products Slider */}
          <RelatedProducts onAddToCart={() => handleAddToCart(1)} />
        </Container>
      </main>

      <Footer />
    </div>
  );
}