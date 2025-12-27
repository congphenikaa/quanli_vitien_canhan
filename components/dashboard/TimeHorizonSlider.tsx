'use client'

import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

interface TimeHorizonSliderProps {
    value: number
    onChange: (value: number) => void
}

export function TimeHorizonSlider({ value, onChange }: TimeHorizonSliderProps) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <Label className="text-base font-semibold">Time Horizon</Label>
                <span className="text-2xl font-bold text-primary">{value} <span className="text-sm font-normal text-muted-foreground">years</span></span>
            </div>
            <Slider
                value={[value]}
                onValueChange={(val) => onChange(val[0])}
                min={1}
                max={30}
                step={1}
                className="py-2 cursor-pointer"
                aria-label="Time Horizon Slider"
            />
            <p className="text-sm text-muted-foreground">
                Adjusting the time horizon helps visualize the effect of compound interest over time.
            </p>
        </div>
    )
}
