import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { HomePage } from "./pages/home";
import { ServicesPage } from "./pages/services";
import { ProjectsPage } from "./pages/projects";
import { ContactPage } from "./pages/contact";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-primary selection:text-black">
      <Navbar />
      <HomePage />
      <ServicesPage />
      <ProjectsPage />
      <ContactPage />
      <Footer />
    </main>
  );
}
