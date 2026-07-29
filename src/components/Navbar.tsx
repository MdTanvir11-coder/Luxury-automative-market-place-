"use client";

import Link from "next/link";
import { Search, Heart, User, ShoppingBag, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "New Arrivals", href: "/new-arrivals" },
  { name: "Best Sellers", href: "/best-sellers" },
  { name: "Categories", href: "/categories", hasDropdown: true },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const CartCounter = () => {
  const { count } = useCart();
  if (count === 0) return null;
  return (
    <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
      {count}
    </span>
  );
};

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-black uppercase">
              Luxora
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-black transition-colors flex items-center gap-1 group relative"
              >
                {link.name}
                {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-700 hover:text-black transition-colors">
              <Search className="w-6 h-6" />
            </button>
            <button className="text-gray-700 hover:text-black transition-colors relative">
              <Heart className="w-6 h-6" />
            </button>
            <button className="text-gray-700 hover:text-black transition-colors">
              <User className="w-6 h-6" />
            </button>
            <button className="text-gray-700 hover:text-black transition-colors relative">
              <ShoppingBag className="w-6 h-6" />
              <CartCounter />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
