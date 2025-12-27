'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { calculateProjectedValue, formatCurrency } from "@/lib/calculations"
import { TrendingUp } from "lucide-react"

interface ProjectedReturnsProps {
    principal: number // Initial investment
    monthlyContribution: number
    apy: number
    years: number
}

export function ProjectedReturns({ principal, monthlyContribution, apy, years }: ProjectedReturnsProps) {
    const totalValue = calculateProjectedValue(principal, monthlyContribution, apy, years)
    const totalPrincipal = principal + (monthlyContribution * 12 * years)
    const interestEarned = totalValue - totalPrincipal

    return (
        <Card className="bg-gradient-to-br from-card to-card/50 border-primary/20 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Projected Returns
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 relative">
                <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Projected Value</p>
                    <div className="text-4xl font-bold tracking-tight text-primary">
                        {formatCurrency(totalValue)}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Total Contributed</p>
                        <p className="font-semibold">{formatCurrency(totalPrincipal)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Total Interest</p>
                        <p className="font-semibold text-green-500">+{formatCurrency(interestEarned)}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
