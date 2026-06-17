import {Head, usePage} from '@inertiajs/react';
import type {ReactNode} from 'react';
import {Footer} from '@/components/Footer';
import {Header} from '@/components/Header';

interface DocumentLayoutProps {
    title: string;
    description?: string;
    lastUpdated?: string;
    children: ReactNode;
}

export function DocumentLayout({title, description, lastUpdated, children}: DocumentLayoutProps) {
    const {name} = usePage().props;

    return (
        <>
            <Head title={`${title} — ${name}`}>
                {description && <meta name="description" content={description}/>}
                <meta property="og:title" content={`${title} — ${name}`}/>
                {description && <meta property="og:description" content={description}/>}
                <meta property="og:type" content="website"/>
            </Head>

            <div className="min-h-screen flex flex-col bg-ts-bg-white">
                <Header/>

                <main className="flex-1 bg-ts-bg-gray py-10 md:py-16">
                    <div className="max-w-4xl mx-auto px-2 sm:px-3 lg:px-4">
                        <div className="mb-10 pb-8 border-b border-ts-border-input">
                            <h1 className="text-3xl md:text-4xl font-semibold text-ts-text-primary leading-tight mb-3">
                                {title}
                            </h1>
                            {lastUpdated && (
                                <p className="text-sm text-ts-text-secondary">
                                    Последнее обновление: {lastUpdated}
                                </p>
                            )}
                        </div>

                        <div className="bg-ts-bg-white rounded-lg border border-ts-border-input p-8 md:p-12">
                            {children}
                        </div>
                    </div>
                </main>

                <Footer/>
            </div>
        </>
    );
}

/** Section heading (numbered chapters / major sections) */
export function DocSection({children}: { children: ReactNode }) {
    return (
        <section className="mb-10 last:mb-0">
            {children}
        </section>
    );
}

/** H2 — chapter title */
export function DocH2({children}: { children: ReactNode }) {
    return (
        <h2 className="text-2xl font-semibold text-ts-text-primary mt-10 mb-4 first:mt-0 pb-2 border-b border-ts-border-input/60">
            {children}
        </h2>
    );
}

/** H3 — sub-section */
export function DocH3({children}: { children: ReactNode }) {
    return (
        <h3 className="text-base font-semibold text-ts-text-primary mt-6 mb-3">
            {children}
        </h3>
    );
}

/** Regular paragraph */
export function DocP({children}: { children: ReactNode }) {
    return (
        <p className="text-base text-ts-text-primary/85 leading-relaxed mb-4 last:mb-0">
            {children}
        </p>
    );
}

/** Bulleted list */
export function DocUl({children}: { children: ReactNode }) {
    return (
        <ul className="space-y-1.5 mb-4 ml-5 last:mb-0">
            {children}
        </ul>
    );
}

/** List item */
export function DocLi({children}: { children: ReactNode }) {
    return (
        <li className="text-ts-text-primary/85 leading-relaxed list-disc list-outside pl-1">
            {children}
        </li>
    );
}

/** Definition term row */
export function DocDt({term, children}: { term: string; children: ReactNode }) {
    return (
        <div className="mb-4 last:mb-0">
            <span className="font-semibold text-ts-text-primary">{term}</span>
            <span className="text-ts-text-primary/85"> — {children}</span>
        </div>
    );
}

/** Definitions block */
export function DocDefinitions({children}: { children: ReactNode }) {
    return (
        <div className="bg-ts-bg-gray/60 rounded-lg p-6 mb-6 border border-ts-border-input/60 last:mb-0">
            {children}
        </div>
    );
}

/** Numbered clause (e.g., 1.1., 2.3.) */
export function DocClause({num, children}: { num: string; children: ReactNode }) {
    return (
        <div className="flex gap-3 mb-3 last:mb-0">
            <span className="font-medium text-ts-brand-blue shrink-0 min-w-[2.5rem] text-sm pt-0.5">{num}</span>
            <div className="text-ts-text-primary/85 leading-relaxed text-sm flex-1">{children}</div>
        </div>
    );
}

/** Info / highlight box */
export function DocNote({children}: { children: ReactNode }) {
    return (
        <div
            className="border-l-4 border-ts-brand-blue/60 bg-ts-brand-blue/5 rounded-r-lg px-5 py-4 mb-5 text-sm text-ts-text-primary/85 leading-relaxed last:mb-0">
            {children}
        </div>
    );
}
