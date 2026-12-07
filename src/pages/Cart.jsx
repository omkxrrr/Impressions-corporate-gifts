import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const delivery = getCartTotal() > 1000 ? 0 : 99;

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 bg-[#F4F9FD]">
        <div className="bg-white p-8 rounded-full shadow-sm mb-6 border border-sky-100">
          <ShoppingBag className="w-16 h-16 text-sky-300" />
        </div>
        <h2 className="text-2xl font-display font-extrabold text-[#0072B6] mb-2">Your inquiry cart is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-md">
          Looks like you haven&apos;t added any corporate gifts yet. Explore our catalog to shortlist items for bulk pricing.
        </p>
        <Link 
          to="/shop" 
          className="bg-[#0072B6] hover:bg-[#0072B6] text-white px-8 py-3 rounded-full transition-all shadow-md hover:shadow-lg uppercase tracking-wider text-xs font-bold"
        >
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F9FD] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-extrabold text-[#0072B6] mb-8">Inquiry Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-sm border border-sky-100 overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-4 p-4 border-b border-sky-100 bg-[#E1EFFA]/60 text-xs font-bold uppercase tracking-wider text-[#0072B6]">
                <div className="col-span-8">Product</div>
                <div className="col-span-4 text-center">Quantity</div>
              </div>

              <ul className="divide-y divide-gray-200">
                {cart.map((item) => (
                  <li key={item.id} className="p-4 sm:p-6 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                    <div className="col-span-8 flex items-center w-full">
                      <Link to={`/product/${item.slug}`} className="flex-shrink-0 w-20 h-20 border border-gray-200 rounded-md overflow-hidden bg-gray-50">
                        <img 
                          src={item.images[0]} 
                          alt={item.name} 
                          className="w-full h-full object-cover object-center"
                        />
                      </Link>
                      <div className="ml-4 flex-1">
                        <Link to={`/product/${item.slug}`} className="text-base font-medium text-gray-900 hover:text-primary line-clamp-2">
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                        <div className="mt-1 text-sm font-semibold text-gray-900">
                          {item.salePrice ? `₹${parseFloat(item.salePrice).toLocaleString('en-IN')}` : item.price ? `₹${parseFloat(item.price).toLocaleString('en-IN')}` : 'Price on Request'}
                        </div>
                        <div className="text-[10px] text-amber-800 font-medium flex items-center gap-1 mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                          <span>Indicative MRP • Best rate on quotation</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between sm:hidden">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-12 sm:col-span-4 flex justify-between w-full sm:w-auto mt-4 sm:mt-0 items-center">
                      <div className="flex items-center border border-gray-300 rounded-md">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        >-</button>
                        <span className="px-4 py-1 text-center font-medium border-x border-gray-300 min-w-[2.5rem]">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        >+</button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition hidden sm:block ml-4"
                        title="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Enquiry Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span className="font-medium text-gray-900">{cart.reduce((a,c) => a + c.quantity, 0)}</span>
                </div>
                {getCartTotal() > 0 && (
                  <div className="flex justify-between text-gray-900 font-bold border-t pt-4">
                    <span>Estimated Total</span>
                    <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>
              
              <Link 
                to="/checkout" 
                className="w-full flex items-center justify-center bg-[#0072B6] hover:bg-[#005691] text-white font-bold py-3.5 px-4 rounded-full transition-all shadow-md hover:shadow-lg uppercase tracking-wider text-xs"
              >
                Proceed to Quote Request <ArrowRight className="ml-2 w-4 h-4" />
              </Link>

              <div className="mt-4 text-center">
                <Link to="/shop" className="text-sm text-[#0072B6] font-semibold hover:underline">
                  or Continue Browsing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
