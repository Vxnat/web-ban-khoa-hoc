import { ChevronRight } from "lucide-react";
import styles from "@/styles/dropdown-menu/DropdownMenu.module.css";
import { Category } from "@/type/category";
import Link from "next/link";

export default function DropdownMenu({ data }: { data: Category[] }) {
  return (
    <ul className={styles.listItem}>
      {data.map((item, i: number) => (
        <li key={i} className={styles.listItem}>
          <Link href={`/search?category=${item.id}`}>
            <div className="flex justify-between items-center px-3 py-2 hover:bg-gray-100 cursor-pointer">
              {item.name}
              {item.children.length > 0 && <ChevronRight size={16} />}
            </div>
          </Link>
          {item.children && (
            <ul className={styles.listSubItem}>
              <DropdownMenu data={item.children} />
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
