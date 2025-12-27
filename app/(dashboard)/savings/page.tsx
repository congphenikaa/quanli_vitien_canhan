import { AssetDashboard } from "@/components/dashboard/AssetDashboard"
import { ASSET_TYPES } from "@/lib/constants"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Savings Dashboard | RiskDash',
    description: 'Low risk, stable returns with high yield savings.',
}

export default function SavingsPage() {
    return <AssetDashboard assetType={ASSET_TYPES.SAVINGS} />
}
