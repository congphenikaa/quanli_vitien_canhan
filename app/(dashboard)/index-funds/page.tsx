import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { ASSET_TYPES } from "@/lib/constants"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Index Funds Dashboard | RiskDash',
    description: 'Market tracking funds performance.',
}

export default function IndexFundsPage() {
    return <AssetDashboard assetType={ASSET_TYPES.INDEX_FUNDS} />
}
