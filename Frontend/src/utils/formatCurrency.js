/**
 * Currency Formatter Utility for Pakistani Rupees (PKR)
 * Uses Intl.NumberFormat with 'en-PK' locale and PKR currency with graceful fallback.
 */
export const formatPKR = (amount) => {
  const numericAmount = typeof amount === 'number' ? amount : parseFloat(amount) || 0;
  try {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(numericAmount);
  } catch {
    return `Rs. ${numericAmount.toLocaleString('en-PK', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  }
};

/**
 * Clean numeric formatter without currency symbols for input fields or raw totals
 */
export const formatNumber = (num) => {
  const n = typeof num === 'number' ? num : parseFloat(num) || 0;
  return n.toLocaleString('en-PK', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
};

export default formatPKR;
