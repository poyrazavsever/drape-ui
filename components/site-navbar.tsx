"use client";
import { useTheme } from "next-themes";
import { Shell } from "@/web/shell";
import catalog from "@/src/docs-registry.json";
const intro = [
  { title: "Overview", href: "/docs" },
  { title: "Installation", href: "/docs/installation" },
  { title: "Releases", href: "/docs/releases" },
  { title: "Troubleshooting", href: "/docs/troubleshooting" },
];
const groups = [
  { label: "Get started", items: intro },
  {
    label: "Customize",
    items: [
      { title: "Theme", href: "/docs/theme" },
      { title: "Motion", href: "/docs/motion" },
    ],
  },
  ...catalog.navigation.map((g) => ({ label: g.section, items: g.items })),
  { label: "Blocks", items: [{ title: "All blocks", href: "/docs/blocks" }, ...catalog.blocks] },
  {
    label: "Templates",
    items: [
      { title: "All templates", href: "/docs/templates" },
      ...["Hero", "Pricing", "Dashboard", "Auth"].map((title) => ({
        title,
        href: "/docs/templates/" + title.toLowerCase(),
      })),
    ],
  },
  {
    label: "Migration",
    items: [
      { title: "Migration", href: "/docs/migration" },
      { title: "Legacy v2", href: "/docs/legacy/v2" },
    ],
  },
];
export function Site({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  return (
    <Shell
      site={{
        id: "ui",
        home: "/",
        start: intro[1].href,
        groups,
        theme,
        chooseTheme: setTheme,
        resources: [...groups[1].items, ...intro.slice(2), ...groups[groups.length - 1].items],
        tabs: [
          { title: "Documentation", href: "/docs" },
          { title: "Components", href: "/docs/atoms/button" },
          { title: "Blocks", href: "/docs/blocks" },
        ],
      }}
    >
      {children}
    </Shell>
  );
}
