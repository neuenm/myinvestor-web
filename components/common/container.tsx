import React from 'react';

const Container = ({ children, title }: { children: React.ReactNode; title: string }) => {
  return (
    <div className='p-6 bg-blue-50 min-h-screen'>
      <h1 className='text-2xl font-bold mb-6 text-gray-800'>{title}</h1>
      {children}
    </div>
  );
};

export default Container;
