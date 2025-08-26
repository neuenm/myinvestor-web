'use client';

import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Button from './button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  entityName: string;
  className?: string;
}

const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  className = '',
  entityName,
}: PaginationProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const createUrl = (page: number, limit?: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    if (limit) {
      params.set('limit', limit.toString());
    }
    return `/${entityName}?${params.toString()}`;
  };

  // Handle items per page change
  const handleLimitChange = (newLimit: number) => {
    router.push(createUrl(1, newLimit), { scroll: false });
  };

  // Get visible page numbers (max 6 pages)
  const getVisiblePages = () => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [];
    const maxVisible = 6;

    if (currentPage <= 3) {
      // Near the beginning: show pages 1-6
      for (let i = 1; i <= maxVisible; i++) {
        pages.push(i);
      }
    } else if (currentPage >= totalPages - 2) {
      // Near the end: show last 6 pages
      for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // In the middle: show 3 pages before and 2 after current
      for (let i = currentPage - 2; i <= currentPage + 2; i++) {
        pages.push(i);
      }
      // Add first page if not included
      if (!pages.includes(1)) {
        pages.unshift(1);
      }
      // Add last page if not included
      if (!pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={`bg-white p-6 rounded-lg shadow-sm border border-gray-200 ${className}`}>
      {/* Pagination info */}
      <div className='mb-6 p-4 bg-gray-50 rounded-lg'>
        <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
          <div>
            <p className='text-sm text-gray-600'>
              Mostrando {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)} a{' '}
              {Math.min(currentPage * itemsPerPage, totalItems)} de {totalItems} fondos
            </p>
            <p className='text-sm text-gray-600'>
              Página {currentPage} de {totalPages}
            </p>
          </div>

          {/* Items per page selector */}
          <div className='flex items-center gap-2'>
            <span className='text-sm text-gray-600'>Mostrar:</span>
            <div className='flex gap-1'>
              {[6, 12, 18, 24].map((limit) => (
                <Button
                  key={limit}
                  onClick={() => handleLimitChange(limit)}
                  variant={limit === itemsPerPage ? 'primary' : 'outline'}
                  size='sm'
                  className='px-3 py-1'
                >
                  {limit}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className='flex items-center justify-center gap-2'>
        {/* Previous page */}
        {currentPage > 1 && (
          <Button
            onClick={() => router.push(createUrl(currentPage - 1), { scroll: false })}
            variant='outline'
            size='sm'
          >
            ← Anterior
          </Button>
        )}

        {/* Page numbers */}
        <div className='flex gap-1'>
          {getVisiblePages().map((pageNum, index) => {
            // Add ellipsis if there's a gap
            const prevPage = getVisiblePages()[index - 1];
            const showEllipsisBefore = prevPage && pageNum - prevPage > 1;

            return (
              <React.Fragment key={pageNum}>
                {showEllipsisBefore && <span className='px-2 py-2 text-gray-400'>...</span>}
                <Button
                  onClick={() => router.push(createUrl(pageNum), { scroll: false })}
                  variant={pageNum === currentPage ? 'primary' : 'outline'}
                  size='sm'
                >
                  {pageNum}
                </Button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Next page */}
        {currentPage < totalPages && (
          <Button
            onClick={() => router.push(createUrl(currentPage + 1), { scroll: false })}
            variant='outline'
            size='sm'
          >
            Siguiente →
          </Button>
        )}
      </div>
    </div>
  );
};

export default Pagination;
