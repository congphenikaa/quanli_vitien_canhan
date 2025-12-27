export const ASSET_TYPES = {
    SAVINGS: 'savings',
    BONDS: 'bonds',
    INDEX_FUNDS: 'index-funds',
    CRYPTO: 'crypto',
} as const;

export type AssetType = (typeof ASSET_TYPES)[keyof typeof ASSET_TYPES];

export interface RiskProfile {
    id: AssetType;
    label: string;
    riskLevel: string;
    volatility: string;
    projectedApy: number;
    color: string;
    description: string;
}

export const RISK_PROFILES: Record<AssetType, RiskProfile> = {
    [ASSET_TYPES.SAVINGS]: {
        id: ASSET_TYPES.SAVINGS,
        label: 'High Yield Savings',
        riskLevel: 'Low',
        volatility: 'Very Low',
        projectedApy: 0.045,
        color: 'green',
        description: 'FDIC insured deposits. Ideal for emergency funds and short-term goals.',
    },
    [ASSET_TYPES.BONDS]: {
        id: ASSET_TYPES.BONDS,
        label: 'Government Bonds',
        riskLevel: 'Medium-Low',
        volatility: 'Low',
        projectedApy: 0.055,
        color: 'blue',
        description: 'Fixed income securities backed by the government. Steady returns with lower risk.',
    },
    [ASSET_TYPES.INDEX_FUNDS]: {
        id: ASSET_TYPES.INDEX_FUNDS,
        label: 'Index Funds (S&P 500)',
        riskLevel: 'Medium-High',
        volatility: 'Medium',
        projectedApy: 0.10,
        color: 'yellow',
        description: 'Diversified exposure to the broad bond market. Best for long-term growth.',
    },
    [ASSET_TYPES.CRYPTO]: {
        id: ASSET_TYPES.CRYPTO,
        label: 'Cryptocurrency',
        riskLevel: 'High',
        volatility: 'Extreme',
        projectedApy: 0.18,
        color: 'red',
        description: 'Digital assets with high potential for returns and losses. Speculative investment.',
    },
};
