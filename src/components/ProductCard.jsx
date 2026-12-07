import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, Eye, ShoppingCart, Check } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [qty, setQty] = useState(25);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const isLiked = isInWishlist(product.id);

  // Extract pricing cleanly
  const mrpPrice =
    product.price ||
    (() => {
      const mrp = product.features?.find(
        (f) => typeof f === 'string' && f.toLowerCase().includes('mrp')
      );
      if (mrp) {
        const match = mrp.match(/(\d+[\d,.]*)/);
        return match ? match[1].replace(/,/g, '') : null;
      }
      return null;
    })();

  const activePrice = product.salePrice || mrpPrice;

  return (
    <div className="bg-white p-[15px] rounded-[8px] shadow-[0_0_4px_rgba(0,0,0,0.12)] hover:shadow-[0_10px_24px_rgba(0,114,182,0.16)] hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative">
      {/* Thumbnail Stage */}
      <div className="relative overflow-hidden aspect-square bg-white rounded-[6px] mb-3">
        {/* Top-Left Badge ("Bulk Discount Available" exact style) */}
        <span className="absolute top-[7px] left-[7px] z-10 bg-[#222222] text-[#DCDCDC] text-[8px] font-extrabold uppercase tracking-wider px-[10px] py-[4px] rounded-[15px]">
          Bulk Discount Available
        </span>

        {/* Top-Right Quick Icons */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-1.5">
          <button
            onClick={handleWishlist}
            className="w-7 h-7 bg-white rounded shadow-sm border border-gray-100 flex items-center justify-center transition-all cursor-pointer hover:text-[#0072B6]"
            title="Save to Shortlist"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isLiked ? 'fill-[#0072B6] text-[#0072B6]' : 'text-[#333333]'
              }`}
            />
          </button>
          <Link
            to={`/product/${product.slug}`}
            className="w-7 h-7 bg-white rounded shadow-sm border border-gray-100 hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[#333333] hover:text-[#0072B6]"
            title="Quick View"
          >
            <Eye className="w-3.5 h-3.5" />
          </Link>
        </div>

        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 p-1"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400?text=Product+Image';
            }}
          />
        </Link>

        {/* Desktop Slide-Up Hover Bar (.wd-hover-quick.wd-quantity-overlap) */}
        <div className="hidden sm:flex absolute left-0 right-0 bottom-0 h-[38px] bg-[#1B85C4] hover:bg-[#38BDF8] text-white items-center translate-y-full group-hover:translate-y-0 transition-all duration-300 z-20">
          {/* Quantity Stepper */}
          <div
            className="flex items-center h-full border-r border-white/25 w-[76px] shrink-0"
            onClick={(e) => e.preventDefault()}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQty((q) => Math.max(1, q - 5));
              }}
              className="w-6 h-full flex items-center justify-center hover:bg-black/15 text-xs font-bold cursor-pointer"
            >
              -
            </button>
            <span className="flex-1 text-center text-[11px] font-bold">{qty}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQty((q) => q + 5);
              }}
              className="w-6 h-full flex items-center justify-center hover:bg-black/15 text-xs font-bold cursor-pointer"
            >
              +
            </button>
          </div>

          {/* Add to Enquiry Cart Action */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 h-full text-[11px] font-bold uppercase tracking-wide flex items-center justify-center gap-1 cursor-pointer px-1"
          >
            {addedFeedback ? (
              <span className="inline-flex items-center gap-1 animate-pop">
                <Check className="w-3.5 h-3.5" />
                <span>ADDED</span>
              </span>
            ) : (
              <span>ADD TO ENQUIRY</span>
            )}
          </button>
        </div>
      </div>

      {/* Centered Product Title (Poppins 14px 500 #333333 2-line clamp) */}
      <Link to={`/product/${product.slug}`} className="block text-center mb-1.5 flex-grow">
        <h3 className="font-poppins font-medium text-[13px] sm:text-[14px] text-[#333333] hover:text-[#0072B6] transition-colors line-clamp-2 leading-snug">
          {product.name}
        </h3>
      </Link>

      {/* Centered Pricing Row */}
      <div className="text-center mt-auto pt-1">
        {activePrice ? (
          <div className="flex flex-wrap items-baseline justify-center gap-1.5 text-[13px]">
            {product.salePrice && mrpPrice && (
              <del className="text-[#BBBBBB] text-[12px]">
                ₹{parseFloat(mrpPrice).toLocaleString('en-IN')}
              </del>
            )}
            <ins className="no-underline font-semibold text-[#1B85C4] text-[14px]">
              ₹{parseFloat(activePrice).toLocaleString('en-IN')}
            </ins>
            <span className="text-[11px] text-[#767676]">Exc. Tax</span>
          </div>
        ) : (
          <div className="text-[12px] font-semibold text-[#1B85C4]">Price on Request</div>
        )}

        {/* Mobile Quick Add Action (since hover doesn't trigger nicely on touch phones) */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="sm:hidden mt-2.5 w-full py-1.5 px-2 rounded-[6px] bg-[#1B85C4] hover:bg-[#0072B6] text-white text-[10px] font-bold uppercase tracking-wide flex items-center justify-center gap-1 cursor-pointer active:scale-95 transition-transform"
        >
          {addedFeedback ? (
            <span className="inline-flex items-center gap-1 animate-pop">
              <Check className="w-3 h-3" />
              <span>Added!</span>
            </span>
          ) : (
            <>
              <ShoppingCart className="w-3 h-3" />
              <span>Add to Enquiry</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
