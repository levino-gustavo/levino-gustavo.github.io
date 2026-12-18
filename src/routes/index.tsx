import { createFileRoute } from "@tanstack/react-router";
import { Scene } from "@/components/coffee/Scene";
import { HeroScene } from "@/components/coffee/HeroScene";
import { EntryIntro } from "@/components/coffee/EntryIntro";
import { MusicPlayer } from "@/components/coffee/MusicPlayer";
import { MusicProvider } from "@/components/coffee/MusicContext";
import { CustomCursor } from "@/components/coffee/CustomCursor";
import { CoffeeNav } from "@/components/coffee/CoffeeNav";
import { useTheme } from "@/components/coffee/useTheme";
import { Opening, AboutCounter, Menu, Ingredients, Notebook, OffCounter, Table } from "@/components/coffee/CoffeeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coffee Time — Portfólio" },
      { name: "description", content: "Coffee Time: portfólio de um desenvolvedor júnior em formação." },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Coffee Time — Portfólio" },
      { property: "og:description", content: "Coffee Time: portfólio de um desenvolvedor júnior em formação." },
    ],
  }),
  component: Index,
});

function Index() {
  const { mode, shift, toggle } = useTheme();
  return (
    <MusicProvider mode={mode}>
      <EntryIntro />
      <Scene mode={mode} shift={shift} />
      <CoffeeNav mode={mode} onToggle={toggle} />
      <HeroScene mode={mode} />
      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <Opening mode={mode} />
        <AboutCounter />
        <Menu />
        <Ingredients />
        <Notebook />
        <OffCounter />
        <Table />
      </main>
      <MusicPlayer />
      <CustomCursor />
    </MusicProvider>
  );
}
