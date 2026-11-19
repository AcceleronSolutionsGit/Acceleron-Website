import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Enterprise SEO-compliant & fully accessible Breadcrumb navigation.
 * Standardized Schema.org/BreadcrumbList microdata for Google Rich Snippets.
 */
export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center overflow-x-auto no-scrollbar py-0.5 text-xs sm:text-[13px] ${className}`}
    >
      <ol
        className="flex items-center flex-nowrap sm:flex-wrap gap-1.5 sm:gap-2 min-w-0"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        {/* Root Home Item */}
        <li
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          className="inline-flex items-center shrink-0"
        >
          <Link
            to="/"
            itemProp="item"
            className="group inline-flex items-center gap-1.5 text-muted-foreground/75 hover:text-brand-red font-medium transition-colors"
          >
            <Home className="h-3.5 w-3.5 text-muted-foreground/60 group-hover:text-brand-red transition-colors shrink-0" />
            <span itemProp="name">Home</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>

        {/* Trail Items */}
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const position = index + 2;

          return (
            <li
              key={`${item.label}-${index}`}
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
              className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0"
            >
              <ChevronRight
                className="h-3.5 w-3.5 text-muted-foreground/40 shrink-0"
                aria-hidden="true"
              />
              {item.href && !isLast ? (
                <Link
                  to={item.href as any}
                  itemProp="item"
                  className="text-muted-foreground/75 hover:text-brand-red font-medium transition-colors whitespace-nowrap"
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span
                  itemProp="name"
                  aria-current={isLast ? "page" : undefined}
                  className={`whitespace-nowrap ${
                    isLast
                      ? "text-foreground font-semibold truncate max-w-[260px] sm:max-w-none"
                      : "text-muted-foreground/75 font-medium"
                  }`}
                >
                  {item.label}
                </span>
              )}
              <meta itemProp="position" content={String(position)} />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Standardized Breadcrumb Bar Container.
 * Sits cleanly across the full viewport width with standard responsive padding.
 */
export function BreadcrumbBar({
  items,
  className = "",
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <div
      className={`w-full border-b border-border/70 bg-background/95 dark:bg-card/50 py-2.5 sm:py-3 backdrop-blur-md ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={items} />
      </div>
    </div>
  );
}
