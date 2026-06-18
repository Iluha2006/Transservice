const colClasses = ['w-[140px]', '', '', 'w-[110px]', 'w-[70px]', 'w-[130px]'];

export function GridSkeleton() {
    return (
        <>
            <div className="hidden lg:block rounded-lg border border-ts-border-input overflow-x-auto motion-safe:animate-pulse">
                <table className="w-full min-w-[800px]">
                    <colgroup>
                        <col className="w-[140px]" />
                        <col />
                        <col />
                        <col className="w-[110px]" />
                        <col className="w-[70px]" />
                        <col className="w-[130px]" />
                    </colgroup>
                    <thead>
                        <tr className="bg-ts-bg-gray text-sm">
                            {['Производитель', 'Номер', 'Наименование', 'Цена', 'Наличие', ''].map((label, i) => (
                                <th key={i} className="px-4 py-3 text-left font-medium">
                                    <div className="h-4 bg-white/60 rounded w-3/4" />
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: 8 }).map((_, i) => (
                            <tr key={i} className="border-t border-ts-border-input">
                                {Array.from({ length: 6 }).map((_, j) => (
                                    <td key={j} className={`px-4 py-3 ${colClasses[j]}`}>
                                        <div className={`h-4 bg-ts-bg-gray rounded ${j === 5 ? 'h-9 w-full' : ''}`} />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="block lg:hidden space-y-3 motion-safe:animate-pulse">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-lg border border-ts-border-input p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="space-y-2 flex-1">
                                <div className="h-4 bg-ts-bg-gray rounded w-1/3" />
                                <div className="h-3 bg-ts-bg-gray rounded w-1/4" />
                            </div>
                            <div className="h-5 bg-ts-bg-gray rounded w-24" />
                        </div>
                        <div className="h-4 bg-ts-bg-gray rounded w-full mb-3" />
                        <div className="flex items-center justify-between">
                            <div className="h-4 bg-ts-bg-gray rounded w-24" />
                            <div className="h-9 bg-ts-bg-gray rounded w-28" />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
