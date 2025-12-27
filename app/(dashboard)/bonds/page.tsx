import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { ASSET_TYPES } from "@/lib/constants"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Bonds Dashboard | RiskDash',
    description: 'Government backed securities analysis.',
}

export default function BondsPage() {
    return <AssetDashboard assetType={ASSET_TYPES.BONDS} />
}
