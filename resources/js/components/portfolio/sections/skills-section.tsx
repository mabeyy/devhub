import { skills } from '@/components/portfolio/data';
import { SectionHeading } from '@/components/portfolio/parts';
import { TechIcon } from '@/components/portfolio/tech-icons';
import { cn } from '@/lib/utils';
import { LayoutGrid, SquareStack } from 'lucide-react';
import { useMemo, useState, type CSSProperties } from 'react';

type ViewId = 'marquee' | 'categorize';

const views: { id: ViewId; label: string; Icon: typeof LayoutGrid }[] = [
    { id: 'marquee', label: 'Marquee', Icon: SquareStack },
    { id: 'categorize', label: 'Categorize', Icon: LayoutGrid },
];

function TechChip({ name }: { name: string }) {
    return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900/50 dark:text-stone-200 dark:hover:border-stone-700 dark:hover:bg-stone-900">
            <TechIcon name={name} />
            {name}
        </span>
    );
}

function MarqueeView() {
    const rows = useMemo(() => {
        const all = Array.from(new Set(Object.values(skills).flat()));
        const chunks: string[][] = [[], [], []];
        all.forEach((item, i) => chunks[i % 3].push(item));
        return chunks;
    }, []);

    return (
        <div className="group/marquee flex flex-col gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            {rows.map((row, i) => (
                <div key={i} className="flex overflow-hidden">
                    <div
                        className={cn(
                            'flex shrink-0 animate-marquee gap-2.5 pr-2.5 group-hover/marquee:[animation-play-state:paused]',
                            i % 2 === 1 && '[animation-direction:reverse]',
                        )}
                        style={
                            {
                                '--marquee-duration': `${44 + i * 8}s`,
                            } as CSSProperties
                        }
                    >
                        {[...row, ...row, ...row, ...row].map((name, j) => (
                            <TechChip key={`${name}-${j}`} name={name} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function CategorizeView() {
    return (
        <div className="flex flex-col gap-8">
            {Object.entries(skills).map(([group, items]) => (
                <div key={group}>
                    <div className="flex items-center gap-4">
                        <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
                        <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-stone-400 dark:text-stone-500">
                            {group}
                        </h3>
                        <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
                    </div>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {items.map((item) => (
                            <TechChip key={item} name={item} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export function SkillsSection() {
    const [view, setView] = useState<ViewId>('marquee');

    return (
        <section id="skills" className="mt-28">
            <SectionHeading title="Technologies" />

            <div className="mt-6 flex justify-center">
                <div
                    role="tablist"
                    aria-label="Technology display"
                    className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-800 dark:bg-stone-900/50"
                >
                    {views.map(({ id, label, Icon }) => {
                        const isActive = view === id;
                        return (
                            <button
                                key={id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setView(id)}
                                className={cn(
                                    'flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition',
                                    isActive
                                        ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-300 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/30'
                                        : 'text-stone-400 hover:text-stone-700 dark:text-stone-500 dark:hover:text-stone-200',
                                )}
                            >
                                <Icon className="h-3.5 w-3.5" />
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-10">
                {view === 'marquee' ? <MarqueeView /> : <CategorizeView />}
            </div>
        </section>
    );
}
