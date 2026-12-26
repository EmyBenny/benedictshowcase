import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Grid2X2,
  List,
  Mail,
  Search,
  X,
} from 'lucide-react';
import MobileBottomNav, { type NavSectionId } from './components/MobileBottomNav';
import PaletteStrip from './components/PaletteStrip';
import ProjectArtwork, { prefetchImage } from './components/ProjectArtwork';
import ProjectSheet from './components/ProjectSheet';
import ShareBar from './components/ShareBar';
import {
  CATEGORIES,
  CONTACT,
  EXPERTISE,
  HERO_IMAGE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/projects';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroImgLoaded, setHeroImgLoaded] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = heroImgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setHeroImgLoaded(true);
    }
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.scope.toLowerCase().includes(query) ||
        project.stack.some((s) => s.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      'AI & SaaS': 0,
      Fintech: 0,
      Hospitality: 0,
      Logistics: 0,
      'E-Commerce': 0,
      'Social & Dating': 0,
      'Tools & Games': 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  // Keep mobile bottom nav & gold scroll hairline synced via passive rAF
  useEffect(() => {
    const sectionIds: NavSectionId[] = ['home', 'projects', 'expertise', 'contact'];
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBarRef.current) {
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const scrollMarker = scrollTop + 180;
      let current: NavSectionId = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Support deep links like https://benedict.click/#project=winnershotel-suites
  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#project=([a-z0-9-]+)$/i);
      if (!match) return;
      const found = PROJECTS.find((p) => p.id === match[1]);
      if (found) setActiveProject(found);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Dynamically update page title, meta description & URL hash for each viewed project
  useEffect(() => {
    const defaultTitle = 'Benedict Uzor — AI Product Engineer & Project Showcase';
    const defaultDesc =
      'Explore 30 live AI products, web apps, fintech, hospitality, and logistics projects designed and built by Benedict Uzor. Visit benedict.click to collaborate.';
    const descEl = document.querySelector('meta[name="description"]');

    if (activeProject) {
      document.title = `${activeProject.title} — Benedict Uzor | benedict.click`;
      descEl?.setAttribute('content', activeProject.description.slice(0, 158));
      const targetHash = `#project=${activeProject.id}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    } else {
      document.title = defaultTitle;
      descEl?.setAttribute('content', defaultDesc);
      if (window.location.hash.startsWith('#project=')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, [activeProject]);

  const navigateToSection = (id: NavSectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeList = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
  const activeIndex = activeProject
    ? activeList.findIndex((p) => p.id === activeProject.id)
    : -1;

  const handlePrevProject = () => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + activeList.length) % activeList.length;
    setActiveProject(activeList[prevIdx]);
  };

  const handleNextProject = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % activeList.length;
    setActiveProject(activeList[nextIdx]);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#57101f] text-[#fff8ed] pb-[76px] md:pb-0">
      {/* Top Bar — strictly 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-[#81505a]/80 bg-[#300711]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 md:h-[72px] lg:px-10">
          {/* Zone 1: Brand mark with circular Benny Digital Access logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('home');
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#fff8ed] transition-colors hover:text-[#f3d36b] sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d36b]"
          >
            <span className="inline-flex h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-[#f3d36b]/70 shadow-sm shadow-black/40 md:h-10 md:w-10">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_8.47.42_AM_b650d6c8.jpeg"
                alt="Benny Digital Access logo"
                className="h-full w-full scale-[1.03] object-cover"
              />
            </span>
            <span>{CONTACT.name}</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm font-medium text-[#e4d3cd] md:flex">
            {([
              ['home', 'Home'],
              ['projects', 'Projects'],
              ['expertise', 'Expertise'],
              ['contact', 'Contact'],
            ] as const).map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(id);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#f3d36b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d36b] ${
                  activeSection === id
                    ? 'text-[#f3d36b] underline decoration-[#f3d36b] decoration-1 underline-offset-8'
                    : ''
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#f3d36b] px-4 text-xs font-bold text-[#350812] transition-[background-color,transform] duration-150 hover:bg-[#f7de89] active:scale-[0.97] sm:px-5 sm:text-[13px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8ed]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        {/* Zero-height GPU scroll progress hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="pointer-events-none h-[2px] w-full origin-left bg-[#f3d36b]"
          style={{ transform: 'scaleX(0)' }}
        />
      </header>

      <main>
        {/* Hero Split Section */}
        <section
          id="home"
          className="hero-atmosphere border-b border-[#81505a]/80"
        >
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left typography column */}
              <div className="animate-hero-in flex flex-col justify-center lg:col-span-7">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-[#f3d36b]/75 shadow-lg shadow-black/45 sm:h-[72px] sm:w-[72px]">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_8.47.42_AM_b650d6c8.jpeg"
                      alt="Benny Digital Access — Websites, Apps & Digital Solutions"
                      className="h-full w-full scale-[1.03] object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#f3d36b]">
                      {CONTACT.tagline}
                    </p>
                    <p className="mt-1 text-xs text-[#e4d3cd]/85">
                      Benny Digital Access · Websites, Apps &amp; Digital Solutions
                    </p>
                  </div>
                </div>

                <h1
                  className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4.4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#fff8ed]"
                  style={{ textWrap: 'balance' }}
                >
                  Ideas into{' '}
                  <span className="text-[#f3d36b]">Digital Solutions.</span>
                </h1>

                <p className="mt-5 max-w-[58ch] font-display text-lg font-normal leading-relaxed text-[#e4d3cd] sm:text-[19px]">
                  I&apos;m Benedict Uzor, an AI Product Engineer and Web Developer crafting modern
                  websites, intelligent applications, and digital products for businesses.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateToSection('projects')}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f3d36b] px-6 text-sm font-bold text-[#350812] transition-[background-color,transform] duration-150 hover:bg-[#f7de89] active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8ed]"
                  >
                    Explore Projects
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#f3d36b] px-6 text-sm font-semibold text-[#fff8ed] transition-[background-color,transform] duration-150 hover:bg-[#f3d36b]/12 active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
                  >
                    Work With Me
                    <ArrowUpRight className="h-4 w-4 text-[#f3d36b]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right visual showcase column */}
              <div className="animate-hero-media flex lg:col-span-5" style={{ animationDelay: '60ms' }}>
                <div
                  className={`relative w-full overflow-hidden rounded-2xl border border-[#81505a]/80 bg-[#300711] shadow-2xl shadow-black/35 ${
                    !heroImgLoaded && !heroImgFailed ? 'shimmer-wine' : ''
                  }`}
                >
                  {!heroImgFailed ? (
                    <img
                      ref={heroImgRef}
                      src={HERO_IMAGE}
                      alt="Minimalist product designer workspace in deep burgundy wine and warm antique gold lighting"
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      onLoad={() => setHeroImgLoaded(true)}
                      onError={() => setHeroImgFailed(true)}
                      className={`h-full min-h-[260px] w-full object-cover transition-opacity duration-200 lg:min-h-[380px] ${
                        heroImgLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full min-h-[260px] w-full flex-col justify-between bg-gradient-to-br from-[#350812] via-[#57101f] to-[#300711] p-7">
                      <span className="font-mono text-xs text-[#f3d36b]">benedict.click</span>
                      <p className="font-display text-2xl font-semibold text-[#fff8ed]">
                        Selected Design &amp; Engineering Archive
                      </p>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#300711]/85 via-[#300711]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <div>
                      <p className="text-xs font-medium text-[#f3d36b]">Selected Archive</p>
                      <p className="mt-0.5 font-display text-base font-semibold text-[#fff8ed]">
                        AI Product Engineer &amp; Designer
                      </p>
                    </div>
                    <a
                      href={CONTACT.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#f3d36b]/60 bg-[#300711]/75 px-3.5 text-xs font-medium text-[#fff8ed] backdrop-blur-sm transition-colors hover:border-[#f3d36b] hover:text-[#f3d36b] whitespace-nowrap shrink-0"
                    >
                      benedict.click
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width factual summary strip below split */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#81505a]/60 pt-7 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#f3d36b] sm:text-3xl">
                  {PROJECTS.length}
                </p>
                <p className="mt-1 text-xs text-[#e4d3cd]">Deployed projects</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#fff8ed] sm:text-3xl">
                  {CATEGORIES.length - 1}
                </p>
                <p className="mt-1 text-xs text-[#e4d3cd]">Industry verticals</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#fff8ed] sm:text-3xl">
                  {EXPERTISE.length}
                </p>
                <p className="mt-1 text-xs text-[#e4d3cd]">Core disciplines</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#fff8ed] sm:text-3xl">
                  Lagos
                </p>
                <p className="mt-1 text-xs text-[#e4d3cd]">Remote worldwide</p>
              </div>
            </div>
          </div>
        </section>

        {/* Extracted benedict.click Palette Strip */}
        <PaletteStrip />

        {/* Project Grid Showcase */}
        <section id="projects" className="bg-[#57101f]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            {/* Section Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#f3d36b]">
                  Selected Work
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#fff8ed] sm:text-4xl">
                  Project <span className="text-[#f3d36b]">Showcase</span>
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#e4d3cd] sm:text-[15px]">
                  Deployed web applications, AI platforms, and design systems spanning hospitality,
                  fintech, logistics, commerce, and social products.
                </p>
              </div>

              <p className="font-mono text-xs tabular-nums text-[#e4d3cd]/85">
                Showing {String(filteredProjects.length).padStart(2, '0')} of {PROJECTS.length} projects
              </p>
            </div>

            {/* Interactive Controls Toolbar */}
            <div className="mt-8 space-y-4">
              {/* Filter Tabs — touch-friendly scrollable strip on mobile */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="no-scrollbar -mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b] ${
                        isActive
                          ? 'border-[#f3d36b] bg-[#f3d36b] text-[#350812]'
                          : 'border-[#81505a]/80 bg-[#470d1a] text-[#fff8ed] hover:border-[#f3d36b]/70 hover:text-[#f3d36b]'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#350812]/75' : 'text-[#e4d3cd]/70'
                        }`}
                      >
                        {categoryCounts[category]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search & View Switcher */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e4d3cd]/70"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects, categories, or stack"
                    aria-label="Search projects"
                    className="h-11 w-full rounded-full border border-[#81505a]/85 bg-[#3b0914] pl-11 pr-10 text-sm text-[#fff8ed] placeholder:text-[#e4d3cd]/60 transition-colors focus:border-[#f3d36b] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#e4d3cd] hover:bg-[#571522] hover:text-[#fff8ed]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  className="inline-flex self-start rounded-full border border-[#81505a]/80 bg-[#3b0914] p-1 sm:self-auto"
                  role="group"
                  aria-label="Project layout view"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      viewMode === 'grid'
                        ? 'bg-[#f3d36b] text-[#350812]'
                        : 'text-[#e4d3cd] hover:text-[#fff8ed]'
                    }`}
                  >
                    <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      viewMode === 'list'
                        ? 'bg-[#f3d36b] text-[#350812]'
                        : 'text-[#e4d3cd] hover:text-[#fff8ed]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                    List
                  </button>
                </div>
              </div>
            </div>

            {/* Empty State */}
            {filteredProjects.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-[#81505a]/70 bg-[#470d1a] px-6 py-14 text-center">
                <p className="font-display text-xl font-semibold text-[#fff8ed]">
                  No projects match your filter
                </p>
                <p className="mt-2 text-sm text-[#e4d3cd]">
                  Try another keyword or clear your category selection to browse all {PROJECTS.length}{' '}
                  projects.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#f3d36b] px-5 text-xs font-bold text-[#350812] transition-colors hover:bg-[#f7de89]"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* Project Card Grid — GPU-animated with content-visibility & hover prefetch */
              <div
                key={`grid-${selectedCategory}-${searchQuery}`}
                className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    onMouseEnter={() => project.screenshots.forEach((s) => prefetchImage(s.src))}
                    onFocus={() => project.screenshots.forEach((s) => prefetchImage(s.src))}
                    onTouchStart={() => project.screenshots.forEach((s) => prefetchImage(s.src))}
                    style={{ animationDelay: `${Math.min(idx, 6) * 28}ms` }}
                    className="cv-card animate-card-in group flex flex-col overflow-hidden rounded-2xl border border-[#81505a]/80 bg-[#571522] transition-[transform,border-color] duration-150 ease-out hover:-translate-y-1 hover:border-[#f3d36b]/85"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f3d36b]"
                    >
                      <ProjectArtwork
                        project={project}
                        aspectClass="aspect-[16/10]"
                        priority={idx < 3}
                      />

                      <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
                        {/* Clean unboxed metadata */}
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[#e4d3cd]/85">
                          <span className="tabular-nums text-[#f3d36b]">{project.index}</span>
                          <span aria-hidden="true" className="text-[#81505a]">·</span>
                          <span className="truncate">{project.category}</span>
                          <span aria-hidden="true" className="text-[#81505a]">·</span>
                          <span className="whitespace-nowrap tabular-nums">{project.deployedDate}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#fff8ed] transition-colors group-hover:text-[#f3d36b]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#e4d3cd]/90">
                          {project.subtitle}
                        </p>
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#e4d3cd]/80">
                          {project.description}
                        </p>
                      </div>
                    </button>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#81505a]/45 px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#e4d3cd] transition-[color,transform] duration-150 hover:text-[#f3d36b] active:scale-[0.97] whitespace-nowrap shrink-0"
                      >
                        View Details
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.linkType === 'github' ? 'GitHub repository' : 'live site'} for ${project.title}`}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#f3d36b] transition-[color,transform] duration-150 hover:text-[#f7de89] active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
                      >
                        {project.linkType === 'github' ? 'GitHub' : 'Live Site'}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Editorial List View */
              <div
                key={`list-${selectedCategory}-${searchQuery}`}
                className="animate-card-in mt-8 divide-y divide-[#81505a]/60 rounded-2xl border border-[#81505a]/80 bg-[#571522]"
              >
                {filteredProjects.map((project, idx) => (
                  <div
                    key={project.id}
                    onMouseEnter={() => project.screenshots.forEach((s) => prefetchImage(s.src))}
                    onTouchStart={() => project.screenshots.forEach((s) => prefetchImage(s.src))}
                    className="cv-row group flex w-full items-center gap-3.5 px-4 py-3.5 transition-colors duration-150 hover:bg-[#631928] sm:gap-5 sm:px-6 sm:py-4"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex min-w-0 flex-1 items-center gap-3.5 text-left sm:gap-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
                    >
                      <span className="hidden w-6 shrink-0 font-mono text-xs tabular-nums text-[#f3d36b] sm:inline">
                        {project.index}
                      </span>
                      <div className="w-20 shrink-0 overflow-hidden rounded-lg border border-[#81505a]/60 sm:w-24">
                        <ProjectArtwork project={project} aspectClass="aspect-[16/10]" priority={idx < 4} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-base font-semibold text-[#fff8ed] transition-colors group-hover:text-[#f3d36b] sm:text-lg">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#e4d3cd]/85">
                          {project.category} · {project.subtitle} · {project.deployedDate}
                        </p>
                      </div>
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.linkType === 'github' ? 'GitHub repository' : 'live site'} for ${project.title}`}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-full border border-[#81505a]/70 px-3.5 text-xs font-semibold text-[#f3d36b] transition-[background-color,border-color,color,transform] duration-150 hover:border-[#f3d36b] hover:bg-[#f3d36b] hover:text-[#350812] active:scale-[0.97] whitespace-nowrap"
                    >
                      <span className="hidden sm:inline">
                        {project.linkType === 'github' ? 'Repo' : 'Live'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Expertise Section — matching benedict.click 4-pillar structure */}
        <section
          id="expertise"
          className="border-t border-b border-[#81505a]/80 bg-[#470d1a]"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#f3d36b]">
              What I Do
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#fff8ed] sm:text-4xl">
              My <span className="text-[#f3d36b]">Expertise</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EXPERTISE.map((item) => (
                <div
                  key={item.index}
                  className="flex flex-col rounded-2xl border border-[#81505a]/80 bg-[#571522] p-5"
                >
                  <span className="font-mono text-xs tabular-nums text-[#f3d36b]">
                    {item.index}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#fff8ed]">
                    {item.title}
                  </h3>
                  <p className="mt-2 mb-5 text-sm leading-relaxed text-[#e4d3cd]">
                    {item.description}
                  </p>
                  <p className="mt-auto border-t border-[#81505a]/45 pt-4 text-xs text-[#e4d3cd]/75">
                    {item.deliverables}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-[#57101f]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#f3d36b]">
                  Let&apos;s Connect
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#fff8ed] sm:text-4xl">
                  Have a project <span className="text-[#f3d36b]">in mind?</span>
                </h2>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#e4d3cd] sm:text-[15px]">
                  Let&apos;s build something valuable together — from initial UI/UX design through
                  full-stack engineering and launch.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#f3d36b] px-6 text-sm font-bold text-[#350812] transition-colors duration-150 hover:bg-[#f7de89] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8ed]"
                >
                  WhatsApp · {CONTACT.whatsappDisplay}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#81505a] bg-[#470d1a] px-5 text-sm font-semibold text-[#fff8ed] transition-colors duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-4 w-4 text-[#f3d36b]" aria-hidden="true" />
                      Email Copied
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {CONTACT.email}
                      <Copy className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-[#81505a]/50 pt-6">
              <ShareBar
                heading="Share benedict.click:"
                title="Benedict Uzor — AI Product Engineer & Project Showcase"
                text={`Explore ${PROJECTS.length} web apps, AI products, fintech, hospitality, and logistics projects built by Benedict Uzor.`}
                url={CONTACT.portfolioUrl}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Signature footer matching benedict.click */}
      <footer className="border-t-[3px] border-[#f3d36b] bg-[#300711]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-[#d7c5bf] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <span className="inline-flex h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-[#f3d36b]/60">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_8.47.42_AM_b650d6c8.jpeg"
                alt="Benny Digital Access logo"
                className="h-full w-full scale-[1.03] object-cover"
              />
            </span>
            <span>{CONTACT.name} · {CONTACT.role}</span>
            <span aria-hidden="true" className="text-[#81505a]">·</span>
            <a
              href={CONTACT.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#f3d36b] underline decoration-[#f3d36b]/40 underline-offset-4 transition-colors hover:text-[#f7de89]"
            >
              benedict.click
            </a>
          </div>
          <span>&copy; {currentYear} All rights reserved.</span>
        </div>
      </footer>

      {/* Mobile bottom thumb-zone navigation */}
      <MobileBottomNav activeSection={activeSection} onNavigate={navigateToSection} />

      {/* Interactive Case Study Sheet / Lightbox */}
      <ProjectSheet
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        currentPosition={activeIndex >= 0 ? activeIndex + 1 : 1}
        totalCount={activeList.length}
      />
    </div>
  );
}
