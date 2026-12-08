const fs = require('fs');
const path = require('path');

// Domain configuration (canonical www host per SEO audit; overrideable via SITE_URL)
const BASE_URL = (process.env.SITE_URL || 'https://www.acceleronsolutions.io').replace(/\/+$/, '');
const TODAY = new Date().toISOString().split('T')[0];

// Static core routes with priorities and change frequencies
const staticRoutes = [
  // Homepage
  { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: TODAY },

  // Core Sections
  { path: '/service-category', priority: '0.9', changefreq: 'weekly', lastmod: TODAY },
  { path: '/products', priority: '0.9', changefreq: 'weekly', lastmod: TODAY },
  { path: '/industries', priority: '0.9', changefreq: 'weekly', lastmod: TODAY },
  { path: '/about', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { path: '/contact', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { path: '/careers', priority: '0.8', changefreq: 'weekly', lastmod: TODAY },
  { path: '/blog', priority: '0.8', changefreq: 'weekly', lastmod: TODAY },
  { path: '/clients', priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { path: '/partners', priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { path: '/team', priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { path: '/news', priority: '0.7', changefreq: 'weekly', lastmod: TODAY },
  { path: '/events', priority: '0.7', changefreq: 'weekly', lastmod: TODAY },
  { path: '/csr', priority: '0.6', changefreq: 'monthly', lastmod: TODAY },
  { path: '/gallery', priority: '0.6', changefreq: 'monthly', lastmod: TODAY },
  { path: '/privacy-policy', priority: '0.5', changefreq: 'yearly', lastmod: TODAY },

  // Service Category Hubs
  { path: '/service-category/sap', priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
  { path: '/service-category/zoho', priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
  { path: '/service-category/manageengine', priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
  { path: '/service-category/software-development', priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
  { path: '/service-category/it-infrastructure', priority: '0.85', changefreq: 'weekly', lastmod: TODAY },
];

// Discover all Product hubs and detail routes from src/routes/products/
const productsDir = path.join(__dirname, 'src/routes/products');
const productRoutes = fs.existsSync(productsDir)
  ? fs
      .readdirSync(productsDir)
      .filter((f) => f.endsWith('.tsx') && f !== 'index.tsx')
      .sort()
      .map((f) => ({
        path: `/products/${f.replace(/\.tsx$/, '')}`,
        priority: '0.8',
        changefreq: 'weekly',
        lastmod: TODAY,
      }))
  : [];

// Discover all Industry routes from src/routes/industries/
const industriesDir = path.join(__dirname, 'src/routes/industries');
const industryRoutes = fs.existsSync(industriesDir)
  ? fs
      .readdirSync(industriesDir)
      .filter((f) => f.endsWith('.tsx') && f !== 'index.tsx')
      .sort()
      .map((f) => ({
        path: `/industries/${f.replace(/\.tsx$/, '')}`,
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: TODAY,
      }))
  : [];

// Extract dynamic sub-services from servicesData.ts (resilient regardless of property order like `badge`)
const servicesFilePath = path.join(__dirname, 'src/data/servicesData.ts');
const dynamicServiceRoutes = [];

if (fs.existsSync(servicesFilePath)) {
  const servicesContent = fs.readFileSync(servicesFilePath, 'utf8');
  const regex = /^\s*slug:\s*"([^"]+)"[\s\S]{0,600}?categorySlug:\s*"([^"]+)"/gm;
  let match;
  while ((match = regex.exec(servicesContent)) !== null) {
    dynamicServiceRoutes.push({
      path: `/service-category/${match[2]}/${match[1]}`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: TODAY,
    });
  }
}

// Extract blog posts from blogData.ts
const blogFilePath = path.join(__dirname, 'src/data/blogData.ts');
const dynamicBlogRoutes = [];

if (fs.existsSync(blogFilePath)) {
  const blogContent = fs.readFileSync(blogFilePath, 'utf8');
  const regex = /slug:\s*"([^"]+)"/g;
  let match;
  while ((match = regex.exec(blogContent)) !== null) {
    dynamicBlogRoutes.push({
      path: `/blog/${match[1]}`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: TODAY,
    });
  }
}

// Combine all routes and ensure uniqueness
const allRoutes = [
  ...staticRoutes,
  ...productRoutes,
  ...industryRoutes,
  ...dynamicServiceRoutes,
  ...dynamicBlogRoutes,
];
const seen = new Set();
const uniqueRoutes = allRoutes.filter((item) => {
  if (seen.has(item.path)) return false;
  seen.add(item.path);
  return true;
});

// Build XML string
const xmlEntries = uniqueRoutes
  .map((route) => {
    const loc = route.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${route.path}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${xmlEntries}
</urlset>
`;

const sitemapOutputPath = path.join(__dirname, 'public/sitemap.xml');
fs.writeFileSync(sitemapOutputPath, sitemapXml, 'utf8');
console.log(`Successfully generated sitemap.xml with ${uniqueRoutes.length} URLs at ${sitemapOutputPath}`);

// Update robots.txt
const robotsTxt = `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /login
Disallow: /webinar-admin
Disallow: /popup

# Sitemap location
Sitemap: ${BASE_URL}/sitemap.xml
`;

const robotsOutputPath = path.join(__dirname, 'public/robots.txt');
fs.writeFileSync(robotsOutputPath, robotsTxt, 'utf8');
console.log(`Successfully generated robots.txt at ${robotsOutputPath}`);
