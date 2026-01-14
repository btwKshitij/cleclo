"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Bell,
  Calendar,
  ChevronDown,
  ChevronRight,
  Filter,
  MapPin,
  Clock,
  DollarSign,
  Shirt,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

const ORDERS = [
  {
    id: "ORD-4920",
    status: "New Order",
    serviceType: "Economy", // Using for badge
    items: "Shirt x3, Jeans x2, Silk Scarf x1",
    service: "Wash & Iron",
    detergent: "Standard detergent",
    pickupTime: "Today, 2:00 PM",
    pickupNote: "Expected Delivery: Tomorrow, 10 AM",
    address: "123 Maple St, Downtown Apt .",
    distance: "1.2 km away",
    earning: "₹14.00",
    statusBadge: "Running", // The right side badge
  },
  {
    id: "ORD-4921",
    status: "New Order",
    serviceType: "Economy",
    items: "Bedsheet x1, Pillow Case x4",
    service: "Dry Clean",
    detergent: "Delicate items",
    pickupTime: "Today, 4:30 PM",
    pickupNote: "Expected Delivery: Wed, 12 PM",
    address: "456 Oak Ave, Uptown",
    distance: "3.5 km away",
    earning: "₹22.00",
    statusBadge: "Canceled",
    statusColor: "text-red-600 bg-red-100", // Custom color logic needed
  },
  {
    id: "ORD-4925",
    status: "New Order",
    serviceType: "Economy",
    items: "Curtains x4, Sofa Covers x2",
    service: "Wash & Fold",
    detergent: "Heavy duty",
    pickupTime: "Tomorrow, 9:00 AM",
    pickupNote: "Expected Delivery: Wed, 5 PM",
    address: "789 Pine Ln, Suburbs",
    distance: "5.0 km away",
    earning: "₹50.00",
    statusBadge: "Delivered",
    statusColor: "text-blue-600 bg-blue-100",
  },
]

const TABS = [
  { label: "New", count: 3, active: true },
  { label: "Accepted", count: 0, active: false },
  { label: "In Processing", count: 5, active: false },
  { label: "Ready", count: 0, active: false },
  { label: "Completed", count: 0, active: false },
]

