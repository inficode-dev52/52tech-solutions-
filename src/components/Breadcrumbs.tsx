import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbNode {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbNode[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
        <li>
          <Link to="/" className="hover:text-ink transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={item.label}>
            <li aria-hidden="true" className="text-zinc-400">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              {item.to && idx < items.length - 1 ? (
                <Link to={item.to} className="hover:text-ink transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-ink font-medium">{item.label}</span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}
