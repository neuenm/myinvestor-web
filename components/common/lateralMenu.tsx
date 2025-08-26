'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LateralMenu = () => {
  const pathname = usePathname();

  const menuItems = [
    {
      label: 'Mi Portafolio',
      href: '/my-portfolio',
      icon: '📊',
    },
    {
      label: 'Fondos',
      href: '/funds',
      icon: '💰',
    },
  ];

  return (
    <div className='bg-white rounded-lg shadow-lg p-6 h-fit'>
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-primary-600'>MyInvestor</h1>
        <p className='text-gray-600 text-sm'>Administra tus inversiones</p>
      </div>

      <nav className='space-y-2'>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <span className='text-xl'>{item.icon}</span>
              <span className='font-medium'>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default LateralMenu;
