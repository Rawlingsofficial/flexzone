export function estimatedResale(retailValue: number, resaleRatePct: number): number {
  return (retailValue * resaleRatePct) / 100;
}

export function calculateProfit(resale: number, price: number, freight = 0): number {
  return resale - price - freight;
}

export function calculateSavings(retailValue: number, price: number) {
  const savings = retailValue - price;
  const pct = retailValue > 0 ? (savings / retailValue) * 100 : 0;
  return { savings, pct };
}

export function calculateRoi(profit: number, totalCost: number): number {
  return totalCost > 0 ? (profit / totalCost) * 100 : 0;
}

export function calculateMargin(profit: number, revenue: number): number {
  return revenue > 0 ? (profit / revenue) * 100 : 0;
}

// Markup (profit ÷ cost) and margin (profit ÷ revenue) are the two numbers
// buyers most often mix up — same deal, two different denominators.
export function calculateMarkup(profit: number, cost: number): number {
  return cost > 0 ? (profit / cost) * 100 : 0;
}

// The resale rate (% of retail value) at which profit hits exactly $0 —
// anything below this rate loses money on the deal.
export function breakevenResaleRate(price: number, freight: number, retailValue: number): number {
  return retailValue > 0 ? ((price + freight) / retailValue) * 100 : 0;
}

// Projects a holding-period ROI to a 365-day basis so a fast 30-day flip and
// a slow 180-day flip can be compared on equal footing.
export function annualizedRoi(roiPct: number, sellThroughDays: number): number {
  return sellThroughDays > 0 ? roiPct * (365 / sellThroughDays) : 0;
}

export function perItemValue(totalValue: number, itemCount: number): number {
  return itemCount > 0 ? totalValue / itemCount : 0;
}
