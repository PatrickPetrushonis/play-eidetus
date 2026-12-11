import type { ReactNode } from 'react';

const CarouselCard = ({ children }: { children: ReactNode }) => (
  <div className="item">{children}</div>
);

export default CarouselCard;
