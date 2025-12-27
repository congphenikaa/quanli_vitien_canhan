import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { ASSET_TYPES } from "@/lib/constants"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Crypto Dashboard | RiskDash',
    description: 'High volatility digital asset tracking.',
}

export default function CryptoPage() {
    return <AssetDashboard assetType={ASSET_TYPES.CRYPTO} />
}
