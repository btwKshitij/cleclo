"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Plus } from "lucide-react"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { NewOrderModal } from "@/components/dashboard/new-order-modal"

export default function DashboardPage() {
  const [showNewOrder, setShowNewOrder] = useState(false)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl text-black font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-primary mt-1">
            Welcome back, here&apos;s what&apos;s happening today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 text-black hover:text-black ">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button className="gap-2 bg-[#3E8940] hover:bg-[#3E8940]/80">
            <Plus className="h-4 w-4" />
            Create Order
          </Button>
        </div>
      </div>
      
      <StatsCards />
      
      <RecentOrders onOrderClick={() => setShowNewOrder(true)} />

      <NewOrderModal open={showNewOrder} onOpenChange={setShowNewOrder} />
    </div>
  )
}
