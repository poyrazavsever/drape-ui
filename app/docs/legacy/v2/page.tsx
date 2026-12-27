import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CodeBlock } from "@/components/docs/code-block";

export default function LegacyV2Page() {
  return (
    <div className="space-y-10 pb-16">
      <header className="space-y-3">
        <p className="text-xs font-bold uppercase text-warning-icon">Migration</p>
        <h1 className="text-poyraz-heading font-semibold">From Poyraz UI V2 to Drape UI</h1>
        <p className="max-w-3xl text-muted-foreground">
          Replace <code>poyraz-ui</code> in your dependencies with <code>@drapeui/core</code>.
          Update the package name in component imports and the preset stylesheet, then test each
          component against the migration guide.
        </p>
      </header>
      <section className="space-y-3">
        <h2 className="text-poyraz-title font-semibold">V3 setup</h2>
        <CodeBlock lang="bash" code="pnpm add @drapeui/core@3" />
        <CodeBlock
          lang="css"
          code={`@import "tailwindcss";
@import "@drapeui/core/preset.css";`}
        />
      </section>
      <section className="space-y-3">
        <h2 className="text-poyraz-title font-semibold">V3 imports</h2>
        <CodeBlock
          code={`import { Button, Card, Input } from "@drapeui/core/atoms";
import { Dialog, Select } from "@drapeui/core/molecules";
import { Navbar, Sidebar } from "@drapeui/core/organisms";`}
        />
      </section>
      <Link
        href="/docs/migration"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary no-underline"
      >
        Start the V3 migration <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
