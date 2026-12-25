import type { Metadata } from "next";
import ContactPage from "../../components/pages/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about web development, business analyst, and QA roles.",
};

export default function Page() {
  return <ContactPage />;
}
