import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
  <div
    className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%229C92AC%22/%3E%3C/g%3E%3C/svg%3E')]"
  />
</div>

        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-ping"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-sm font-semibold mb-6 animate-pulse">
              🚀 PREMIUM TECHNOLOGY
            </div>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-8 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
            RETROVEZ
            <br />
            <span className="text-4xl md:text-6xl">ENTERPRISE</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Where <span className="text-cyan-400 font-bold">innovation meets accessibility</span>. 
            Premium smartphones, cutting-edge laptops, and essential gadgets that 
            <span className="text-purple-400 font-bold"> empower your digital lifestyle</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link 
              to="/products"
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-bold text-lg hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
            >
              <span className="relative z-10">EXPLORE PRODUCTS</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            
            <Link 
              to="/products?category=smartphones"
              className="group px-8 py-4 border-2 border-purple-500 rounded-full font-bold text-lg hover:bg-purple-500 transition-all duration-300 transform hover:scale-105"
            >
              <span className="group-hover:text-white">SMARTPHONES</span>
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">15+</div>
              <div className="text-gray-400">Premium Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">₦300K+</div>
              <div className="text-gray-400">Free Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">1 Year</div>
              <div className="text-gray-400">Warranty</div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="relative py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2240%22%20height=%2240%22%20viewBox=%220%200%2040%2040%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.03%22%3E%3Cpath%20d=%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-bold mb-6">
              ✨ ABOUT US
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Who We Are
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-gray-700 hover:border-purple-500 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Tech Innovation Leaders</h3>
                <p className="text-gray-300 leading-relaxed">
                  RETROVEZ ENTERPRISE is a cutting-edge tech brand dedicated to delivering the latest smartphones, 
                  powerful laptops, and essential gadgets. We're committed to genuine products, competitive pricing, 
                  and lightning-fast delivery.
                </p>
              </div>
              
              <div className="p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-gray-700 hover:border-cyan-500 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  We bridge the gap between innovation and accessibility, ensuring everyone has access to 
                  top-quality technology that empowers their digital lifestyle and drives success.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-black text-cyan-400 mb-2">100%</div>
                    <div className="text-gray-400 text-sm">Genuine Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-purple-400 mb-2">24/7</div>
                    <div className="text-gray-400 text-sm">Customer Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-blue-400 mb-2">Fast</div>
                    <div className="text-gray-400 text-sm">Delivery</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-pink-400 mb-2">5★</div>
                    <div className="text-gray-400 text-sm">Customer Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="relative py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%239C92AC%22%20fill-opacity=%220.05%22%3E%3Cpath%20d=%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-sm font-bold mb-6">
              🛍️ CATEGORIES
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
              Shop by Category
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover our curated collection of premium technology products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Smartphones */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 group-hover:border-cyan-500 transition-all duration-300 transform group-hover:scale-105">
                <div className="h-64 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2240%22%20height=%2240%22%20viewBox=%220%200%2040%2040%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Cpath%20d=%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">📱</div>
                    <div className="text-white font-bold text-lg">SMARTPHONES</div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Premium Smartphones</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Latest smartphones from top brands including iPhone, Samsung, and cutting-edge Android devices
                  </p>
                  <Link 
                    to="/products?category=smartphones"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-bold text-white hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-105"
                  >
                    Explore Smartphones →
                  </Link>
                </div>
              </div>
            </div>

            {/* Laptops */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 group-hover:border-purple-500 transition-all duration-300 transform group-hover:scale-105">
                <div className="h-64 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2240%22%20height=%2240%22%20viewBox=%220%200%2040%2040%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Cpath%20d=%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">💻</div>
                    <div className="text-white font-bold text-lg">LAPTOPS</div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Powerful Laptops</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    High-performance laptops for work, gaming, and creative projects from top manufacturers
                  </p>
                  <Link 
                    to="/products?category=laptops"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-bold text-white hover:from-purple-400 hover:to-pink-400 transition-all duration-300 transform hover:scale-105"
                  >
                    Explore Laptops →
                  </Link>
                </div>
              </div>
            </div>

            {/* Gadgets */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 group-hover:border-yellow-500 transition-all duration-300 transform group-hover:scale-105">
                <div className="h-64 bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2240%22%20height=%2240%22%20viewBox=%220%200%2040%2040%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Cpath%20d=%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">🎧</div>
                    <div className="text-white font-bold text-lg">GADGETS</div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Smart Gadgets</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Essential accessories and smart gadgets to enhance your tech experience
                  </p>
                  <Link 
                    to="/products?category=gadgets"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full font-bold text-white hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 transform hover:scale-105"
                  >
                    Explore Gadgets →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2280%22%20height=%2280%22%20viewBox=%220%200%2080%2080%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%239C92AC%22%20fill-opacity=%220.03%22%3E%3Cpath%20d=%22M40%2040c0-11-9-20-20-20s-20%209-20%2020%209%2020%2020%2020%2020-9%2020-20zm20%200c0-11-9-20-20-20s-20%209-20%2020%209%2020%2020%2020%2020-9%2020-20z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-sm font-bold mb-6">
              ⭐ WHY CHOOSE US
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-yellow-200 to-orange-300 bg-clip-text text-transparent">
              Why Choose RETROVEZ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
                <div className="relative w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🚚</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Free Delivery</h3>
              <p className="text-gray-400 leading-relaxed">
                Free delivery in Lagos for orders above ₦300,000. Fast and reliable shipping across Nigeria.
              </p>
            </div>

            <div className="group text-center">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/30 to-emerald-500/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
                <div className="relative w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🛡️</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">1-Year Warranty</h3>
              <p className="text-gray-400 leading-relaxed">
                Comprehensive 1-year warranty on selected products. Your investment is protected.
              </p>
            </div>

            <div className="group text-center">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
                <div className="relative w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🔄</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">5-Day Returns</h3>
              <p className="text-gray-400 leading-relaxed">
                Hassle-free 5-day return policy for eligible items. Shop with confidence.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700">
                <h3 className="text-3xl font-bold text-white mb-4">Ready to Upgrade Your Tech?</h3>
                <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                  Join thousands of satisfied customers who trust RETROVEZ ENTERPRISE for their technology needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    to="/products"
                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-bold text-white hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-105"
                  >
                    Shop Now
                  </Link>
                  <Link 
                    to="/products?category=smartphones"
                    className="px-8 py-4 border-2 border-purple-500 rounded-full font-bold text-white hover:bg-purple-500 transition-all duration-300 transform hover:scale-105"
                  >
                    View Latest
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
