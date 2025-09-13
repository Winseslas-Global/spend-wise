import { useState, useMemo } from 'react';

interface UseClientSidePaginationProps<T> {
  data: T[];
  initialItemsPerPage?: number;
}

export const useClientSidePagination = <T>({ data, initialItemsPerPage = 10 }: UseClientSidePaginationProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  const totalCount = data.length;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]);

  return {
    paginatedData,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalCount,
    totalPages,
  };
};