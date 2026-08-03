import React, { memo, useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { X, Sparkles, Check, Heart, ShieldCheck } from "lucide-react";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, selectedShadeName?: string) => void;
}

function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToBag
}: QuickViewModalProps) {
  const [selectedShadeIdx, setSelectedShadeIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSelectedShadeIdx(0);
    setAdded(false);
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!product) return null;

  const hasShades = product.shades && product.shades.length > 0;
  const currentShade = hasShades ? product.shades![selectedShadeIdx] : null;

  const handleAdd = useCallback(() => {
    onAddToBag(product, currentShade ? currentShade.name : undefined);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2500);
  }, [onAddToBag, product, currentShade]);

  const handleShadeSelect = useCallback((idx: number) => {
    setSelectedShadeIdx(idx);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            role="presentation"
            aria-hidden="true"
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quickview-title"
            aria-describedby="quickview-desc"
            className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-luxury-rose shadow-2xl rounded-sm z-10 grid grid-cols-1 md:grid-cols-12"
          >
            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-neutral-100 hover:bg-luxury-ruby hover:text-white transition-colors duration-200 rounded-full z-20 focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none"
              aria-label={`Close quick view for ${product.name}`}
            >
              <X aria-hidden="true" className="w-4 h-4" />
            </button>

            <div className="md:col-span-5 bg-neutral-50 relative aspect-[4/5] md:aspect-auto flex items-center justify-center border-b md:border-b-0 md:border-r border-luxury-rose/25">
              <img
                src={product.image}
                alt={`${product.name} - ${product.description.slice(0, 60)} luxury skincare product`}
                width={600}
                height={750}
                loading="lazy"
                decoding="async"
                style={{ aspectRatio: "4/5", contentVisibility: "auto" }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="absolute top-4 left-4 bg-luxury-dark text-white text-[9px] font-sans font-bold uppercase tracking-[0.2em] px-3.5 py-1"
              >
                {product.category}
              </div>
            </div>

            <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-luxury-ruby tracking-[0.3em] font-sans">
                    Prestige Edition
                  </span>
                  <div className="flex justify-between items-baseline">
                    <h3
                      id="quickview-title"
                      className="font-serif text-3xl text-luxury-dark font-medium leading-tight"
                    >
                      {product.name}
                    </h3>
                    <span className="text-xl font-serif font-semibold text-luxury-dark pl-2">
                      {product.price}
                    </span>
                  </div>
                </div>

                <p id="quickview-desc" className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
                  {product.description}
                </p>

                <div className="space-y-2">
                  <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Active Ingredients</p>
                  <ul className="flex flex-wrap gap-1.5" aria-label="List of active ingredients">
                    {product.ingredients.map((ing, k) => (
                      <li
                        key={k}
                        className="text-[10px] bg-neutral-50 border border-neutral-200 text-neutral-600 px-2.5 py-1 rounded-sm font-sans"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Clinical Advantages</p>
                  <ul className="space-y-2" aria-label="List of clinical benefits">
                    {product.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2 text-xs font-sans text-neutral-600 font-light">
                        <Check aria-hidden="true" className="w-4 h-4 text-luxury-ruby flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {hasShades && (
                  <fieldset className="space-y-3 pt-2">
                    <legend className="flex justify-between items-center text-[10px] uppercase tracking-widest text-neutral-400 w-full">
                      <span>Select Luxury Shade:</span>
                      <span className="font-bold text-luxury-dark uppercase">{currentShade?.name}</span>
                    </legend>
                    <div
                      className="flex space-x-2.5"
                      role="radiogroup"
                      aria-label="Available shade options"
                    >
                      {product.shades!.map((shade, idx) => (
                        <button
                          key={shade.name}
                          role="radio"
                          aria-checked={selectedShadeIdx === idx}
                          aria-label={`Shade ${shade.name}`}
                          onClick={() => handleShadeSelect(idx)}
                          style={{ backgroundColor: shade.hex }}
                          className={`w-7 h-7 rounded-full border transition-all duration-300 relative focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none ${
                            selectedShadeIdx === idx
                              ? "border-luxury-dark scale-120 ring-2 ring-luxury-rose"
                              : "border-neutral-300 hover:scale-110"
                          }`}
                        >
                          {selectedShadeIdx === idx && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 flex items-center justify-center text-white text-[10px] mix-blend-difference font-bold"
                            >
                              ✓
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>

              <div className="pt-6 border-t border-luxury-rose/25 space-y-4">
                <div className="flex gap-4">
                  <button
                    onClick={handleAdd}
                    id={`modal-add-tobag-${product.id}`}
                    aria-live="polite"
                    className="flex-1 py-4 bg-luxury-dark hover:bg-luxury-ruby text-white text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300 rounded-sm text-center shadow-md active:scale-98 focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none"
                  >
                    {added ? "✓ ADDED TO YOUR DESPATCH" : "ADD TO LUXURY BAG"}
                  </button>
                  <button
                    aria-label={`Add ${product.name} to wishlist`}
                    className="px-4 border border-luxury-rose hover:border-luxury-ruby text-neutral-400 hover:text-luxury-ruby transition-all duration-300 rounded-sm flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none"
                  >
                    <Heart aria-hidden="true" className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="flex items-center space-x-2 text-[10px] uppercase text-neutral-400 font-sans tracking-widest justify-center">
                  <ShieldCheck aria-hidden="true" className="w-4 h-4 text-luxury-ruby" />
                  <span>Available for nationwide Zimbabwean express & worldwide delivery</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default memo(QuickViewModal);
