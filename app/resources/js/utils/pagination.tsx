


const INITIAL_PAGES_COUNT = 10; 
const MIDDLE_PAGES_COUNT = 5;   
const SIBLING_PAGES_COUNT = 1;  

export type PaginationItem = number | '...';

export interface PaginationConfig {
    initialPagesCount?: number;
    middlePagesCount?: number;
    siblingPagesCount?: number;
}

const DEFAULT_CONFIG: Required<PaginationConfig> = {
    initialPagesCount: INITIAL_PAGES_COUNT,
    middlePagesCount: MIDDLE_PAGES_COUNT,
    siblingPagesCount: SIBLING_PAGES_COUNT,
};


export const getPaginationRange = (
    currentPage: number,
    totalPages: number,
    config: PaginationConfig = {}
): PaginationItem[] => {
    const { initialPagesCount, middlePagesCount, siblingPagesCount } = {
        ...DEFAULT_CONFIG,
        ...config,
    };

   
    if (totalPages <= 0) {
        return [];

    }

    if (totalPages === 1) {
        return [1];
    }


   
    if (totalPages <= initialPagesCount) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const range: PaginationItem[] = [];

  
    if (currentPage <= initialPagesCount) {
        for (let i = 1; i <= initialPagesCount; i++) {
            range.push(i);
        }

        range.push('...');
        range.push(totalPages);
    // eslint-disable-next-line @stylistic/brace-style
    }
   
    else if (currentPage >= totalPages - initialPagesCount + 1) {
        range.push(1);
        range.push('...');

        for (let i = totalPages - initialPagesCount + 1; i <= totalPages; i++) {
            range.push(i);
        }
    } else {
        for (let i = 1; i <= middlePagesCount; i++) {
            range.push(i);
        }

        range.push('...');

        for (let i = currentPage - siblingPagesCount; i <= currentPage + siblingPagesCount; i++) {
            range.push(i);
        }

        range.push('...');
        range.push(totalPages);
    }

    return range;
};


export const isEllipsis = (item: PaginationItem): item is '...' => {
    return item === '...';
};


export const clampPage = (page: number, totalPages: number): number => {
    return Math.max(1, Math.min(page, totalPages));
};