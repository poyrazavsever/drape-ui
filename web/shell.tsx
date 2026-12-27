"use client";
import { Syntax } from "@/web/syntax";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useCallback,
  useSyncExternalStore,
  useRef,
  useState,
  useId,
  useLayoutEffect,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  ArrowRight,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";

export const products = [
  { id: "ui", name: "Drape UI", text: "Components and blocks", host: "drapeui.com", port: 3000 },
  {
    id: "switcher",
    name: "Drape Switcher",
    text: "Light, dark and custom themes",
    host: "switcher.drapeui.com",
    port: 3001,
  },
  {
    id: "image",
    name: "Drape Image",
    text: "Zoom, tilt and image motion",
    host: "image.drapeui.com",
    port: 3002,
  },
] as const;
type Product = (typeof products)[number]["id"];
export type Entry = { title: string; href: string };
export type Section = { label: string; items: Entry[] };
export type Site = {
  id: Product;
  home: string;
  start: string;
  groups: Section[];
  tabs: Entry[];
  resources: Entry[];
  language?: ReactNode;
  locale?: string;
  theme?: string;
  chooseTheme: (value: string) => void;
};
export function address(index: number) {
  const p = products[index];
  return process.env.NODE_ENV === "development"
    ? "http://127.0.0.1:" + p.port
    : "https://" + p.host;
}
export function github(id: Product) {
  return "https://github.com/poyrazavsever/drape-" + id;
}
export function ProductLink({ index }: { index: number }) {
  const p = products[index];
  return (
    <a href={address(index)}>
      <Image src={"/brand/" + p.id + ".svg"} alt="" width={40} height={40} />
      <span>
        <strong>{p.name}</strong>
        <small>{p.text}</small>
      </span>
      <ArrowUpRight size={16} />
    </a>
  );
}
export function Brand({ id = "ui", home = "/" }: { id?: Product; home?: string }) {
  const name = products.find((p) => p.id === id)!.name;
  return (
    <Link className="dr-brand" aria-label={name + " home"} href={home}>
      {["", "-dark"].map((suffix) => (
        <Image
          key={suffix}
          src={"/brand/logo" + suffix + ".svg"}
          width={id === "ui" ? 142 : id === "image" ? 177 : 195}
          height={34}
          alt={name}
        />
      ))}
    </Link>
  );
}
export function CopyAction({ value }: { value: string }) {
  const [copied, set] = useState(false);
  return (
    <button
      className="dr-icon"
      aria-label={copied ? "Copied" : "Copy code"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set(true);
          setTimeout(() => set(false), 1600);
        } catch {
          window.prompt("Copy this text", value);
        }
      }}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}
