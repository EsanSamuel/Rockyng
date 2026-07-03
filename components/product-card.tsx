import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Button } from "./ui/button";
import FallbackImage from "@/components/ui/fallback-image";

type ProductCardProps = {
  name: string;
  price: string;
  oldPrice: string;
  rating: number;
  image: string;
  badge: string;
};

export function ProductCard({ name, price, oldPrice, rating, image, badge }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 shadow-[0_24px_80px_-60px_rgba(15,23,42,0.6)]"
    >
      <div className="relative h-72 overflow-hidden bg-slate-900">
        <FallbackImage src={image} alt={name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 25vw" />
        <span className="absolute left-4 top-4 rounded-full bg-orange-500/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-md">
          {badge}
        </span>
        <button className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/80 text-white shadow-lg transition hover:bg-orange-500/95">
          <Heart size={18} />
        </button>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <div className="mt-2 flex items-center gap-1 text-sm text-orange-300">
              <span>{rating.toFixed(1)}</span>
              <span>•</span>
              <span>4.9k reviews</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-semibold text-white">{price}</p>
            <p className="text-sm text-slate-400 line-through">{oldPrice}</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="secondary" className="w-full text-slate-900">Add to cart</Button>
          <Button variant="ghost" className="w-full text-white border border-white/10 hover:bg-white/10">
            <Eye size={16} /> Quick view
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
