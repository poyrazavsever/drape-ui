"use client";
import { Syntax } from "@/web/syntax";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  LockKeyhole,
  MousePointer2,
  PanelTop,
  SquareCheck,
  ToggleRight,
  SlidersHorizontal,
} from "lucide-react";
import { Button, Switch, Checkbox } from "@drapeui/core/atoms";
import { Brand, CopyAction, products, ProductLink, repo } from "@/components/drape";
import catalog from "@/src/docs-registry.json";

import { Underline } from "@/web/shell";
import { Silk } from "@/components/silk";
const samples = [
  {
    name: "Button",
    slug: "button",
    icon: MousePointer2,
    text: "Trigger an action with a single click.",
    code: "<Button>Save changes</Button>",
  },
  {
    name: "Switch",
    slug: "switch",
    icon: ToggleRight,
    text: "Turn a preference on or off.",
    code: '<Switch defaultChecked aria-label="Notifications" />',
  },
  {
    name: "Checkbox",
    slug: "checkbox",
    icon: SquareCheck,
    text: "Let people select one or more options.",
    code: '<Checkbox defaultChecked aria-label="Remember me" />',
  },
];
function Preview() {
  const [index, select] = useState(0),
    [saved, save] = useState(false),
    [code, setCode] = useState(false);
  const s = samples[index];
  const snippet = "import { " + s.name + ' } from "@drapeui/core/atoms";\n\n' + s.code;
  return (
    <div className="dr-window">
      <div className="dr-chrome">
        <i />
        <i />
        <i />
        <span>
          <LockKeyhole size={11} /> drapeui.com/docs/atoms/{s.slug}
        </span>
      </div>
      <div className="dr-window-nav">
        <Brand />
        <strong>Components</strong>
        <Link href="/docs/blocks">Blocks</Link>
        <Link href="/docs/theme">Themes</Link>
      </div>
      <div className="dr-window-inner">
        <div className="dr-list">
          <small>COMPONENTS</small>
          {samples.map(({ icon: Icon, name }, i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => {
                select(i);
                setCode(false);
              }}
            >
              <Icon size={15} />
              {name}
            </button>
          ))}
          <Link href="/docs/atoms/input">
            <SlidersHorizontal size={15} />
            Input
          </Link>
          <Link href="/docs/atoms/card">
            <PanelTop size={15} />
            Card
          </Link>
        </div>
        <div className="dr-sample">
          <div>
            Atoms <ChevronRight size={13} /> <Link href={"/docs/atoms/" + s.slug}>{s.name}</Link>
          </div>
          <h2>{s.name}</h2>
          <p>{s.text}</p>
          <div className="dr-preview">
            <Underline className="dr-preview-tabs" active={Number(code)}>
              <button aria-pressed={!code} onClick={() => setCode(false)}>
                Preview
              </button>
              <button aria-pressed={code} onClick={() => setCode(true)}>
                <Code2 size={14} /> Code
              </button>
              <CopyAction value={snippet} />
            </Underline>
            <div className="dr-example">
              {code ? (
                <pre>
                  <Syntax code={snippet} />
                </pre>
              ) : index === 0 ? (
                <Button
                  onClick={() => {
                    save(true);
                    setTimeout(() => save(false), 1800);
                  }}
                >
                  {saved ? (
                    <>
                      <Check size={16} />
                      Saved
                    </>
                  ) : (
                    "Save changes"
                  )}
                </Button>
              ) : index === 1 ? (
                <label>
                  <Switch defaultChecked /> Notifications
                </label>
              ) : (
                <label>
                  <Checkbox defaultChecked /> Remember me
                </label>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <main className="dr-home">
      <div className="dr-hero">
        <Silk />
        <div className="dr-wrap dr-stage">
          <div className="dr-intro">
            <Link className="dr-kicker" href="/docs/atoms">
              <span /> {catalog.counts.components} components <b>·</b> {catalog.counts.blocks}{" "}
              blocks <ChevronRight size={13} />
            </Link>
            <h1>
              Built for React.
              <br />
              Make it yours.
            </h1>
            <p>
              Compose interfaces with accessible components, ready-made blocks and themes you
              control.
            </p>
            <div className="dr-actions">
              <Link className="dr-btn" href="/docs">
                Explore docs <ArrowRight size={17} />
              </Link>
              <Link className="dr-btn dr-quiet" href="/docs/atoms/button">
                View components <ChevronRight size={15} />
              </Link>
            </div>
          </div>
          <Preview />
        </div>
      </div>
      <section className="dr-wrap dr-family">
        <div className="dr-lead">
          <h2>Meet the Drape family.</h2>
          <p>Use each package on its own or bring them together.</p>
        </div>
        <div>
          {products.map((p, i) => (
            <ProductLink key={p.id} index={i} />
          ))}
        </div>
      </section>
      <section className="dr-wrap dr-finds">
        <div className="dr-lead">
          <h2>Find your building blocks.</h2>
          <p>Start with a control or a complete layout.</p>
        </div>
        <div>
          {catalog.navigation.map((group) => (
            <section key={group.section}>
              <h3>{group.section}</h3>
              {group.items.slice(0, 5).map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.title}
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </section>
          ))}
        </div>
      </section>
      <div className="dr-end">
        <Silk end />
        <h2>Build with Drape UI.</h2>
        <Link className="dr-btn" href="/docs/installation">
          Get started <ArrowRight size={16} />
        </Link>
      </div>
      <footer className="dr-wrap dr-foot">
        <Brand />
        <Link href="/docs">Docs</Link>
        <a href={repo}>GitHub</a>
        <span>MIT · Poyraz Avsever</span>
      </footer>
    </main>
  );
}
