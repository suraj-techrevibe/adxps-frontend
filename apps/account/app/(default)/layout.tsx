import { SidebarProvider } from "@/components/shared/sidebar-context";
import { SiteFooter } from "@/components/profile/footer";
import { Header } from "@/components/shared/header";
import { MainBreadcrumb } from "@/components/shared/main-breadcrumb";
import { SideNav, MobileSidebar } from "@/components/shared/side-nav";

export default function DefaultLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <Header />
      <main className="max-w-[80rem] mx-auto px-6 py-12 space-y-6">
        <MainBreadcrumb />
        <div className="flex flex-row gap-6">
          <div className="hidden md:block shrink-0">
            <SideNav />
          </div>
          {children}
          <MobileSidebar />
        </div>
      </main>
      <SiteFooter />
    </SidebarProvider>
  );
}
