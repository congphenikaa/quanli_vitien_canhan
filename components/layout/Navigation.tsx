'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Wallet, TrendingUp, Bitcoin, PiggyBank } from 'lucide-react'

const navItems = [
    { name: 'Savings', href: '/savings', icon: PiggyBank },
    { name: 'Bonds', href: '/bonds', icon: Wallet },
    { name: 'Index Funds', href: '/index-funds', icon: TrendingUp },
    { name: 'Crypto', href: '/crypto', icon: Bitcoin },
]

export function Navigation() {
    const pathname = usePathname()

    return (
        <nav className="space-y-1">
            {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                            isActive
                                ? "bg-primary/10 text-primary scale-105"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <item.icon className={cn("h-4 w-4 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} />
                        {item.name}
                    </Link>
                )
            })}
        </nav>
    )
}
