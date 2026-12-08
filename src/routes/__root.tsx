import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  Link,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Signal lost</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has drifted away.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn btn-primary btn-md">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. You can try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn btn-primary btn-md"
          >
            Try again
          </button>
          <Link to="/" className="btn btn-secondary btn-md">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Acceleron Solutions | SAP, AI & Enterprise IT Services" },
      { name: "description", content: "Acceleron Solutions, part of the Gainwell Group, delivers SAP consulting, Zoho solutions, custom software, AI and enterprise IT services." },
      { name: "author", content: "Acceleron Solutions" },
      { property: "og:site_name", content: "Acceleron Solutions" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: "Acceleron Solutions | SAP, AI & Enterprise IT Services" },
      { property: "og:description", content: "Acceleron Solutions, part of the Gainwell Group, delivers SAP consulting, Zoho solutions, custom software, AI and enterprise IT services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/Acceleron_Short_Logo.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap",
      },

    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-BWP315WPPP"
          data-cfasync="false"
          data-wpfc-render="false"
          type="text/javascript"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-BWP315WPPP');`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function (w, d, s, u) {
            w.gbwawc = {
                url: u,
                options: {
                    waId: "913335346222",
                    siteName: "Acceleron Solutions ",
                    siteTag: "Usually reply in 4 minutes",
                    siteLogo: "https://files.gallabox.com/6a420577277f34d25cb5826a/7f4f43d9-9d3a-4a97-8c6b-277a2bf68097-AcceleronDigitalfaviconRGBbluebackground.jpg",
                    widgetPosition: "RIGHT",
                    welcomeMessage: "Welcome to Acceleron Solutions !",
                    brandColor: "#25D366",
                    messageText: "How can we assist you today?",
                    replyOptions: ['Talk to an Expert','Request a Consultation','Request a Callback'],
                    version: "v1",
                    widgetPositionMarginX: 12,
                    widgetPositionMarginY: 12,
                },
            };
            var h = d.getElementsByTagName(s)[0],
                j = d.createElement(s);
            j.async = true;
            j.src = u + "/whatsapp-widget.min.js?_=" + "2026-08-13 15";
            h.parentNode.insertBefore(j, h);
        })(window, document, "script", "https://waw.gallabox.com");`,
          }}
        />
      </body>
    </html>
  );
}


import { Toaster } from "sonner";
import { useLocation } from "@tanstack/react-router";
import { ScrollToTop } from "../components/ui/ScrollToTop";
import { StickyContactCTA } from "../components/ui/StickyContactCTA";
import { WebinarPopup } from "../components/ui/WebinarPopup";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const isAuthOrAdmin = location.pathname.startsWith('/login') || location.pathname.startsWith('/admin');

  return (
    <QueryClientProvider client={queryClient}>
      {isAuthOrAdmin && (
        <style>{`#gbwawc, #gbwawc-container, [id*="gbwawc"], [class*="gbwawc"], div[style*="waw.gallabox.com"], iframe[src*="gallabox"] { display: none !important; }`}</style>
      )}
      {!isAuthOrAdmin && <Nav />}
      <Outlet />
      {!isAuthOrAdmin && <Footer />}
      {!isAuthOrAdmin && <StickyContactCTA />}
      {!isAuthOrAdmin && <ScrollToTop />}
      {!isAuthOrAdmin && <WebinarPopup />}
      <Toaster position="top-right" theme="system" />
    </QueryClientProvider>
  );
}
