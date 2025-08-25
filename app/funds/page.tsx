import React from 'react';
import { getFunds, Fund } from '@/services/fundsService';
import { FundCard, Pagination } from '@/components';

interface FundsProps {
  searchParams: Promise<{ page?: string; limit?: string }>;
}

export default async function Funds({ searchParams }: FundsProps) {
  try {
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
  } catch (error) {
    console.error('Error connecting to Express:', error);
    return (
      <div className='p-6 bg-blue-50 min-h-screen'>
        <h1 className='text-2xl font-bold mb-6 text-gray-800'>Investment Funds</h1>
        <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-200'>
          <div className='text-red-500 mb-4'>
            Error connecting to Express server. Make sure it&apos;s running on port 3000.
          </div>
          <div className='text-sm text-gray-600'>
            Verify that your Express server is running and that the /funds endpoint exists.
          </div>
        </div>
      </div>
    );
  }
}
