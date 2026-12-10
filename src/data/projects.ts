/* Shared projects data for portfolio, homepage categories, and category pages */

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  link: string;
}

/* Category merge map: absorbs 3 single-project categories into larger ones */
const CATEGORY_MERGE: Record<string, string> = {
  "Travel": "Hospitality & Travel",
  "Hospitality": "Hospitality & Travel",
  "Psychology": "Health & Wellness",
  "Health & Fitness": "Health & Wellness",
  "Entertainment": "Creative & Media",
  "Creative Tools": "Creative & Media",
};

/* Raw project entries with original category names */
const RAW_PROJECTS: Project[] = [
  { id: 1, title: "Grind Me Fine", description: "Specialty coffee house with menu, reviews, and gallery", image: "/images/portfolio/grind-me-fine.jpg", category: "Hospitality", link: "https://grindme-fine.netlify.app/" },
  { id: 2, title: "Roastery Station", description: "Premium coffee brand with multi-location reviews", image: "/images/portfolio/roastery-station.jpg", category: "Hospitality", link: "https://roasterysta.netlify.app/" },
  { id: 3, title: "UNO Espresso", description: "Family cafe with Google reviews and online ordering", image: "/images/portfolio/uno-espresso.jpg", category: "Hospitality", link: "https://uno-espresso.netlify.app/" },
  { id: 4, title: "TumaCafe", description: "Restaurant site with menu and multi-platform ordering", image: "/images/portfolio/tumacafe.jpg", category: "Hospitality", link: "https://tumacaferest.netlify.app/" },
  { id: 5, title: "Lunar Beauty", description: "Premium ladies salon with booking via Fresha", image: "/images/portfolio/lunar-beauty.jpg", category: "Hospitality", link: "https://lunarbeauty-lounge.netlify.app/" },
  { id: 6, title: "Black Beared", description: "Gents salon with services, pricing, and reviews", image: "/images/portfolio/black-beared.jpg", category: "Hospitality", link: "https://black-beared.netlify.app/" },
  { id: 7, title: "Take My Trip", description: "Tour booking platform for safaris and city tours", image: "/images/portfolio/take-my-trip.jpg", category: "Travel", link: "https://take-mytrip.netlify.app/" },
  { id: 8, title: "Dubai Bikes", description: "Motorcycle dealership with test ride booking", image: "/images/portfolio/dubai-bikes.jpg", category: "Automotive", link: "https://dubaibikes.netlify.app/" },
  { id: 9, title: "Ibex Design", description: "Design agency showcasing brand and web services", image: "/images/portfolio/ibex-design.jpg", category: "Design Agency", link: "https://ibexdesign.netlify.app/" },
  { id: 10, title: "PDF Tools", description: "All-in-one browser-based PDF suite", image: "/images/portfolio/pdf-tools.jpg", category: "PDF Tools", link: "https://pdfs-tools.netlify.app/" },
  { id: 11, title: "PDF Merger", description: "Merge PDFs and images into a single document", image: "/images/portfolio/pdf-image-merger.jpg", category: "PDF Tools", link: "https://pdf-images-doc-merger.netlify.app/" },
  { id: 12, title: "SnapFormat", description: "Batch image converter for 10+ formats", image: "/images/portfolio/snapformat.jpg", category: "Utilities", link: "https://snapformat.org/" },
  { id: 13, title: "Files & Folders", description: "Batch rename, resize, and folder tree viewer", image: "/images/portfolio/files-folders.jpg", category: "Utilities", link: "https://filesfolders.netlify.app/" },
  { id: 14, title: "FavOG", description: "Favicon and Open Graph meta tag generator", image: "/images/portfolio/favog.jpg", category: "Utilities", link: "https://favog.netlify.app/" },
  { id: 15, title: "Image Resizer", description: "Free online image resizer and converter", image: "/images/portfolio/image-resizer.jpg", category: "Utilities", link: "https://image-conver.netlify.app/" },
  { id: 16, title: "Map Explorer", description: "Interactive map with data layers and discovery", image: "/images/portfolio/map-explorer.jpg", category: "Utilities", link: "https://mapexplorer.netlify.app/" },
  { id: 17, title: "VidEnc", description: "Client-side video encoder with H.264 support", image: "/images/portfolio/videnc.jpg", category: "Video Tools", link: "https://videnc.netlify.app/" },
  { id: 18, title: "VidCon", description: "E2E encrypted video communication platform", image: "/images/portfolio/vid-conn.jpg", category: "Video Tools", link: "https://vid-conn.netlify.app/" },
  { id: 19, title: "BatchMark", description: "Bulk watermark and resize studio for photos", image: "/images/portfolio/batchmark.jpg", category: "Creative Tools", link: "https://batchmark.netlify.app/" },
  { id: 20, title: "Memories in Motion", description: "Cinematic photo slideshow creator", image: "/images/portfolio/memories-in-motion.jpg", category: "Creative Tools", link: "https://album-slideshow.netlify.app/" },
  { id: 21, title: "Zenote", description: "Minimal note-taking workspace with nested folders", image: "/images/portfolio/zenote.jpg", category: "Productivity", link: "https://zenote-live.netlify.app/" },
  { id: 22, title: "Project Board", description: "Kanban-style task management workspace", image: "/images/portfolio/proj-manage.jpg", category: "Productivity", link: "https://proj-manage.netlify.app/" },
  { id: 23, title: "DFRE Unipoles", description: "Media campaigns tracking with analytics", image: "/images/portfolio/dfre-report.jpg", category: "Business Tools", link: "https://dfre-report.netlify.app/" },
  { id: 24, title: "Layouts Dashboard", description: "Digital display format management system", image: "/images/portfolio/layouts-dashboard.jpg", category: "Business Tools", link: "https://layouts-dashboard.netlify.app/" },
  { id: 25, title: "DM Gallery", description: "Airport digital media screen management", image: "/images/portfolio/dm-gallery.jpg", category: "Business Tools", link: "https://digital-media-gallery.netlify.app/" },
  { id: 26, title: "Vendor Gallery", description: "Digital signage screens for luxury brands", image: "/images/portfolio/vendor-lib.jpg", category: "Business Tools", link: "https://vendor-lib.netlify.app/" },
  { id: 27, title: "DDF Promo", description: "Real-time promo scheduling dashboard", image: "/images/portfolio/ddf-promo.jpg", category: "Business Tools", link: "https://ddf-promo-schedule.netlify.app/" },
  { id: 28, title: "Solarization", description: "Interactive 3D Solar System explorer", image: "/images/portfolio/solarization.jpg", category: "Education", link: "https://solarization.netlify.app/" },
  { id: 29, title: "Al-Qari", description: "Quran recitation and memorization app", image: "/images/portfolio/al-qari.jpg", category: "Education", link: "https://recitation-alqari.netlify.app/" },
  { id: 30, title: "Playback & Learn", description: "Video player with A/B loop and speed control", image: "/images/portfolio/playback-learn.jpg", category: "Education", link: "https://playbacks.netlify.app/" },
  { id: 31, title: "Track My Workout", description: "AI workout tracker with pose detection", image: "/images/portfolio/track-my-workout.jpg", category: "Health & Fitness", link: "https://track-my-workout.netlify.app/" },
  { id: 32, title: "UAE Gratuity", description: "End-of-service gratuity calculator for UAE", image: "/images/portfolio/uae-gratuity.jpg", category: "Finance", link: "https://my-gratuity.netlify.app/" },
  { id: 33, title: "StockPulse", description: "Global stock terminal with live market data", image: "/images/portfolio/stock-pulse.jpg", category: "Finance", link: "https://stock-pulse-app.netlify.app/" },
  { id: 34, title: "FalconCity", description: "Community service charges payment guide", image: "/images/portfolio/falconcity.jpg", category: "Real Estate", link: "https://falconcity.netlify.app/" },
  { id: 35, title: "Personality360", description: "Big Five personality assessment platform", image: "/images/portfolio/personality-app.jpg", category: "Psychology", link: "https://personalityapp.netlify.app/" },
  { id: 36, title: "Pacman", description: "Classic arcade game with ghost AI", image: "/images/portfolio/pacman.jpg", category: "Games", link: "https://pacmans.netlify.app/" },
  { id: 37, title: "Tic Tac Toe", description: "Multi-mode game with adaptive AI opponent", image: "/images/portfolio/tic-tac-toe.jpg", category: "Games", link: "https://khurram-tic-tac-toe.netlify.app/" },
  { id: 38, title: "N-Place", description: "Name, Place, Animal, Thing word game", image: "/images/portfolio/n-place.jpg", category: "Games", link: "https://n-place.netlify.app/" },
  { id: 39, title: "Flappy Bird", description: "Tap-to-fly clone with score tracking", image: "/images/portfolio/flappy-bird.jpg", category: "Games", link: "https://flappy-birrd.netlify.app/" },
  { id: 40, title: "FolderVault", description: "Browser-based local file backup tool", image: "/images/portfolio/foldervault.jpg", category: "Utilities", link: "https://drive-archive.netlify.app/" },
  { id: 41, title: "3D Chess", description: "Three.js chess with engine mode and camera views", image: "/images/portfolio/chess-3d.jpg", category: "Games", link: "https://chess-3d-chess.netlify.app/" },
  { id: 42, title: "KS Portfolio", description: "Creative Manager and Digital Strategist portfolio", image: "/images/portfolio/portfolio-khurram.jpg", category: "Design Agency", link: "https://portfolio-test-me1.netlify.app/" },
  { id: 43, title: "BBC FM Radio", description: "Interactive radio UI with multiple BBC channels", image: "/images/portfolio/bbc-fm.jpg", category: "Entertainment", link: "https://bbc-fm.netlify.app/" },
  { id: 44, title: "Discovery Monitor", description: "Healthcare market intelligence dashboard", image: "/images/portfolio/discovery-monitor.jpg", category: "Finance", link: "https://discovery-monitor.netlify.app/" },
  { id: 45, title: "Tarteel Hifz", description: "Quran memorization companion with progress tracking", image: "/images/portfolio/tarteel-hifz.jpg", category: "Education", link: "https://tarteel-hifz.netlify.app/" },
  { id: 46, title: "Rocket Web", description: "Conversion-focused web agency template", image: "/images/portfolio/rocketweb.jpg", category: "Templates", link: "https://rocketweb-vscode-cline-glm53free.netlify.app/" },
  { id: 47, title: "KH Estate", description: "Luxury real estate agency template", image: "/images/portfolio/estate-website.jpg", category: "Templates", link: "https://vscode-cline-test-estate-website.netlify.app/" },
  { id: 48, title: "Formula 1 Race", description: "3D Three.js car racing experience", image: "/images/portfolio/formula1.jpg", category: "Games", link: "https://formula1race.netlify.app/" },
  { id: 49, title: "Grand Prix", description: "Browser-based 3D racing with lap timing", image: "/images/portfolio/grandprix.jpg", category: "Games", link: "https://grandprix-race.netlify.app/" },
  { id: 50, title: "Snake AI", description: "Terminal snake with AI mode and hacker aesthetic", image: "/images/portfolio/snake-ai.jpg", category: "Games", link: "https://snake-z-dot-ai.netlify.app/" },
  { id: 51, title: "IronLog AI", description: "AI gym workout logger with Google AI Studio", image: "/images/portfolio/ironlog.jpg", category: "Health & Fitness", link: "https://ironlog-ai-studio.netlify.app/" },
  { id: 53, title: "Playland", description: "Kids arcade with 15 fun browser games", image: "/images/portfolio/playland.jpg", category: "Games", link: "https://baba-games.netlify.app/" },
  { id: 54, title: "Solitaire", description: "Classic card solitaire with Draw 1 and Draw 3", image: "/images/portfolio/solitaire.jpg", category: "Games", link: "https://baba-solitaire.netlify.app/" },
  { id: 55, title: "AppSphere", description: "Modern SaaS landing page template", image: "/images/portfolio/appsphere.jpg", category: "Templates", link: "https://app-sphere-app.netlify.app/" },
  { id: 56, title: "Utility Tools", description: "50+ free browser-based dev and productivity tools", image: "/images/portfolio/utility-tools.jpg", category: "Utilities", link: "https://utility-tools-free.netlify.app/" },
  { id: 57, title: "Dubi Developers", description: "Dubai property developer with 15 live projects", image: "/images/portfolio/dubi-developers.jpg", category: "Real Estate", link: "https://dubi-developers.netlify.app/" },
  { id: 58, title: "Pomodoro", description: "Focus timer with task queue and daily goals", image: "/images/portfolio/pomodoro.jpg", category: "Productivity", link: "https://po-modoro.netlify.app/" },
  { id: 59, title: "PomoFlow", description: "Minimal Pomodoro with Focus and Break modes", image: "/images/portfolio/pomoflow.jpg", category: "Productivity", link: "https://pomoflow-ticking.netlify.app/" },
  { id: 60, title: "TaskPad", description: "Minimal to-do list with drag-and-drop sorting", image: "/images/portfolio/taskpad.png", category: "Productivity", link: "https://taskpad-01.netlify.app/" },
  { id: 61, title: "Dialect Studio", description: "Spoken Arabic study tool with dialect comparison", image: "/images/portfolio/dialect-studio.png", category: "Education", link: "https://dialect-studio.netlify.app/" },
  { id: 62, title: "SVG Studio", description: "Pixel-to-vector path converter and editor", image: "/images/portfolio/svg-studio.png", category: "Creative Tools", link: "https://svg-studio-live.netlify.app/" },
  { id: 63, title: "Boxster 3D", description: "Interactive 3D CAD inspector for Porsche 718", image: "/images/portfolio/boxster-3d.png", category: "Automotive", link: "https://boxster-s.netlify.app/" },
  { id: 64, title: "Wadi Climb", description: "Bouldering gym in Al Quoz, Dubai", image: "/images/portfolio/wadi-climb.png", category: "Hospitality", link: "https://wadi-climb.netlify.app/" },
  { id: 65, title: "TaskFlow", description: "Project management dashboard with team boards", image: "/images/portfolio/taskflow.png", category: "Productivity", link: "https://taskflow-k.netlify.app/" },
  { id: 66, title: "BloodWorks Health", description: "AI blood report decoder and health insights", image: "/images/portfolio/bloodworks-health.png", category: "Health & Fitness", link: "https://bloodworks-health.netlify.app/" },
  { id: 67, title: "MarketCap", description: "Crypto and stock portfolio tracking dashboard", image: "/images/portfolio/marketcap.png", category: "Finance", link: "https://marketcap-zeroone.netlify.app/" },
  { id: 68, title: "Acre & Arch", description: "Luxury architectural design and renovation firm", image: "/images/portfolio/acre-arch.png", category: "Real Estate", link: "https://acre-arch.netlify.app/" },
  { id: 69, title: "Hush Timer", description: "Minimal daily focus and meditation timer", image: "/images/portfolio/hush-timer.png", category: "Productivity", link: "https://hush-timer.netlify.app/" },
  { id: 70, title: "Streakyear", description: "Year-view habit streak tracker with heatmap", image: "/images/portfolio/streakyear.png", category: "Productivity", link: "https://steakyear.netlify.app/" },
  { id: 71, title: "ELEVATE Fitness", description: "Gym chain across Dubai, Abu Dhabi and Sharjah", image: "/images/portfolio/elevate-fitness.png", category: "Health & Fitness", link: "https://elevate-fitnesss.netlify.app/" },
  { id: 72, title: "Live Stocks", description: "Real-time stock price tracker and watchlist", image: "/images/portfolio/live-stocks.png", category: "Finance", link: "https://stocks-main.netlify.app/" },
  { id: 73, title: "Aero Gym", description: "Personal workout tracker with exercise logging and body measurements", image: "/images/portfolio/aero-gym.png", category: "Health & Fitness", link: "https://aero-gym.netlify.app/" },
];

