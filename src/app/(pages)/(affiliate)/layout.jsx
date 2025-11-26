import NavbarAffiliate from "@/app/components/affiliatecourse/NavbarAffiliate";
import Footer from "@/app/components/Landing/Footer";
import PrivateRoute from "@/app/components/PrivateRoute";
export default function RootLayout({ children }) {
  return (
    <PrivateRoute role="affiliate">
      <main className=" gap-8 flex flex-col h-full">
        <NavbarAffiliate />
        {children}
        <Footer isAffiliate={true} />
      </main>
    </PrivateRoute>
  );
}
