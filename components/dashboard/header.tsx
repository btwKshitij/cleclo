import { Bell } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <header className="flex h-16 w-full items-center border-b bg-background px-6">
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger could go here */}
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-black font-bold hover:text-black">
          <Bell className="h-10 w-10" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
        </Button>
        <div className="flex items-center gap-3 border-l pl-4">
            <div className="text-right hidden sm:block">
                <p className="text-sm text-black font-bold leading-none">Clean Press Laundry</p>
                <p className="text-xs text-primary font-semibold mt-1">Vendor ID: #8291</p>
            </div>
            <Avatar>
                <AvatarImage src="/avatars/01.png" alt="@cleanpress" />
                <AvatarFallback>CP</AvatarFallback>
            </Avatar>
        </div>
      </div>
    </header>
  )
}
