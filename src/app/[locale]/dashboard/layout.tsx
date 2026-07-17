import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { MockDataBanner } from "@/components/shared/mock-data-banner";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <DashboardTopbar />
        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
          <MockDataBanner />
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
