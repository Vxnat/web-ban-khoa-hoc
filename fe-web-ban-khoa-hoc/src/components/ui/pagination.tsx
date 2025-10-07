import { Button } from "./button";

export default function Pagination({
  currentPage,
  totalPages,
  onClick,
}: {
  currentPage: number;
  totalPages: number;
  onClick: (page: number) => void;
}) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 4) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 3) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  const pagesToRender = getPageNumbers();

  if (!totalPages || totalPages <= 1) return;

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 pt-4">
      <Button
        size="sm"
        variant="outline"
        onClick={() => onClick(currentPage - 1)}
        disabled={currentPage === 1}
      >
        &laquo; Trước
      </Button>

      {pagesToRender.map((page, i) => (
        <Button
          key={i + 1}
          variant={page === currentPage ? "default" : "outline"}
          className={
            page === currentPage
              ? "bg-linear-to-r from-[#50C9C3] to-[#96DEDA] hover:opacity-80 dark:!bg-gray-500"
              : "bg-white "
          }
          size="sm"
          onClick={() => onClick(page as number)}
        >
          {page}
        </Button>
      ))}

      <Button
        size="sm"
        variant="outline"
        onClick={() => onClick(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Sau &raquo;
      </Button>
    </div>
  );
}
