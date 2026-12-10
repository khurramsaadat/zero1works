import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Zero One Works Ltd. Free consultation for web development, mobile apps, and e-commerce projects. Manchester-based, serving clients worldwide.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ContactUs />
      <Footer />
    </div>
  );
}
