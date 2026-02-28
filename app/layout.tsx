import "./globals.css";
import { Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import CartSidebar from "@/components/CartSidebar";
import CartFloatingButton from "@/components/CartFloatingButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Food Explorer",
  description: "Discover & Analyze Nutritional Profiles",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          {children}
          <CartFloatingButton />
          <CartSidebar />
        </CartProvider>
      </body>
    </html>
  );
}
