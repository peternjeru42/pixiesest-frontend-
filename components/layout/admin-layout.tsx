import * as React from 'react';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';
import { cn } from '@/lib/utils';

type AdminLayoutSearch = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function AdminLayout({
  crumbs,
  children,
  search,
  mainClassName,
}: {
  crumbs: { label: string; href?: string }[];
  children: React.ReactNode;
  search?: AdminLayoutSearch;
  mainClassName?: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[224px_1fr] min-h-screen">
      <Sidebar/>
      <main className={cn('min-w-0', mainClassName)}>
        <Topbar crumbs={crumbs} search={search}/>
        {children}
      </main>
    </div>
  );
}
