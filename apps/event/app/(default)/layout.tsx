import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { EventAdvertisementDialog } from "@/components/shared/event-advertisement-dialog";

export default function DefaultLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <EventAdvertisementDialog />
    </>
  );
}