function DocsMenu({ site }: { site: Site }) {
  const tr = site.locale === "tr";
  const [open, set] = useState(false),
    root = useRef<HTMLDivElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null),
    id = useId();
  const cancel = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const close = useCallback(() => {
    cancel();
    set(false);
  }, [cancel]);
  useEffect(() => {
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (root.current?.contains(document.activeElement))
          root.current.querySelector("button")?.focus();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      cancel();
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [cancel, close]);
  return (
    <div
      className="dw-products"
      ref={root}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          cancel();
          set(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          cancel();
          timer.current = setTimeout(close, 180);
        }
      }}
      onFocus={cancel}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <button
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          cancel();
          set(e.detail !== 0 && window.matchMedia("(hover:hover)").matches ? true : !open);
        }}
      >
        {tr ? "Rehberler" : "Resources"} <ChevronDown size={14} />
      </button>
      <div className="dw-drop" id={id} inert={!open} data-open={open}>
        {site.resources.map((item) => (
          <Link key={item.href} href={item.href} onClick={close}>
            {item.title}
            <ArrowRight size={15} />
          </Link>
        ))}
      </div>
    </div>
  );
}
function Header({ site }: { site: Site }) {
  const [menu, set] = useState(false);

  const tr = site.locale === "tr";
  return (
    <div className="dw-bar">
      <Brand id={site.id} home={site.home} />
      <nav
        aria-label="Main navigation"
        data-open={menu}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) set(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") set(false);
        }}
      >
        <Link href={site.tabs[0].href}>{tr ? "Belgeler" : "Docs"}</Link>
        {site.tabs.slice(1).map((t) => (
          <Link href={t.href} key={t.href}>
            {t.title}
          </Link>
        ))}
        <DocsMenu site={site} />
      </nav>
      <div className="dw-actions">
        {site.language}
        <Link className="dw-cta" href={site.start}>
          {tr ? "Başla" : "Get started"}
        </Link>
        <button
          className="dw-burger"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => set(!menu)}
        >
          {menu ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menu && (
        <button className="dw-dismiss" aria-label="Close navigation" onClick={() => set(false)} />
      )}
    </div>
  );
}
export function Underline({
  active,
  children,
  className,
}: {
  active: number;
  children: ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const child = el.children[active] as HTMLElement;
    if (!child) return;
    const update = () => {
      el.style.setProperty("--left", child.offsetLeft + "px");
      el.style.setProperty("--width", child.offsetWidth + "px");
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(el);
    for (const item of Array.from(el.children)) resize.observe(item);
    return () => resize.disconnect();
  }, [active]);
  return (
    <div className={"dw-underline " + className} ref={ref}>
      {children}
    </div>
  );
}
function Find({ groups, tr }: { groups: Section[]; tr: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null);
  const [term, filter] = useState(""),
    [index, select] = useState(0);
  const router = useRouter();
  const results = groups
    .flatMap((g) => g.items.map((item) => ({ ...item, group: g.label })))
    .filter((item) =>
      (item.title + " " + item.group).toLowerCase().includes(term.toLowerCase().trim()),
    );
  function show() {
    filter("");
    select(0);
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button className="dw-find" aria-label="Search documentation" onClick={show}>
        <Search size={15} />
        <span>{tr ? "Belgelerde ara" : "Search docs"}</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        className="dw-dialog"
        ref={dialog}
        aria-label="Search documentation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <Search size={18} />
          <input
            ref={input}
            aria-label="Search"
            placeholder={tr ? "Belgelerde ara…" : "Search documentation…"}
            value={term}
            onChange={(e) => {
              filter(e.target.value);
              select(0);
              dialog.current?.querySelector("section")?.scrollTo(0, 0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[index]) {
                dialog.current?.close();
                router.push(results[index].href);
              }
              if (["ArrowDown", "ArrowUp"].includes(e.key) && results.length) {
                e.preventDefault();
                const n =
                  (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
                select(n);
                dialog.current?.querySelectorAll("a")[n]?.scrollIntoView({ block: "nearest" });
              }
            }}
          />
          <button onClick={() => dialog.current?.close()} aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <section>
          {results.map((r, i) => (
            <Link
              prefetch={false}
              key={r.href}
              href={r.href}
              onClick={() => dialog.current?.close()}
              data-selected={i === index}
            >
              {r.title}
              <small>{r.group}</small>
            </Link>
          ))}
          {!results.length && <p>{tr ? "Sonuç bulunamadı." : "No results found."}</p>}
        </section>
      </dialog>
    </>
  );
}
export function ArticleHeader({ title, description }: { title: string; description?: string }) {
  return (
    <header className="dw-article">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
const subscribe = () => () => {};
function DocsBar({ site, path }: { site: Site; path: string }) {
  const theme = useSyncExternalStore(
    subscribe,
    () => site.theme,
    () => undefined,
  );
  const active = Math.max(
    0,
    site.tabs.findIndex(
      (t) =>
        t.href === path ||
        (site.groups
          .find((g) => g.items.some((i) => i.href === t.href))
          ?.items.some((i) => i.href === path) &&
          t !== site.tabs[0]),
    ),
  );
  const section =
    site.id === "ui"
      ? path.startsWith("/docs/blocks")
        ? 2
        : /^\/docs\/(atoms|molecules|organisms)/.test(path)
          ? 1
          : 0
      : active;
  return (
    <div className="dw-docbar">
      <Underline className="dw-tabs" active={section}>
        {site.tabs.map((t, i) => (
          <Link key={t.href} aria-current={section === i ? "page" : undefined} href={t.href}>
            {t.title}
          </Link>
        ))}
      </Underline>
      <Find groups={site.groups} tr={site.locale === "tr"} />
      <div className="dw-modes">
        {[Sun, Moon, Monitor].map((Icon, i) => {
          const name = ["light", "dark", "system"][i];
          return (
            <button
              key={name}
              aria-label={name + " theme"}
              aria-pressed={theme === name}
              onClick={() => site.chooseTheme(name)}
            >
              <Icon size={15} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
function Fold({
  label,
  children,
  initial,
  active = false,
}: {
  label: ReactNode;
  children: ReactNode;
  initial: boolean;
  active?: boolean;
}) {
  const id = useId();
  const [value, set] = useState<boolean | null>(null);
  const path = usePathname();
  const [last, remember] = useState(path);
  if (path !== last) {
    remember(path);
    if (active) set(true);
  }
  const expanded = value ?? (active || initial);
  return (
    <section className="dw-fold">
      <button aria-controls={id} aria-expanded={expanded} onClick={() => set(!expanded)}>
        {label}
        <ChevronDown size={14} />
      </button>
      <div id={id} data-open={expanded} inert={!expanded}>
        <div>{children}</div>
      </div>
    </section>
  );
}
function Sections({ groups, path }: { groups: Section[]; path: string }) {
  return (
    <nav aria-label="Documentation">
      {groups.map((g, i) => (
        <Fold
          key={g.label}
          label={g.label}
          initial={i < 3}
          active={g.items.some((item) => item.href === path)}
        >
          {g.items.map((item) => (
            <Link
              prefetch={false}
              href={item.href}
              key={item.href}
              aria-current={path === item.href ? "page" : undefined}
            >
              {item.title}
            </Link>
          ))}
        </Fold>
      ))}
    </nav>
  );
}
export function Shell({ site, children }: { site: Site; children: ReactNode }) {
  const path = usePathname();
  const docs = path === site.tabs[0].href || path.startsWith(site.tabs[0].href + "/");
  return (
    <>
      <header className="dw-head" data-docs={docs}>
        <Header key={path} site={site} />
        {docs && <DocsBar site={site} path={path} />}
      </header>
      {docs ? (
        <div className="dr-doc">
          <div className="dr-body">
            <aside>
              <Sections groups={site.groups} path={path} />
            </aside>
            <div className="dw-browse">
              <Fold
                key={path}
                label={
                  <>
                    <Menu size={16} />{" "}
                    {site.locale === "tr" ? "Belgelere göz at" : "Browse documentation"}
                  </>
                }
                initial={false}
              >
                <Sections groups={site.groups} path={path} />
              </Fold>
            </div>
            <main>
              <div className="dw-enter" key={path}>
                {children}
              </div>
              <footer>© {new Date().getFullYear()} Poyraz Avsever · MIT</footer>
            </main>
          </div>
        </div>
      ) : (
        <div className="dw-enter" key={path}>
          {children}
        </div>
      )}
    </>
  );
}

export function Example({
  code,
  tr = false,
  children,
  controls,
  hint,
}: {
  code: string;
  tr?: boolean;
  children: ReactNode;
  controls?: ReactNode;
  hint: string;
}) {
  const [source, setSource] = useState(false);
  return (
    <section className="dw-example" aria-label={tr ? "Canlı örnek" : "Live example"}>
      <Underline className="dw-example-tabs" active={Number(source)}>
        <button aria-pressed={!source} onClick={() => setSource(false)}>
          {tr ? "Önizleme" : "Preview"}
        </button>
        <button aria-pressed={source} onClick={() => setSource(true)}>
          {tr ? "Kod" : "Code"}
        </button>
        {controls}
        <CopyAction value={code} />
      </Underline>
      {source ? (
        <pre>
          <code>
            <Syntax code={code} dark />
          </code>
        </pre>
      ) : (
        <div className="dw-demo">{children}</div>
      )}
      <p>{hint}</p>
    </section>
  );
}
