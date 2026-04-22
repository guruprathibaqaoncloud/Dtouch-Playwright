export const formatPrice = (price: string) => {
  return Number(price.replace(/[^0-9.]/g, ''));
};
