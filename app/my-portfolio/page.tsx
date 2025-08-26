import React from 'react';
import { getUserPortfolio } from '@/services/myPortfolioService';
import { Container, PortfolioItem, EmptyList } from '@/components';

const MyPortfolio = async () => {
  const portfolio = await getUserPortfolio();

  return (
    <Container title='Mi cartera'>
      {portfolio.data && portfolio.data.length > 0 ? (
        portfolio.data.map((item: any) => (
          <PortfolioItem
            key={item.id}
            id={item.id}
            name={item.name}
            quantity={item.quantity}
            totalValue={item.totalValue}
          />
        ))
      ) : (
        <EmptyList
          title='No tienes fondos en tu cartera'
          description='Aún no has invertido en ningún fondo. Comienza explorando las opciones disponibles.'
        />
      )}
    </Container>
  );
};

export default MyPortfolio;
