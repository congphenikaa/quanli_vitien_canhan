import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RiskProfile } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface RiskVisualizerProps {
    profile: RiskProfile
}

export function RiskVisualizer({ profile }: RiskVisualizerProps) {
    const getRiskColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'low': return 'bg-green-500/15 text-green-500 hover:bg-green-500/25 border-green-500/20';
            case 'medium-low': return 'bg-blue-500/15 text-blue-500 hover:bg-blue-500/25 border-blue-500/20';
            case 'medium-high': return 'bg-orange-500/15 text-orange-500 hover:bg-orange-500/25 border-orange-500/20';
            case 'high': return 'bg-red-500/15 text-red-500 hover:bg-red-500/25 border-red-500/20';
            default: return 'bg-slate-500/15 text-slate-500 border-slate-500/20';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Risk Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Risk Level</span>
                    <Badge variant="outline" className={cn("px-3 py-1", getRiskColor(profile.riskLevel))}>
                        {profile.riskLevel}
                    </Badge>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Volatility</span>
                    <span className="font-semibold">{profile.volatility}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Projected APY</span>
                    <span className="font-mono text-lg text-primary">{(profile.projectedApy * 100).toFixed(1)}%</span>
                </div>
                <p className="text-sm text-muted-foreground pt-4 border-t border-border leading-relaxed">
                    {profile.description}
                </p>
            </CardContent>
        </Card>
    )
}
