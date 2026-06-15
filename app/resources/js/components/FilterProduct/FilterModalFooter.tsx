interface FilterModalFooterProps {
    onReset: () => void;
    onApply: () => void;
}

const FilterModalFooter = ({ onReset, onApply }: FilterModalFooterProps) => {
    return (
        <div className="flex gap-2 p-4 border-t border-ts-border-input bg-ts-bg-gray">
            <button
                onClick={onReset}
                className="flex-1 px-3 py-3 text-sm border border-ts-border-input rounded-lg bg-ts-brand-blue-hover text-white hover:bg-ts-bg-gray transition-colors font-semibold"
            >
                Сбросить
            </button>
            <button
                onClick={onApply}
                className="flex-1 px-3 py-3 text-sm rounded-lg bg-ts-brand-blue text-white hover:bg-ts-brand-blue-hover transition-colors font-semibold"
            >
                Применить
            </button>
        </div>
    );
};

export default FilterModalFooter;