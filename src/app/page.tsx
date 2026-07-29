import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { SmoothScroll } from "@/components/SmoothScroll";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { ShoppingBag, ShieldCheck, Truck, Headphones } from "lucide-react";

export default async function HomePage() {
  const allProducts = await db.query.products.findMany({
    with: {
      category: true,
    },
    limit: 12,
  });

  const allCategories = await db.query.categories.findMany();
  
  const featuredProducts = allProducts.filter(p => p.isFeatured);
  const newArrivals = allProducts.filter(p => p.isNew);

  return (
    <SmoothScroll>
      <Navbar />
      <main className="min-h-screen">
        {/* Cinematic Hero */}
        <Hero />

        {/* Features Bar */}
        <section className="bg-white border-y border-gray-100 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
                { icon: ShieldCheck, title: "Secure Payments", desc: "100% secure checkout" },
                { icon: ShoppingBag, title: "Easy Returns", desc: "30-day return policy" },
                { icon: Headphones, title: "24/7 Support", desc: "Always here to help" },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="p-3 bg-gray-50 rounded-full">
                    <feature.icon className="w-6 h-6 text-gray-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{feature.title}</h4>
                    <p className="text-xs text-gray-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Shop by Categories</h2>
                <p className="mt-2 text-gray-500">Explore our curated collections across different categories.</p>
              </div>
              <button className="text-sm font-bold flex items-center gap-2 hover:underline">
                View All Categories
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {allCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">New Arrivals</h2>
                <p className="mt-2 text-gray-500">Discover our latest additions to the collection.</p>
              </div>
              <button className="text-sm font-bold flex items-center gap-2 hover:underline">
                View All New Arrivals
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Banner Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative h-[400px] overflow-hidden rounded-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Summer Sale" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 flex flex-col justify-center p-12">
                  <span className="text-white font-bold uppercase tracking-widest text-sm mb-4">Limited Time Offer</span>
                  <h3 className="text-4xl font-bold text-white mb-6">Up To 60% Off</h3>
                  <button className="w-fit px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Shop The Sale
                  </button>
                </div>
              </div>
              <div className="relative h-[400px] overflow-hidden rounded-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
                  alt="New Collection" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 flex flex-col justify-center p-12">
                  <span className="text-white font-bold uppercase tracking-widest text-sm mb-4">New Collection</span>
                  <h3 className="text-4xl font-bold text-white mb-6">Spring / Summer 2024</h3>
                  <button className="w-fit px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Shop Collection
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Best Sellers</h2>
                <p className="mt-2 text-gray-500">Our most popular products, loved by customers.</p>
              </div>
              <button className="text-sm font-bold flex items-center gap-2 hover:underline">
                View All Best Sellers
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.slice(0, 3).map((product) => (
                <div key={product.id} className="bg-gray-50 p-6 rounded-2xl flex gap-6 group">
                  <div className="w-1/3 aspect-square overflow-hidden rounded-lg bg-white">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div>
                      <h4 className="font-bold text-lg mb-1">{product.name}</h4>
                      <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-bold text-xl">${product.price}</span>
                      <button className="px-4 py-2 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors">
                        Quick Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Luxury Footer */}
        <footer className="bg-black text-white pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold tracking-tighter uppercase">Luxora</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Experience luxury redefined. We bring you the finest collection of fashion, electronics, and accessories from around the world.
                </p>
                <div className="flex gap-4">
                  {/* Social Icons Placeholders */}
                  <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">F</div>
                  <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">I</div>
                  <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">T</div>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Shop</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Men's Fashion</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Women's Fashion</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Customer Service</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Newsletter</h4>
                <p className="text-gray-400 text-sm mb-6">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="bg-gray-900 border-none rounded-lg px-4 py-3 text-sm flex-1 focus:ring-1 focus:ring-white"
                  />
                  <button className="bg-white text-black font-bold px-6 py-3 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-xs">© 2024 LUXORA Luxury Marketplace. All rights reserved.</p>
              <div className="flex gap-6">
                <img src="https://cdn-icons-png.flaticon.com/512/349/349221.png" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
                <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" alt="Mastercard" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
                <img src="https://cdn-icons-png.flaticon.com/512/349/349230.png" alt="Paypal" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
              </div>
            </div>
          </div>
        </footer>
      </main>
    </SmoothScroll>
  );
}
