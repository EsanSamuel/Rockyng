import { motion } from "framer-motion";
import FallbackImage from "@/components/ui/fallback-image";

type CategoryCardProps = {
  title: string;
  description: string;
  image: string;
};

export function CategoryCard({ title, description, image }: CategoryCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 shadow-[0_24px_80px_-60px_rgba(15,23,42,0.6)]"
    >
      <div className="relative h-56 overflow-hidden">
        <FallbackImage
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-3 p-6">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="text-sm leading-7 text-slate-300">{description}</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-orange-300">Explore</span>
      </div>
    </motion.article>
  );
}
