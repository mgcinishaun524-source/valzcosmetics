import React, { useState, useEffect, useMemo, Suspense, lazy } from "react";
import { AnimatePresence } from "motion/react";
import CosmeticLoader from "./components/CosmeticLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatsAppFloat from "./components/WhatsAppFloat";
import QuickViewModal from "./components/QuickViewModal";
import ShoppingBagDrawer from "./components/ShoppingBagDrawer";

import { Product } from "./types";

const Story = lazy(() => import("./components/Story"));
const Collection = lazy(() => import("./components/Collection"));
const Boutique = lazy(() => import("./components/Boutique"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Footer = lazy(() => import("./components/Footer"));

interface BagItem {
  product: Product;
  selectedShade?: string;
  quantity: number;
}

const SectionFallback: React.FC<{ label: string }> = ({ label }) => (
  <div
    aria-hidden="true"
    className="py-24 md:py-32 flex items-center justify-center bg-white"
  >
    <div
      className="w-10 h-10 border-2 border-luxury-rose/30 border-t-luxury-ruby rounded-full animate-spin"
      aria-label={`Loading ${label} section`}
    />
  </div>
);

export default React.memo(function App() {
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem("valz_loader_shown");
    } catch {
      return true;
    }
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem("valz_luxury_bag");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleHashClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        e.preventDefault();
        const el = document.getElementById(href.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.setAttribute("tabindex", "-1");
          el.focus({ preventScroll: true });
          setTimeout(() => el.removeAttribute("tabindex"), 1000);
        }
      }
    };
    document.addEventListener("click", handleHashClick);
    return () => document.removeEventListener("click", handleHashClick);
  }, []);

  useEffect(() => {
    document.title = "Valz Cosmetics | Authentic Luxury Skincare & Beauty Boutique Zimbabwe";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      const m = document.createElement("meta");
      m.name = "description";
      m.content =
        "Shop 100% original, authenticated skincare and premium beauty formulas at Valz Cosmetics. Sourcing certified Garnier, CeraVe, The Ordinary, Nivea, and Oh So Heavenly directly to Bulawayo, Harare, and countrywide.";
      document.head.appendChild(m);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("valz_luxury_bag", JSON.stringify(bagItems));
    } catch {
      /* ignore quota errors */
    }
  }, [bagItems]);

  const handleLearnMore = () => {
    const storySection = document.getElementById("story");
    if (storySection) {
      storySection.scrollIntoView({ behavior: "smooth", block: "start" });
      storySection.setAttribute("tabindex", "-1");
      storySection.focus({ preventScroll: true });
    }
  };

  const handleSelectProduct = useMemo(
    () => (product: Product) => {
      setSelectedProduct(product);
      setIsQuickViewOpen(true);
    },
    []
  );

  const handleAddToBag = useMemo(
    () => (product: Product, selectedShade?: string) => {
      setBagItems((prev) => {
        const existingIdx = prev.findIndex(
          (item) =>
            item.product.id === product.id && item.selectedShade === selectedShade
        );
        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx].quantity += 1;
          return updated;
        }
        return [...prev, { product, selectedShade, quantity: 1 }];
      });
      setIsBagOpen(true);
    },
    []
  );

  const handleRemoveItem = useMemo(
    () => (productId: string, selectedShade?: string) => {
      setBagItems((prev) =>
        prev.filter(
          (item) =>
            !(item.product.id === productId && item.selectedShade === selectedShade)
        )
      );
    },
    []
  );

  const handleUpdateQuantity = useMemo(
    () => (productId: string, delta: number, selectedShade?: string) => {
      setBagItems((prev) =>
        prev
          .map((item) => {
            if (
              item.product.id === productId &&
              item.selectedShade === selectedShade
            ) {
              return { ...item, quantity: item.quantity + delta };
            }
            return item;
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const cartCount = useMemo(
    () => bagItems.reduce((acc, curr) => acc + curr.quantity, 0),
    [bagItems]
  );

  return (
    <>
      <a
        href="#main-editorial"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-luxury-dark focus:text-luxury-rose focus:px-4 focus:py-2 focus:text-[10px] focus:uppercase focus:tracking-widest focus:font-bold focus:rounded-sm"
      >
        Skip to main content
      </a>

      <AnimatePresence mode="wait">
        {isLoading && (
          <CosmeticLoader
            onComplete={() => {
              try {
                sessionStorage.setItem("valz_loader_shown", "true");
              } catch {
                /* ignore */
              }
              setIsLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      <div
        id="valz-brand-wrap"
        className="min-h-screen flex flex-col justify-between selection:bg-luxury-rose bg-white text-neutral-900 overflow-x-hidden antialiased"
      >
        <div
          role="banner"
          aria-label="Promotional banner"
          className="bg-luxury-dark text-luxury-rose py-2.5 text-[9px] uppercase tracking-[0.25em] text-center font-bold relative z-60 border-b border-luxury-rose/25 px-4"
        >
          Complimentary Luxury Petal Wrapping &amp; Express Countrywide Shipping
          on Special Curated Combos
        </div>

        <Navbar onOpenBag={() => setIsBagOpen(true)} cartCount={cartCount} />

        <main id="main-editorial" role="main" tabIndex={-1}>
          <Hero onLearnMore={handleLearnMore} />

          <Suspense fallback={<SectionFallback label="Story" />}>
            <Story />
          </Suspense>

          <Suspense fallback={<SectionFallback label="Collection" />}>
            <Collection
              onSelectProduct={handleSelectProduct}
              onAddToBag={handleAddToBag}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback label="Boutique" />}>
            <Boutique />
          </Suspense>

          <Suspense fallback={<SectionFallback label="Testimonials" />}>
            <Testimonials />
          </Suspense>
        </main>

        <Suspense fallback={<SectionFallback label="Footer" />}>
          <Footer />
        </Suspense>

        <WhatsAppFloat />

        <QuickViewModal
          product={selectedProduct}
          isOpen={isQuickViewOpen}
          onClose={() => {
            setIsQuickViewOpen(false);
            setSelectedProduct(null);
          }}
          onAddToBag={handleAddToBag}
        />

        <ShoppingBagDrawer
          isOpen={isBagOpen}
          onClose={() => setIsBagOpen(false)}
          items={bagItems}
          onRemove={handleRemoveItem}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </div>
    </>
  );
});
