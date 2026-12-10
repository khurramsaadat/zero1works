import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  categoryMetas,
  getCategoryFromSlug,
  getCategoryProjects,
  getCategorySlug,
  categories,
} from "@/data/projects";

/* Pre-render one page per merged category at build time */
export function generateStaticParams() {
  return categories.map((name) => ({ category: getCategorySlug(name) }));
}

/* Dynamic metadata for SEO */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const name = getCategoryFromSlug(slug);
  if (!name) return { title: "Category Not Found" };
  return {
    title: `${name} Projects | Zero One Works`,
    description: `Browse our ${name.toLowerCase()} projects. Every site is live and linked.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const categoryName = getCategoryFromSlug(slug);
  if (!categoryName) notFound();

  const categoryProjects = getCategoryProjects(slug);
  const meta = categoryMetas.find((c) => c.slug === slug);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero banner with category cover image */}
      <section className="pt-16 pb-8 relative overflow-hidden min-h-[260px]">
        <div className="absolute inset-0 bg-gray-950" />
        {meta?.image && (
          <Image
            src={meta.image}
            alt={categoryName}
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/60 to-gray-950/40" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="mb-4">
            <Breadcrumbs variant="hero" lastLabel={categoryName} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-3">
              {categoryProjects.length} {categoryProjects.length === 1 ? "Project" : "Projects"}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {categoryName}
            </h1>
            <p className="text-base text-gray-400 max-w-2xl mx-auto">
              Every project below is live. Click any card to visit the site.
            </p>
          </div>
        </div>
      </section>

      {/* Project grid */}
      <section className="py-10 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            {categoryProjects.map((project, index) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5"
                aria-label={`${project.title} - ${project.description}. Opens in new tab.`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} - project screenshot`}
                    width={800}
                    height={520}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={index < 4}
                    loading={index < 4 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Category pill */}
                  <div className="absolute bottom-2 left-2">
                    <span className="inline-block px-2.5 py-1 bg-gray-900/80 backdrop-blur-sm text-white text-[10px] font-medium rounded-full tracking-wide uppercase">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                      <svg className="w-3.5 h-3.5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      <span className="text-xs font-medium text-gray-900">View Live Site</span>
                    </div>
                  </div>
                </div>

                {/* Card footer */}
                <div className="px-3 py-2.5">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                    {project.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Back to portfolio link */}
          <div className="text-center pt-4">
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to All Projects
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
