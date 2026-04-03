import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, Star, Check, Truck, Shield, Undo } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Product } from '../types/database';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  async function fetchProduct() {
    try {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-spin h-12 w-12 border-4 border-green-600 border-t-transparent rounded-full"></div></div>;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Product not found</p>
          <Link to="/shop" className="text-green-600 hover:text-green-700 font-semibold">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/shop" className="text-green-600 hover:text-green-700 font-semibold mb-8 inline-block">
          ← Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-6">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex gap-2 mb-6">
                {[1, 2, 3].map((i) => (
                  <button
                    key={i}
                    className="w-20 h-20 rounded-lg border-2 border-gray-200 overflow-hidden hover:border-green-600"
                  >
                    <img src={product.image_url} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                  <Heart className="h-5 w-5" />
                  <span className="hidden sm:inline">Wishlist</span>
                </button>
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                  <Share2 className="h-5 w-5" />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-gray-600">(124 reviews)</span>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-green-600">${product.price}</span>
                <span className="text-gray-600 ml-4 line-through">${(product.price * 1.2).toFixed(2)}</span>
              </div>

              {product.stock > 0 ? (
                <div className="mb-8 flex items-center space-x-2 bg-green-50 border border-green-200 rounded-lg p-4">
                  <Check className="h-5 w-5 text-green-600" />
                  <span className="text-green-700 font-semibold">In Stock ({product.stock} available)</span>
                </div>
              ) : (
                <div className="mb-8 flex items-center space-x-2 bg-red-50 border border-red-200 rounded-lg p-4">
                  <span className="text-red-700 font-semibold">Out of Stock</span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Quantity</label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="h-10 w-16 border border-gray-300 rounded-lg text-center font-semibold"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                disabled={product.stock === 0}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center space-x-2 text-lg mb-6 transition-colors shadow-lg"
              >
                <ShoppingCart className="h-6 w-6" />
                <span>Add to Cart</span>
              </button>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <Truck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-900">Free Shipping</p>
                  <p className="text-xs text-gray-600">Over $50</p>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-900">2 Year Warranty</p>
                  <p className="text-xs text-gray-600">Full protection</p>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <Undo className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-900">Easy Returns</p>
                  <p className="text-xs text-gray-600">30 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="border-b border-gray-200 mb-8">
            <div className="flex space-x-8">
              {['description', 'specs', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`py-4 px-2 font-semibold border-b-2 transition-colors capitalize ${
                    activeTab === tab
                      ? 'text-green-600 border-green-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'description' && (
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>
              <p className="text-gray-600 leading-relaxed">
                This premium spare part is manufactured to the highest standards, ensuring compatibility and durability with your vehicle. Perfect for maintenance and repair needs.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-900">Model</span>
                <span className="text-gray-600">{product.name}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-900">Warranty</span>
                <span className="text-gray-600">2 Years</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="font-semibold text-gray-900">Stock Status</span>
                <span className="text-gray-600">{product.stock} units available</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">Be the first to review this product</p>
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                Write a Review
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