/* Apply category merges to produce the final projects array */
export const projects: Project[] = RAW_PROJECTS.map((p) => ({
  ...p,
  category: CATEGORY_MERGE[p.category] ?? p.category,
}));

/* Sorted unique category names */
export const categories: string[] = Array.from(
  new Set(projects.map((p) => p.category))
).sort((a, b) => a.localeCompare(b));

/* Category metadata: cover images and display order */
export interface CategoryMeta {
  name: string;
  slug: string;
  image: string;
  count: number;
}

/* Convert category name to URL slug */
export function getCategorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* Reverse lookup: slug back to category name */
export function getCategoryFromSlug(slug: string): string | undefined {
  return categories.find((c) => getCategorySlug(c) === slug);
}

/* Custom project display order for specific categories */
const CATEGORY_PROJECT_ORDER: Record<string, number[]> = {
  "Finance": [72, 33, 44, 67, 32],
  "Health & Wellness": [73, 71, 51, 31, 66, 35],
};

/* Get all projects for a category slug, respecting custom order when defined */
export function getCategoryProjects(slug: string): Project[] {
  const name = getCategoryFromSlug(slug);
  if (!name) return [];
  const catProjects = projects.filter((p) => p.category === name);
  const order = CATEGORY_PROJECT_ORDER[name];
  if (!order) return catProjects;
  return order
    .map((id) => catProjects.find((p) => p.id === id))
    .filter(Boolean) as Project[];
}

