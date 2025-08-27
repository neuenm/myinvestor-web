import React from 'react';

interface PortfolioItemProps {
  id: string;
  name: string;
  quantity: number;
  totalValue: number;
}

const PortfolioItem = ({ id, name, quantity, totalValue }: PortfolioItemProps) => {
  return (
    <div className='bg-white rounded-lg shadow-md p-6 mb-4 border border-gray-200'>
      <div className='grid grid-cols-3 gap-4'>
        <h3 className='text-lg font-semibold text-gray-900'>{name}</h3>
        <div>
          <p className='text-sm text-gray-600 mb-1'>Cantidad</p>
          <p className='text-xl font-medium text-gray-900'>{quantity.toFixed(2)}</p>
        </div>

        <div>
          <p className='text-sm text-gray-600 mb-1'>Valor Total</p>
          <p className='text-xl font-medium text-green-600'>${totalValue.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioItem;
