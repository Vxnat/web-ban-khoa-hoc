import { Category } from "@/type/category";
import { Badge } from "../../badge";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CategoryCard({ cat }: { cat: Category }) {
  return (
    <Link href={`/search?category=${cat.id}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 240, damping: 14 }}
      >
        <Badge
          variant="outline"
          className="cursor-pointer border border-gray-100 hover:bg-gray-100 p-3"
        >
          {cat.name}
        </Badge>
      </motion.div>
    </Link>
  );
}
