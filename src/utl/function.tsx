// src/utils/formatters.ts

export function formatNumber(value?: number | null, decimals = 1): string {
  if (value === null || value === undefined || isNaN(value)) {
    return "0";
  }

  const absValue = Math.abs(value);

  if (absValue >= 1_000_000_000_000) {
    return (value / 1_000_000_000_000).toFixed(decimals).replace(/\.0+$/, "") + "T";
  }
  if (absValue >= 1_000_000_000) {
    return (value / 1_000_000_000).toFixed(decimals).replace(/\.0+$/, "") + "B";
  }
  if (absValue >= 1_000_000) {
    return (value / 1_000_000).toFixed(decimals).replace(/\.0+$/, "") + "M";
  }
  if (absValue >= 1_000) {
    return (value / 1_000).toFixed(decimals).replace(/\.0+$/, "") + "K";
  }

  return value.toString();
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
