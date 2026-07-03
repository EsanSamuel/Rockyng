import { motion } from "framer-motion";
import { Star } from "lucide-react";
import FallbackImage from "@/components/ui/fallback-image";

type TestimonialCardProps = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
};

export function TestimonialCard({ name, role, quote, avatar, rating }: TestimonialCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      className="flex min-h-[20rem] flex-col justify-between rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_-70px_rgba(15,23,42,0.6)]"
    >
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 rounded-full overflow-hidden">
            <FallbackImage src={avatar} alt={name} fill className="object-cover" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">{name}</h3>
            <p className="text-sm text-slate-400">{role}</p>
          </div>
        </div>
        <p className="text-base leading-8 text-slate-200">“{quote}”</p>
      </div>
      <div className="mt-6 flex items-center gap-1 text-orange-300">
        {Array.from({ length: rating }, (_, index) => (
          <Star key={index} size={18} />
        ))}
        <span className="ml-2 text-sm text-slate-400">{rating}.0 Rating</span>
      </div>
    </motion.article>
  );
}