export default function OrdersPage() {
  const [liveUpdates, setLiveUpdates] = useState(true)

  return (
    <div className="flex-1 space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Orders Dashboard</h1>
          <p className="text-slate-500">Manage your incoming laundry orders and track earnings in real-time.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border shadow-sm">
          <div className={`h-2.5 w-2.5 rounded-full ${liveUpdates ? "bg-[#3E8940] animate-pulse" : "bg-slate-300"}`} />
          <span className="text-sm font-medium text-slate-700">Live Updates On</span>
          {/* Toggle logic could be a Switch or just visual */}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 border-b pb-1 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.label}
            className={`flex items-center gap-2 pb-3 px-1 border-b-2 transition-all whitespace-nowrap ${
              tab.active
                ? "border-[#3E8940] text-[#3E8940] font-bold"
                : "border-transparent text-slate-500 font-medium hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span
                className={`px-2 py-0.5 text-xs rounded-full ${
                  tab.active ? "bg-[#3E8940] text-white" : "bg-slate-200 text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Select defaultValue="delivery">
          <SelectTrigger className="w-[180px] bg-white border-slate-200 h-10 rounded-xl font-medium text-slate-700">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="delivery">Delivery Type</SelectItem>
            <SelectItem value="pickup">Pickup Type</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="bg-white border-slate-200 h-10 rounded-xl font-medium text-slate-700 px-4">
          <Calendar className="w-4 h-4 mr-2" />
          Today
          <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
        </Button>

        <div className="h-8 w-px bg-slate-200 mx-1" />

        <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            <button className="px-4 py-1.5 bg-[#3E8940]/10 text-[#3E8940] text-sm font-bold rounded-lg shadow-sm">Economy</button>
            <button className="px-4 py-1.5 text-slate-600 text-sm font-medium hover:bg-slate-200 rounded-lg transition-colors">Fast</button>
            <button className="px-4 py-1.5 text-slate-600 text-sm font-medium hover:bg-slate-200 rounded-lg transition-colors">Express</button>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {ORDERS.map((order) => (
          <div
            key={order.id}
            className="group relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
          >
            {/* Green Left Border Line */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#3E8940] rounded-l-full" />

            <div className="flex flex-col md:flex-row gap-6 pl-4">
              {/* Left Section: Info */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">{order.id}</h3>
                  <Badge className="bg-orange-100 text-orange-700 border-none hover:bg-orange-200 uppercase text-[10px] font-bold tracking-wider rounded-md px-2 py-0.5">
                    {order.status}
                  </Badge>
                  <Badge variant="outline" className="text-[#3E8940] border-[#3E8940]/30 bg-[#3E8940]/5 text-[10px] font-bold gap-1 rounded-md px-2 py-0.5">
                    <Clock className="w-3 h-3" />
                    {order.serviceType}
                  </Badge>
                </div>
                
                <p className="text-base font-medium text-slate-800">{order.items}</p>
              </div>

              {/* Right Section: Details & Status */}
              <div className="flex-2 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                 {/* Detail Column 1 */}
                 <div className="space-y-4">
                     <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 mt-0.5">
                            <Shirt className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">{order.service}</p>
                            <p className="text-xs text-slate-500 font-medium">{order.detergent}</p>
                        </div>
                     </div>

                     <div className="flex items-start gap-3">
                        <div className="p-2 bg-[#3E8940]/10 text-[#3E8940] rounded-lg shrink-0 mt-0.5">
                            <Clock className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">Pickup: <span className="text-amber-700">{order.pickupTime.split(',')[0]}</span>{order.pickupTime.split(',')[1]}</p>
                            <p className="text-xs text-slate-500 font-medium">{order.pickupNote}</p>
                        </div>
                     </div>

                     <div className="flex items-start gap-3">
                        <div className="p-2 bg-slate-100 text-slate-600 rounded-lg shrink-0 mt-0.5">
                            <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900 block truncate max-w-[200px]">{order.address}</p>
                            <p className="text-xs text-slate-500 font-medium">{order.distance}</p>
                        </div>
                     </div>
                 </div>

                 {/* Detail Column 2 (Status & Money) */}
                 <div className="flex flex-col justify-between items-end text-right h-full py-1">
                     <div>
                         <Badge className={`px-3 py-2 mt-2 rounded-md text-xs font-bold uppercase tracking-wider ${
                            order.statusBadge === "Running" ? "bg-[#3E8940]/10 text-[#3E8940] hover:bg-[#3E8940]/20 border-[#3E8940]/30 border" :
                            order.statusBadge === "Canceled" ? "bg-red-50 text-red-700 hover:bg-red-100 border-red-200 border" :
                            "bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200 border"
                         }`}>
                             {order.statusBadge}
                         </Badge>
                     </div>

                     <div className="mt-auto mb-2">
                         <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-1">Your Earning</p>
                         <p className="text-2xl font-black text-[#3E8940]">{order.earning}</p>
                     </div>
                     
                     <Link href={`/dashboard/orders/${order.id}`} className="flex items-center text-[#3E8940] text-xs font-bold cursor-pointer hover:underline group-hover/btn:translate-x-1 transition-transform">
                        View Details <ChevronRight className="w-3.5 h-3.5 ml-1" />
                     </Link>
                 </div>
              </div>

            </div>
          </div>
        ))}
      </div>
      
      {/* Pagination / Scroll hint */}
      <div className="bg-slate-50 rounded-xl border-dashed border-2 border-slate-200 p-4 flex items-center justify-center gap-2 text-slate-500 text-sm font-medium">
         <Clock className="w-4 h-4" />
         Scroll down to view Accepted and Processing orders
      </div>

    </div>
  )
}
