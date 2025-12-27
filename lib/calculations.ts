/**
 * Calculate future value with compound interest and monthly contributions
 */
export function calculateProjectedValue(
    principal: number,
    monthlyContribution: number,
    apy: number,
    years: number
): number {
    if (years <= 0) return principal;

    const r = apy / 12;
    const n = years * 12;

    // Future value of principal: P * (1 + r)^n
    const fvPrincipal = principal * Math.pow(1 + r, n);

    // Future value of contributions: PMT * ((1 + r)^n - 1) / r
    // If r is 0 (0% APY), simple addition: PMT * n
    let fvContributions = 0;
    if (r === 0) {
        fvContributions = monthlyContribution * n;
    } else {
        fvContributions = monthlyContribution * ((Math.pow(1 + r, n) - 1) / r);
    }

    return Math.round((fvPrincipal + fvContributions) * 100) / 100;
}

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatPercentage(value: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(value);
}
