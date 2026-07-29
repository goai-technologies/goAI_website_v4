import { useLocation, useNavigate } from "react-router-dom";
import { BRAND, FOOTER_SITEMAP_GROUPS } from "../data/content";
import { APP_ON_DEMAND_ID, APP_ON_DEMAND_PATH, homeSectionHref } from "../lib/navigation";
import { GoAILogo } from "./GoAILogo";

interface FooterProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Footer({ activeSection, onNavigate }: FooterProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const handleNavigate = (id: string) => {
    if (id === APP_ON_DEMAND_ID) {
      navigate(APP_ON_DEMAND_PATH);
      return;
    }
    if (!isHome) {
      navigate(homeSectionHref(id));
      return;
    }
    onNavigate(id);
  };

  return (
    <footer className="border-t border-gray-100 bg-gray-900 px-6 py-8 text-gray-400 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex shrink-0 flex-col items-center lg:items-start">
            <GoAILogo className="h-8 w-auto" />
            <p className="mt-2 text-sm">{BRAND.tagline}</p>
          </div>

          <nav
            aria-label="Sitemap"
            className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:w-auto lg:grid-cols-4 lg:gap-10"
          >
            {FOOTER_SITEMAP_GROUPS.map((group) => (
              <div key={group.heading} className="flex flex-col">
                <h3 className="border-b border-gray-600 pb-2 font-heading text-xs font-semibold tracking-widest text-gray-300 uppercase">
                  {group.heading}
                </h3>
                <ul className="mt-3 space-y-1">
                  {group.items.map((item, i) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={`${group.heading}-${item.id}-${item.label}-${i}`}>
                        <button
                          type="button"
                          onClick={() => handleNavigate(item.id)}
                          className={`rounded-md py-0.5 text-sm transition-colors duration-200 ${
                            isActive
                              ? "text-accent"
                              : "text-gray-400 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-6 border-t border-gray-800 pt-6 text-center text-sm lg:text-left">
          &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
