import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ShoppingCart, Heart, ShieldCheck, Truck, RefreshCw } from "lucide-react";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await db.query.products.findFirst({
    where: eq(products.slug, slug),
    with: {
      category: true,
    },
  });

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:ring-2 hover:ring-black transition-all">
                    <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 font-medium uppercase tracking-widest">
                  {product.category?.name}
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  In Stock
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold text-black">${product.price}</span>
                  {product.compareAtPrice && (
                    <span className="text-xl text-gray-400 line-through">${product.compareAtPrice}</span>
                  )}
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>

              {/* Options Placeholder */}
              <div className="space-y-6 mb-10">
                <div>
                  <h4 className="font-bold text-sm uppercase mb-3">Color</h4>
                  <div className="flex gap-3">
                    {["#000000", "#4B5563", "#E5E7EB"].map((color) => (
                      <button key={color} className="w-8 h-8 rounded-full border border-gray-200" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase mb-3">Size</h4>
                  <div className="flex gap-3">
                    {["S", "M", "L", "XL"].map((size) => (
                      <button key={size} className="px-4 py-2 border border-gray-200 rounded-md hover:border-black transition-colors font-medium">
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mb-10">
                <button className="flex-1 bg-black text-white py-4 font-bold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-gray-400" />
                  <span className="text-xs font-medium text-gray-600">Free delivery on orders $100+</span>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw className="w-5 h-5 text-gray-400" />
                  <span className="text-xs font-medium text-gray-600">30-day money back guarantee</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-gray-400" />
                  <span className="text-xs font-medium text-gray-600">Secure checkout guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
