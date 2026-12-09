import { services } from '@/components/portfolio/data';
import { SectionHeading } from '@/components/portfolio/parts';
import {
    BarChart3,
    Bot,
    CalendarCheck,
    Code2,
    LayoutTemplate,
    ShieldCheck,
} from 'lucide-react';

const icons = [
    LayoutTemplate,
    Code2,
    CalendarCheck,
    BarChart3,
    Bot,
    ShieldCheck,
];

export function ServicesSection() {
    return (
        <section id="services" className="mt-28">
            <SectionHeading title="What I Do" />

            <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {services.map((s, i) => {
                    const Icon = icons[i];
                    return (
                        <article
                            key={s.title}
                            className="group relative border-t border-stone-200 pt-5 transition-colors duration-300 hover:border-brand-400 dark:border-stone-800 dark:hover:border-brand-500/60"
                        >
                            <div className="flex items-center gap-3">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-brand-500 transition-colors duration-300 group-hover:border-brand-300 group-hover:bg-brand-50 dark:border-stone-800 dark:bg-stone-900/60 dark:group-hover:border-brand-500/40 dark:group-hover:bg-brand-500/10">
                                    <Icon className="h-3.5 w-3.5" />
                                </span>
                                <span className="font-mono text-[11px] tracking-widest text-stone-400 dark:text-stone-600">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </div>

                            <p className="mt-4 text-[13px] uppercase tracking-wide text-stone-400 dark:text-stone-500">
                                {s.title}
                            </p>

                            <h3 className="mt-1 text-xl font-semibold tracking-tight text-stone-900 dark:text-white">
                                {s.lead}
                            </h3>

                            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                {s.description}
                            </p>

                            <p className="mt-3.5 font-mono text-[11px] tracking-wide text-stone-400 dark:text-stone-600">
                                {s.tags.join('  ·  ')}
                            </p>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
