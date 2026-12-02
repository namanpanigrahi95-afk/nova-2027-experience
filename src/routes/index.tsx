import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/nova/Navbar";
import { Hero } from "@/components/nova/Hero";
import { About, Details, Highlights, Poster, Rsvp, Contact } from "@/components/nova/Content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOVA 2027 – Experience the Future of Creativity" },
      { name: "description", content: "You're invited to NOVA 2027, three days of 3D, motion graphics and real-time creativity." },
      { property: "og:title", content: "NOVA 2027 – Experience the Future of Creativity" },
      { property: "og:description", content: "You're invited to NOVA 2027, three days of 3D, motion graphics and real-time creativity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Details />
        <Highlights />
        <Poster />
        <Rsvp />
        <Contact />
      </main>
    </div>
  );
}
