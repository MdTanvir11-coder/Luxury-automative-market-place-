"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: {
    id: number;
    name: string;
    slug: string;
    image: string | null;
  };
}

export const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link href={`/category/${category.slug}`} className="group block relative overflow-hidden rounded-xl aspect-square bg-gray-100">
      <img
        src={category.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"}
        alt={category.name}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
      <div className="absolute bottom-6 left-6 right-6">
        <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
        <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors text-sm font-medium">
          Shop Now
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};
