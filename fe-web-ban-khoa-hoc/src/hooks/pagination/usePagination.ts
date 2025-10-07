import { useState } from "react";

export default function usePagination(initialPage = 1) {
  const [page, setPage] = useState(initialPage);

  const handlePageChange = (newPage: number) => {
    if (newPage > 0) setPage(newPage);
  };

  return {
    page,
    handlePageChange,
  };
}
