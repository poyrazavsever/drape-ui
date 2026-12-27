import Overview from "@/web/overview";
const groups = [
  {
    title: "Get started",
    links: [
      ["Installation", "Set up the package and load the Tailwind preset.", "/docs/installation"],
      ["Components", "Try the button playground and copy the JSX.", "/docs/atoms/button"],
      ["Blocks", "Start with a complete layout for your next page.", "/docs/blocks"],
    ],
  },
  {
    title: "Customize",
    links: [
      ["Themes", "Choose colors and switch between light and dark.", "/docs/theme"],
      ["Motion", "Explore transitions and reduced motion settings.", "/docs/motion"],
      ["Forms", "Combine labels, fields and validation.", "/docs/atoms/form-fields"],
    ],
  },
];
export default function Docs() {
  return (
    <Overview
      title="Drape UI docs"
      description="Build with React components, ready-made blocks and a theme that fits your product."
      groups={groups}
      pkg="@drapeui/core"
    />
  );
}
