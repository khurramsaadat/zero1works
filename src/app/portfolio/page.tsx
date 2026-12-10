"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { heroImages } from "@/components/illustrations/HeroIllustrations";
import { projects as sharedProjects, categories as sharedCategories } from "@/data/projects";

/* Skeleton card shown while images are loading */
function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 animate-pulse">
      <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-800" />
      <div className="px-3 py-2.5 space-y-1.5">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
        <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-full" />
      </div>
    </div>
  );
}

function PortfolioCoverImage({
  src,
  alt,
  title,
  index,
}: {
  src: string;
  alt: string;
  title: string;
  index: number;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
        <div className="text-center text-white p-3">
          <div className="text-sm font-semibold">{title}</div>
        </div>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={`${alt} - project screenshot`}
      width={800}
      height={520}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      priority={index < 4}
      loading={index < 4 ? "eager" : "lazy"}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      onError={() => setFailed(true)}
    />
  );
}

type SortOption = "newest" | "az" | "category";

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const gridRef = useRef<HTMLDivElement>(null);
  const projectsPerPage = 20;

  /* Projects and categories from shared data source */
  const projects = sharedProjects;


  /* imagesLoaded is always true (skeleton removed to avoid set-state-in-effect) */
  const imagesLoaded = true;

  const categories = ["All", ...sharedCategories];

  /* Search filter */
  const searchFiltered = search.trim()
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
      )
    : projects;

  /* Category filter */
  const categoryFiltered = filter === "All" ? searchFiltered : searchFiltered.filter((p) => p.category === filter);

  /* Sort */
  const sorted = [...categoryFiltered].sort((a, b) => {
    if (sort === "az") return a.title.localeCompare(b.title);
    if (sort === "category") return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
    return b.id - a.id; // newest first (highest ID)
  });

  const totalPages = Math.ceil(sorted.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const endIndex = startIndex + projectsPerPage;
  const currentProjects = sorted.slice(startIndex, endIndex);

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero - mesh gradient with SVG illustration */}
      <section className="pt-16 pb-8 relative overflow-hidden min-h-[260px]">
        <div className="absolute inset-0 bg-gray-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_50%,rgba(78,78,96,0.12),transparent)]" />
        <div className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none" style={{ backgroundImage: `url('${heroImages.portfolio}')` }} />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="mb-4">
            <Breadcrumbs variant="hero" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-3">
              {sorted.length} Projects
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Work</h1>
            <p className="text-base text-gray-400 max-w-2xl mx-auto mb-6">
              Real projects across {categories.length - 1} industries. Every card links to a live site.
            </p>

            {/* Search bar */}
            <div className="max-w-md mx-auto mb-6">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all"
                  aria-label="Search portfolio projects"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => { setSearch(""); setCurrentPage(1); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    aria-label="Clear search"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {categories.map((category) => {
                const count = category === "All" ? projects.length : projects.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    onClick={() => handleFilterChange(category)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      filter === category
                        ? "bg-white text-gray-900 shadow-sm"
                        : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
                    }`}
                  >
                    {category}
                    <span className={`ml-1.5 ${filter === category ? "text-gray-500" : "text-gray-600"}`}>{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Sort */}
            <div className="flex justify-center">
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value as SortOption); setCurrentPage(1); }}
                className="bg-white/5 border border-white/10 rounded-full text-xs text-gray-400 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
                aria-label="Sort projects"
              >
                <option value="newest">Newest First</option>
                <option value="az">A - Z</option>
                <option value="category">By Category</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section id="main-content" className="py-10 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {sorted.length === 0 ? 0 : startIndex + 1}-{Math.min(endIndex, sorted.length)} of {sorted.length}
              {filter !== "All" && ` in ${filter}`}
              {search && ` matching "${search}"`}
            </p>
          </div>

          {/* Skeleton or real grid */}
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            {!imagesLoaded
              ? Array.from({ length: Math.min(projectsPerPage, sorted.length) }).map((_, i) => <SkeletonCard key={i} />)
              : currentProjects.map((project, index) => (
                  <a
                    key={project.id}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5"
                    aria-label={`${project.title} - ${project.description}. Opens in new tab.`}
                  >
                    {/* Image - ~80% of card */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {project.image ? (
                        <PortfolioCoverImage src={project.image} alt={project.title} title={project.title} index={index} />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                          <span className="text-sm text-white font-medium">{project.title}</span>
                        </div>
                      )}

                      {/* Category pill on image */}
                      <div className="absolute bottom-2 left-2">
                        <span className="inline-block px-2.5 py-1 bg-gray-900/80 backdrop-blur-sm text-white text-[10px] font-medium rounded-full tracking-wide uppercase">
                          {project.category}
                        </span>
                      </div>

                      {/* Hover overlay with "View Live Site" tooltip */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                          <svg className="w-3.5 h-3.5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          <span className="text-xs font-medium text-gray-900">View Live Site</span>
                        </div>
                      </div>
                    </div>

                    {/* Slim footer */}
                    <div className="px-3 py-2.5">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{project.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{project.description}</p>
                    </div>
                  </a>
                ))}
          </div>

          {/* No results */}
          {sorted.length === 0 && imagesLoaded && (
            <div className="text-center py-16">
              <p className="text-gray-500 dark:text-gray-400 mb-2">No projects found</p>
              <button
                type="button"
                onClick={() => { setSearch(""); setFilter("All"); setCurrentPage(1); }}
                className="text-sm text-gray-700 dark:text-gray-300 underline hover:no-underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="h-8 px-3 text-xs">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                <span className="hidden sm:inline">Prev</span>
              </Button>
              <div className="hidden sm:flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`h-8 w-8 rounded-lg text-xs font-medium transition-colors ${
                      currentPage === page
                        ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                    aria-label={`Page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <div className="sm:hidden text-xs text-gray-500 px-3">{currentPage} / {totalPages}</div>
              <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="h-8 px-3 text-xs">
                <span className="hidden sm:inline">Next</span>
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
