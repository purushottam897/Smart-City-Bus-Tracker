import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export default function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-brand-600">Vijayawada Transit OS</p>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-ink md:text-[40px] md:leading-tight">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}
