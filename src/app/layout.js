import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer"; 
// 1. WeddingPopup ko import karein
import WeddingPopup from "@/components/WeddingPopup"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PS Decor | Luxury Wedding & Events",
  description: "Creating timeless weddings and unforgettable celebrations",
  icons: {
    icon: "/logo.webp", 
    apple: "/logo.webp", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        
        {/* 2. Popup ko Navbar ke upar rakh dein taaki ye sabse pehle load ho */}
        <WeddingPopup />

        <Navbar />
        
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}