/* Cover images per category (Pexels stock photos) */
const CATEGORY_COVERS: Record<string, string> = {
  "Automotive": "/images/categories/automotive.jpg",
  "Business Tools": "/images/categories/business-tools.jpg",
  "Creative & Media": "/images/categories/creative-media.jpg",
  "Design Agency": "/images/categories/design-agency.jpg",
  "Education": "/images/categories/education.jpg",
  "Finance": "/images/categories/finance.jpg",
  "Games": "/images/categories/games.jpg",
  "Health & Wellness": "/images/categories/health-wellness.jpg",
  "Hospitality & Travel": "/images/categories/hospitality-travel.jpg",
  "PDF Tools": "/images/categories/pdf-tools.jpg",
  "Productivity": "/images/categories/productivity.jpg",
  "Real Estate": "/images/categories/real-estate.jpg",
  "Templates": "/images/categories/templates.jpg",
  "Utilities": "/images/categories/utilities.jpg",
  "Video Tools": "/images/categories/video-tools.jpg",
};

/* Homepage category display priority (lower = shown first) */
const CATEGORY_PRIORITY: Record<string, number> = {
  "Finance": 1,
  "Health & Wellness": 2,
};

/* Build full category metadata list: pinned categories first, then by project count */
export const categoryMetas: CategoryMeta[] = categories
  .map((name) => ({
    name,
    slug: getCategorySlug(name),
    image: CATEGORY_COVERS[name] ?? "/images/categories/default.jpg",
    count: projects.filter((p) => p.category === name).length,
  }))
  .sort((a, b) => {
    const pa = CATEGORY_PRIORITY[a.name] ?? 999;
    const pb = CATEGORY_PRIORITY[b.name] ?? 999;
    if (pa !== pb) return pa - pb;
    return b.count - a.count;
  });
