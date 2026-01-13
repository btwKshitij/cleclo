"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
// Import Button explicitly if it's a default export, otherwise named
import { Button } from "@/components/ui/button" 
import {
  LayoutDashboard,
  ClipboardList,
  Truck,
  Wallet,
  Package,
  Headphones,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Menu
} from "lucide-react"

// ... (items arrays remain same, not repeating them to save tokens if possible, but replace_file_content needs full block usually if I target the whole file. 
// However, I can just replace the component function and imports if I target carefully.
// Let's replace the whole file content for safety/cleanliness as the structure changes significantly.)

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "All Orders",
    href: "/dashboard/orders",
    icon: ClipboardList,
  },
  {
    title: "Pickup Schedule",
    href: "/dashboard/schedule",
    icon: Truck,
  },
  {
    title: "Earnings",
    href: "/dashboard/earnings",
    icon: Wallet,
  },
  {
    title: "Inventory",
    href: "/dashboard/inventory",
    icon: Package,
  },
]

const bottomItems = [
  {
    title: "Support",
    href: "/dashboard/support",
    icon: Headphones,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div 
      className={cn(
        "flex h-full flex-col justify-between border-r bg-card py-4 transition-all duration-300 relative z-40",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "absolute -right-4 top-6 h-8 w-8 rounded-full border bg-background shadow-md hover:bg-muted text-muted-foreground transition-transform duration-300 z-50",
           isCollapsed ? "rotate-180" : ""
        )}
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
      </Button>

      <div className="space-y-4 px-3">
        <div className="py-2">
          <div className={cn("flex items-center mb-8 h-12", isCollapsed ? "justify-center" : "gap-2")}>
             {/* Logo Section */}
             {isCollapsed ? (
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold">C</span>
                </div>
             ) : (
                <div className="flex flex-col gap-1 items-center w-full">
                   <div className="h-12 flex items-center justify-start w-full">
                       <Image
                          src="/logo.png"
                          alt="Cleclo Logo"
                          width={140}
                          height={50}
                          className="h-10 w-auto object-contain"
                          priority
                        />
                   </div>
                   <span className="text-xs text-[#3E8940] font-bold tracking-wider uppercase w-full text-left ml-1">Vendor Portal</span>
                </div>
             )}
          </div>

          <div className="space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center rounded-lg py-2 transition-all hover:text-primary group relative",
                   isCollapsed ? "justify-center px-2" : "gap-3 px-3",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">{item.title}</span>}
                
                {/* Tooltip */}
                {isCollapsed && (
                  <div className="absolute left-full ml-4 rounded-md bg-primary px-2 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                    {item.title}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="px-3 py-2 space-y-1">
         {bottomItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center rounded-lg py-2 transition-all hover:text-primary group relative",
                  isCollapsed ? "justify-center px-2" : "gap-3 px-3",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">{item.title}</span>}
                
                {/* Tooltip */}
                {isCollapsed && (
                  <div className="absolute left-full ml-4 rounded-md bg-primary px-2 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                     {item.title}
                  </div>
                )}
              </Link>
            ))}
      </div>
    </div>
  )
}
