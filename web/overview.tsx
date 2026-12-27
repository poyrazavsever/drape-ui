"use client";
import { Syntax } from "@/web/syntax";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Terminal,
  Layers,
  Moon,
  Check,
  MousePointer2,
} from "lucide-react";
import { CopyAction, Underline } from "./shell";
function Diagram({ i, pkg }: { i: number; pkg: string }) {
  return (
    <div className={"dr-diagram diag" + i} aria-hidden="true">
      {i === 0 ? (
        <div>
          <Terminal size={17} /> npm i {pkg} <i />
        </div>
      ) : i === 1 ? (
        <div>
          Continue <ArrowRight size={15} />
          <MousePointer2 size={26} />
        </div>
      ) : i === 2 ? (
        <div>
          <i />
          <i />
          <i />
          <i />
        </div>
      ) : i === 3 ? (
        <div>
          <Moon size={20} />
          <i />
        </div>
      ) : i === 4 ? (
        <div>
          <Layers size={30} />
        </div>
      ) : (
        <div>
          <Check size={15} /> Remember me
        </div>
      )}
    </div>
  );
}
export default function Overview({
  title,
  description,
  groups,
  pkg,
  tr = false,
  children,
}: {
  title: string;
  description: string;
  groups: { title: string; links: string[][] }[];
  pkg: string;
  tr?: boolean;
  children?: React.ReactNode;
}) {
  const [manager, set] = useState("npm");
  const cmd = manager + (manager === "npm" ? " install" : " add") + " " + pkg;
  return (
    <div className="dr-index">
      <section className="dr-doc-intro">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
          <Link className="dr-btn" href={groups[0].links[0][2]}>
            {tr ? "Hızlı başlangıç" : "Quickstart"} <ArrowRight size={15} />
          </Link>
        </div>
        <div className="dr-snippet">
          <Underline className="dw-pack" active={["npm", "pnpm", "yarn", "bun"].indexOf(manager)}>
            {["npm", "pnpm", "yarn", "bun"].map((m) => (
              <button key={m} aria-pressed={manager === m} onClick={() => set(m)}>
                {m}
              </button>
            ))}
            <CopyAction value={cmd} />
          </Underline>
          <code>
            <Syntax code={"$ " + cmd} />
          </code>
        </div>
      </section>
      {children}
      {groups.map((group, g) => (
        <section className="dr-guides" key={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([title, desc, url], i) => (
            <Link key={url} href={url}>
              <Diagram pkg={pkg} i={i + g * 3} />
              <strong>
                {title} <ArrowUpRight size={14} />
              </strong>
              <p>{desc}</p>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
