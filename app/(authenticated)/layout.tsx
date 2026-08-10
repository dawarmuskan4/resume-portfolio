import { DashboardSidebar } from "@/components/custom/dashboard-sidebar";
import { Toaster } from "@/components/ui/sonner";


export const revalidate = 0

export default async function DashboardLayout({ children }: any) {

  return (
    <DashboardSidebar>
      <div className="h-screen flex flex-1">
        {/* …your nav/sidebar… */}
        <main className="flex-1 bg-neutral-950 rounded-3xl m-2 p-0">{children}</main>
      </div>
      <Toaster />
    </DashboardSidebar>
  )
}
