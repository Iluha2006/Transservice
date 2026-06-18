import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    currentPage: number;
    lastPage: number;
    getPageHref?: (page: number) => string;
    onPageChange?: (page: number) => void;
}

function buildPages(current: number, last: number): (number | 'dots')[] {
    const pages: (number | 'dots')[] = [];
    const start = Math.max(1, current - 2);
    const end = Math.min(last, current + 2);

    if (start > 1) {
        pages.push(1);

        if (start > 2) {
            pages.push('dots');
        }
    }

    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    if (end < last) {
        if (end < last - 1) {
            pages.push('dots');
        }

        pages.push(last);
    }

    return pages;
}

function buttonBase(disabled: boolean, active: boolean): string {
    if (active) {
        return 'inline-flex items-center justify-center size-9 rounded-md text-sm font-medium bg-ts-brand-blue text-white';
    }

    if (disabled) {
        return 'inline-flex items-center justify-center size-9 rounded-md text-sm text-ts-text-secondary opacity-50 pointer-events-none';
    }

    return 'inline-flex items-center justify-center size-9 rounded-md text-sm text-ts-text-primary transition-colors hover:bg-ts-bg-gray';
}

export function Pagination({ currentPage, lastPage, getPageHref, onPageChange }: PaginationProps) {
    if (lastPage <= 1) {
        return null;
    }

    const pages = buildPages(currentPage, lastPage);
    const isLink = !!getPageHref;
    const getHref = getPageHref ?? (() => '#');

    const handleClick = (page: number) => {
        if (onPageChange && page >= 1 && page <= lastPage && page !== currentPage) {
            onPageChange(page);
        }
    };

    const renderPage = (page: number) => {
        if (isLink) {
            return (
                <Link
                    key={page}
                    href={getHref(page)}
                    preserveScroll
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={buttonBase(false, page === currentPage)}
                >
                    {page}
                </Link>
            );
        }

        return (
            <button
                key={page}
                onClick={() => handleClick(page)}
                disabled={page === currentPage}
                aria-current={page === currentPage ? 'page' : undefined}
                className={buttonBase(false, page === currentPage)}
            >
                {page}
            </button>
        );
    };

    return (
        <nav className="flex items-center justify-center gap-1" aria-label="Пагинация">
            {isLink ? (
                <Link
                    href={getHref(currentPage - 1)}
                    preserveScroll
                    aria-label="Предыдущая страница"
                    className={buttonBase(currentPage === 1, false)}
                >
                    <ChevronLeft className="size-4" />
                </Link>
            ) : (
                <button
                    onClick={() => handleClick(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Предыдущая страница"
                    className={buttonBase(currentPage === 1, false)}
                >
                    <ChevronLeft className="size-4" />
                </button>
            )}

            {pages.map((item, i) =>
                item === 'dots' ? (
                    <span
                        key={`dots-${i}`}
                        className="inline-flex items-center justify-center size-9 rounded-md text-sm text-ts-text-secondary"
                    >
                        &hellip;
                    </span>
                ) : (
                    renderPage(item)
                ),
            )}

            {isLink ? (
                <Link
                    href={getHref(currentPage + 1)}
                    preserveScroll
                    aria-label="Следующая страница"
                    className={buttonBase(currentPage === lastPage, false)}
                >
                    <ChevronRight className="size-4" />
                </Link>
            ) : (
                <button
                    onClick={() => handleClick(currentPage + 1)}
                    disabled={currentPage === lastPage}
                    aria-label="Следующая страница"
                    className={buttonBase(currentPage === lastPage, false)}
                >
                    <ChevronRight className="size-4" />
                </button>
            )}
        </nav>
    );
}
