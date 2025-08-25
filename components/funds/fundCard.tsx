import React from 'react';
import { Fund } from '@/services/fundsService';
import { Button } from '@/components';

const FundCard = ({ fund }: { fund: Fund }) => {
  return (
    <div
      key={fund.id}
      className='bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-200 overflow-hidden'
    >
      {/* Fund header */}
      <div className='p-4 border-b border-gray-100'>
        <h2 className='text-lg font-semibold text-gray-800 mb-2 leading-tight'>{fund.name}</h2>
        <p className='text-sm text-gray-500 mb-3'>{fund.symbol}</p>
      </div>

      {/* Fund information */}
      <div className='p-4 space-y-4'>
        {/* Value and category */}
        <div className='grid grid-cols-2 gap-4'>
          <div>
            <p className='text-xs text-gray-500 mb-1'>Value</p>
            <p className='font-semibold text-gray-800'>
              {fund.value} {fund.currency}
            </p>
          </div>
          <div>
            <p className='text-xs text-gray-500 mb-1'>Category</p>
            <p className='font-semibold text-gray-800'>{fund.category}</p>
          </div>
        </div>

        {/* Profitability */}
        <div>
          <p className='text-xs text-gray-500 mb-2'>Profitability (%)</p>
          <div className='grid grid-cols-5 gap-2 text-xs'>
            <div className='text-center'>
              <p className='text-gray-500 mb-1'>YTD</p>
              <p
                className={`font-semibold ${
                  fund.profitability.YTD >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {(fund.profitability.YTD * 100).toFixed(1)}
              </p>
            </div>
            <div className='text-center'>
              <p className='text-gray-500 mb-1'>1 year</p>
              <p
                className={`font-semibold ${
                  fund.profitability.oneYear >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {(fund.profitability.oneYear * 100).toFixed(1)}
              </p>
            </div>
            <div className='text-center'>
              <p className='text-gray-500 mb-1'>3 years</p>
              <p
                className={`font-semibold ${
                  fund.profitability.threeYears >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {(fund.profitability.threeYears * 100).toFixed(1)}
              </p>
            </div>
            <div className='text-center'>
              <p className='text-gray-500 mb-1'>5 years</p>
              <p
                className={`font-semibold ${
                  fund.profitability.fiveYears >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {(fund.profitability.fiveYears * 100).toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contract button */}
      <div className='p-4 bg-gray-50 border-t border-gray-100'>
        <Button variant='primary' size='lg' className='w-full'>
          Contract
        </Button>
      </div>
    </div>
  );
};

export default FundCard;
