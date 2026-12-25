import type { Metadata } from "next";
import AboutPage from "../../components/pages/about";

export const metadata: Metadata = {
  title: "About",
  description: "About Narumon - a computer engineering student building reliable web applications.",
};

export default function Page() {
  return <AboutPage />;
}
