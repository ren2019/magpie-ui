import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import {
  ArrowLeft, ArrowRight, Bird, BookOpen, Check, ChevronDown, ChevronRight, Code2, Copy, FileText, Github,
  Menu, Palette, Search, SunMoon, X,
} from "lucide-react";
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  Input, Typography,
} from "@magpie-ui/react";
import { catalogEntries, catalogGroups, componentGroups, components } from "./content/catalog";
import { blockDocs } from "./content/blocks";
import { componentImport, componentMarkdownPath } from "./content/catalog-entry";
import type { CatalogExample } from "./content/catalog-entry";
import { getExamplePreview } from "./content/example-preview";
import { Appearance, modeOptions } from "./examples/appearance";
import { catalogTheme } from "./theme-store";

const repositoryUrl = "https://github.com/ren2019/magpie-ui";

function currentPage() {
  const slug = window.location.hash.replace(/^#\/?/, "");
  if (slug === "components" || slug === "blocks") return slug;
  return catalogEntries.find((component) => component.slug === slug)?.slug ?? "appearance";
}

export function Catalog() {
  const [page, setPage] = useState(currentPage);
  const [search, setSearch] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const main = useRef<HTMLElement>(null);
  const preferences = useSyncExternalStore(catalogTheme.subscribe, catalogTheme.getSnapshot);
  const component = catalogEntries.find(({ slug }) => slug === page);
  const query = search.trim().toLowerCase();
  const navGroups = catalogGroups.map(({ title, entries }) => ({
    title,
    entries: entries.filter(({ name }) => name.toLowerCase().includes(query)),
  })).filter(({ entries }) => entries.length > 0);
  const title = component?.name ?? (page === "components" ? "Components" : page === "blocks" ? "Blocks" : "Appearance");

  useEffect(() => {
    function navigate() {
      setPage(currentPage());
      setNavOpen(false);
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    document.title = `${title} · Magpie UI`;
  }, [title]);

  useEffect(() => {
    const pane = sidebar.current;
    const activeLink = pane?.querySelector(".sidebar-link[aria-current='page']");
    if (!pane || !activeLink || pane.clientHeight === 0) return;
    const item = activeLink.getBoundingClientRect();
    const bounds = pane.getBoundingClientRect();
    const top = bounds.top + (searchInput.current?.offsetHeight ?? 0);
    const adjustment = item.top < top ? item.top - top - 8 : Math.max(0, item.bottom - bounds.bottom + 8);
    pane.scrollTop += adjustment;
  }, [page, navOpen]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable || target.closest("[role='dialog'], [role='menu'], [role='listbox']"))) return;
      event.preventDefault();
      setNavOpen(true);
      requestAnimationFrame(() => searchInput.current?.focus());
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <a className="skip-link" href="#catalog-content" onClick={(event) => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
      <header className="site-header">
        <div className="brand-row">
          <Button className="mobile-nav-button" size="icon" variant="ghost" aria-label={navOpen ? "Close navigation" : "Open navigation"} aria-expanded={navOpen} aria-controls="catalog-navigation" onClick={() => setNavOpen(!navOpen)}>
            {navOpen ? <X size={19} /> : <Menu size={19} />}
          </Button>
          <a href="#/appearance" className="brand">
            <Bird size={19} aria-hidden="true" />
            <span>Magpie UI</span>
          </a>
        </div>
        <div className="header-actions">
          <a className="github-link" href={repositoryUrl} aria-label="Magpie UI on GitHub" title="GitHub"><Github size={16} /></a>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label="Change color mode" title="Change color mode"><SunMoon size={18} /></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" aria-label="Color mode">
              {modeOptions.map(({ icon: Icon, label, value }) => (
                <DropdownMenuItem key={value} onSelect={() => catalogTheme.update({ mode: value })}>
                  <Icon size={15} /> {label} {preferences.mode === value && <Check size={15} className="menu-check" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="catalog-layout">
        <aside id="catalog-navigation" ref={sidebar} className={`catalog-sidebar${navOpen ? " catalog-sidebar-open" : ""}`}>
          <div className="sidebar-content">
            <div className="catalog-search">
              <Search className="search-icon" size={16} aria-hidden="true" />
              <Input
                ref={searchInput}
                value={search}
                placeholder="Search catalog"
                aria-label="Find components or blocks"
                onChange={(event) => setSearch(event.currentTarget.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearch("");
                  const first = navGroups[0]?.entries[0];
                  if (event.key === "Enter" && first) {
                    setSearch("");
                    setNavOpen(false);
                    window.location.hash = `#/${first.slug}`;
                  }
                }}
              />
              {search ? <Button size="icon" variant="ghost" aria-label="Clear search" onClick={() => { setSearch(""); searchInput.current?.focus(); }}><X size={14} /></Button> : <kbd aria-hidden="true">/</kbd>}
            </div>
            <nav aria-label="Catalog">
              <div className="nav-group">
                <p>Getting started</p>
                <a className="sidebar-link" href="./quick-start.md"><BookOpen size={16} /> Quick start</a>
                <a className="sidebar-link" href="#/appearance" aria-current={page === "appearance" ? "page" : undefined} onClick={() => setNavOpen(false)}>
                  <Palette size={16} /> Appearance
                </a>
                <a className="sidebar-link" href="#/blocks" aria-current={page === "blocks" ? "page" : undefined} onClick={() => setNavOpen(false)}>
                  <BookOpen size={16} /> Blocks
                </a>
                <a className="sidebar-link" href="./llms.txt"><FileText size={16} /> Agent docs</a>
              </div>
              <div className="nav-group">
                <a className="nav-group-link" href="#/components" aria-current={page === "components" ? "page" : undefined} onClick={() => setNavOpen(false)}>
                  Components <ChevronRight size={13} />
                </a>
                {navGroups.length === 0 && <p className="no-results" role="status">No matching entries.</p>}
              </div>
              {navGroups.map(({ title, entries }) => (
                <div className="nav-group" key={title}>
                  <p>{title}</p>
                  {entries.map(({ slug, name, icon: Icon }) => (
                    <a className="sidebar-link" key={slug} href={`#/${slug}`} aria-current={page === slug ? "page" : undefined} onClick={() => { setSearch(""); setNavOpen(false); }}>
                      <Icon size={15} /> {name}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </aside>

        <main id="catalog-content" tabIndex={-1} className="catalog-main" ref={main}>
          {page === "appearance" && (
            <>
              <Appearance preferences={preferences} onChange={catalogTheme.update} />
              <FeaturedComponents />
            </>
          )}
          {page === "blocks" && (
            <>
              <div className="page-intro"><div><Typography variant="h1">Blocks</Typography>
                <p>Start with a complete view. Replace the example data and connect actions to your app.</p>
              </div></div>
              <div className="component-grid">
                {blockDocs.map(({ slug, name, icon: Icon, description }) =>
                  <ComponentLink key={slug} slug={slug} name={name} icon={<Icon size={19} />} description={description} />)}
              </div>
            </>
          )}
          {page === "components" && (
            <>
              <div className="page-intro"><div><Typography variant="h1">Components</Typography><p>Browse interactive examples and import the components into your app.</p></div></div>
              <div className="component-groups">
                {componentGroups.filter(({ entries }) => entries.length > 0).map(({ title, entries }) => (
                  <section key={title}>
                    <Typography variant="h2">{title}</Typography>
                    <div className="component-grid">
                      {entries.map(({ slug, name, description, icon: Icon }) => <ComponentLink key={slug} slug={slug} name={name} description={description} icon={<Icon size={19} />} />)}
                    </div>
                  </section>
                ))}
              </div>
            </>
          )}
          {component && <ComponentPage key={component.slug} component={component} />}
        </main>
      </div>
    </>
  );
}

function FeaturedComponents() {
  const featured = ["button", "switch", "dialog"];
  return (
    <section className="featured-components" aria-labelledby="featured-heading">
      <div className="featured-heading">
        <Typography variant="h2" id="featured-heading">Explore components</Typography>
        <a href="#/components">View all components <ArrowRight size={16} /></a>
      </div>
      <div className="component-grid">
        {featured.map((name) => {
          const component = components.find(({ slug }) => slug === name);
          if (!component) return null;
          const { slug, name: title, description, icon: Icon } = component;
          return <ComponentLink key={slug} slug={slug} name={title} description={description} icon={<Icon size={19} />} />;
        })}
      </div>
    </section>
  );
}

function ComponentPage({ component }: { component: (typeof components)[number] }) {
  const { slug, name, description, examples, api, behavior } = component;

  return (
    <div className="component-doc">
      <div className="page-intro component-intro">
        <div><Typography variant="h1">{name}</Typography><p>{description}</p></div>
        {slug.startsWith("blocks/") ?
          <a className="back-link" href="#/blocks"><ArrowLeft size={15} /> All blocks</a> :
          <a className="back-link" href="#/components"><ArrowLeft size={15} /> All components</a>}
      </div>
      <div className="component-import">
        <span>Import</span>
        <code>{componentImport(component)}</code>
        <a className="back-link component-markdown" href={`./${componentMarkdownPath(slug)}`}>Markdown</a>
      </div>
      <section className="component-examples" aria-labelledby="component-examples-heading">
        <Typography variant="h2" id="component-examples-heading">Examples</Typography>
        <div className="example-grid">
          {examples.map((example) => <ExamplePanel key={example.id} example={example} />)}
        </div>
        {behavior && <p className="component-behavior">{behavior}</p>}
      </section>
      <section className="component-api" aria-labelledby="component-api-heading">
        <Typography variant="h2" id="component-api-heading">API reference</Typography>
        <div className="api-table-frame">
          <table aria-labelledby="component-api-heading">
            <thead>
              <tr>{api.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              {api.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row"><code>{name}</code></th>
                  {cells.map((cell, index) => (
                    <td key={index}>{index === cells.length - 1 ? cell : <code>{cell}</code>}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function ExamplePanel({ example }: { example: CatalogExample }) {
  const [copyStatus, setCopyStatus] = useState("");
  const { id, title, description } = example;
  const { code, preview: Preview } = getExamplePreview(id);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Clipboard unavailable");
    }
  }

  return (
    <section className="example-panel" aria-labelledby={`example-${id}`}>
      <header className="example-heading">
        <Typography variant="h3" id={`example-${id}`}>{title}</Typography>
        <p>{description}</p>
      </header>
      <div className="component-demo">
        <Suspense fallback={<Typography variant="muted" role="status">Loading example…</Typography>}>
          <Preview />
        </Suspense>
      </div>
      <details className="example-source">
        <summary>
          <Code2 size={15} aria-hidden="true" />
          <span className="example-source-show">View code</span>
          <span className="example-source-hide">Hide code</span>
          <ChevronDown size={15} className="example-source-chevron" aria-hidden="true" />
        </summary>
        <div className="example-code">
          <div className="example-code-actions">
            <Button size="sm" variant="ghost" onClick={copyCode}>
              <Copy size={14} aria-hidden="true" />
              <span aria-live="polite">{copyStatus || "Copy code"}</span>
            </Button>
          </div>
          <pre aria-label={`${title} source`}><code>{code}</code></pre>
        </div>
      </details>
    </section>
  );
}

function ComponentLink({ name, slug, icon, description }: {
  name: string;
  slug: string;
  icon: ReactNode;
  description: string;
}) {
  return (
    <a className="component-link" href={`#/${slug}`}>
      <span className="component-link-icon" aria-hidden="true">{icon}</span>
      <span><strong>{name}</strong><small>{description}</small></span>
      <ChevronRight className="component-arrow" size={15} aria-hidden="true" />
    </a>
  );
}
