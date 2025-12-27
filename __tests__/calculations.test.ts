import { calculateProjectedValue } from '@/lib/calculations'

describe('calculateProjectedValue', () => {
    it('calculates compound interest correctly without contributions', () => {
        // Principal 1000, 0 contribution, 10% APY, 1 year
        // 1000 * (1 + 0.10/12)^12 = 1000 * (1.008333)^12 = 1104.71
        const result = calculateProjectedValue(1000, 0, 0.10, 1)
        expect(result).toBe(1104.71)
    })

    it('calculates compound interest with contributions', () => {
        // Principal 0, 100 contribution, 0% APY, 1 year -> 1200
        expect(calculateProjectedValue(0, 100, 0, 1)).toBe(1200)
    })

    it('handles zero years', () => {
        expect(calculateProjectedValue(1000, 100, 0.05, 0)).toBe(1000)
    })

    it('calculates complex scenario', () => {
        // Principal 10000, 500/mo, 5% APY, 10 years
        const result = calculateProjectedValue(10000, 500, 0.05, 10)
        // Expected value around:
        // FV Principal: 10000 * (1.00416)^120 = 16470.09
        // FV Contrib: 500 * ((1.00416)^120 - 1) / 0.00416 = 500 * 155.28 = 77641.1
        // Total approx 94111.
        expect(result).toBeGreaterThan(94000)
        expect(result).toBeLessThan(95000)
    })
})
