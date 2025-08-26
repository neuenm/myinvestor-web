import React from 'react';
import { getFunds, Fund } from '@/services/fundsService';
import { FundCard, Pagination } from '@/components';

interface FundsProps {
  searchParams: Promise<{ page?: string; limit?: string }>;
}

export default async function Funds({ searchParams }: FundsProps) {
  const params = await searchParams;
  const limitPerPage = Number(params.limit) || 6;
  const page = Number(params.page) || 1;

  const { pagination, data: fundsData } = await getFunds(page, limitPerPage, {
    next: { revalidate: 120 },
  });

  return (
    <div className='p-6 bg-blue-50 min-h-screen'>
      <h1 className='text-2xl font-bold mb-6 text-gray-800'>Investment Funds</h1>

      {/* Funds grid */}
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8'>
        {fundsData.map((fund: Fund) => (
          <FundCard key={fund.id} fund={fund} />
        ))}
      </div>

      {/* Pagination component */}
      <Pagination
        currentPage={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalFunds}
        itemsPerPage={limitPerPage}
        entityName='funds'
      />
    </div>
  );
}
