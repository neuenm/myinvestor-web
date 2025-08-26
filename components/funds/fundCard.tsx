import React from 'react';
import { Fund } from '@/services/fundsService';
import BuyFund from '@/app/funds/buyFund';
import { ProfitabilityItem } from '@/components';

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
          <div className='flex justify-between'>
            <ProfitabilityItem label='YTD' value={fund.profitability.YTD} />
            <ProfitabilityItem label='1 year' value={fund.profitability.oneYear} />
            <ProfitabilityItem label='3 years' value={fund.profitability.threeYears} />
            <ProfitabilityItem label='5 years' value={fund.profitability.fiveYears} />
          </div>
        </div>
      </div>

      {/* Contract button */}
      <div className='p-4 bg-gray-50 border-t border-gray-100'>
        <BuyFund fund={fund} />
      </div>
    </div>
  );
};

export default FundCard;
