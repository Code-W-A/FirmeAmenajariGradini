import "@/public/assets/scss/dashbord_navitaion.css";
import "@/public/assets/scss/components/_dashboard.scss";
import ClientOnly from "@/components/common/ClientOnly";

export const metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

// The old admin works only in the browser (Firebase login, editors).
export default function AdminLayout({ children }) {
  return <ClientOnly>{children}</ClientOnly>;
}
