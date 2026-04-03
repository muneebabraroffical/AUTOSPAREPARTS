import { Award, Users, Zap, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About SpareZone</h1>
          <p className="text-xl md:text-2xl text-green-100">Your trusted partner for quality auto spare parts</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              SpareZone is a leading online marketplace for authentic auto spare parts. Since our inception, we've been committed to providing quality components for cars, bikes, and trucks at competitive prices.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              With over a decade of industry experience, we've built partnerships with trusted manufacturers and suppliers worldwide, ensuring every product meets our strict quality standards.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our mission is to make quality auto parts accessible to everyone, from DIY enthusiasts to professional mechanics.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white">
            <div className="aspect-video bg-green-700 rounded-xl flex items-center justify-center">
              <Globe className="h-32 w-32 opacity-50" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">100%</h3>
            <p className="text-gray-600 font-semibold">Authentic Products</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">50K+</h3>
            <p className="text-gray-600 font-semibold">Happy Customers</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">24/7</h3>
            <p className="text-gray-600 font-semibold">Customer Support</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Globe className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">30+</h3>
            <p className="text-gray-600 font-semibold">Countries Served</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-12 mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality First</h3>
              <p className="text-gray-600">We never compromise on quality. Every product is rigorously tested.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Focused</h3>
              <p className="text-gray-600">Your satisfaction is our priority. Expert support available 24/7.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">Constantly improving to bring you the best shopping experience.</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl text-white p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Parts?</h2>
          <p className="text-xl text-green-100 mb-8">Browse our extensive collection and get exactly what you need</p>
          <a href="/shop" className="inline-block bg-white text-green-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors">
            Start Shopping
          </a>
        </div>
      </div>
    </div>
  );
}
