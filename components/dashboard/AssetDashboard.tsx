'use client'

import { useState } from "react"
import { AssetType, RISK_PROFILES } from "@/lib/constants"
import { RiskVisualizer } from "./RiskVisualizer"
import { TimeHorizonSlider } from "./TimeHorizonSlider"
import { ProjectedReturns } from "./ProjectedReturns"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AssetDashboardProps {
    assetType: AssetType
}

export function AssetDashboard({ assetType }: AssetDashboardProps) {
    const profile = RISK_PROFILES[assetType]
    const [years, setYears] = useState(10)
    const [principal, setPrincipal] = useState(10000)
    const [contribution, setContribution] = useState(500)

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <div className={`h-3 w-3 rounded-full bg-${profile.color}-500 shadow-[0_0_10px] shadow-${profile.color}-500/50`} />
                    <h1 className="text-3xl font-bold tracking-tight">{profile.label} Dashboard</h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">{profile.description}</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-6">
                    <RiskVisualizer profile={profile} />

                    <Card>
                        <CardHeader>
                            <CardTitle>Investment Parameters</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="principal">Initial Investment ($)</Label>
                                <Input
                                    id="principal"
                                    type="number"
                                    value={principal}
                                    onChange={(e) => setPrincipal(Number(e.target.value))}
                                    min={0}
                                    className="font-mono"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contribution">Monthly Contribution ($)</Label>
                                <Input
                                    id="contribution"
                                    type="number"
                                    value={contribution}
                                    onChange={(e) => setContribution(Number(e.target.value))}
                                    min={0}
                                    className="font-mono"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-8">
                    <Card className="h-full border-primary/10 shadow-lg">
                        <CardHeader>
                            <CardTitle>Projection Calculator</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="p-6 bg-secondary/20 rounded-xl border border-border/50">
                                <TimeHorizonSlider value={years} onChange={setYears} />
                            </div>
                            <ProjectedReturns
                                principal={principal}
                                monthlyContribution={contribution}
                                apy={profile.projectedApy}
                                years={years}
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
