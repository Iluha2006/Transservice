interface FilterModalFooterProps {
    onReset: () => void;
    onApply: () => void;
}

const FilterModalFooter = ({ onReset, onApply }: FilterModalFooterProps) => {
    return (
        <div className="flex gap-2 p-4 border-t border-gray-200 bg-gray-50">
            <button
                onClick={onReset}
                className="flex-1 px-3 py-3 text-sm border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
                style={{ 
                    backgroundColor: 'rgb(20, 60, 96)',
                     color: 'white',
                    fontWeight: 'var(--font-weight-semibold)'
                }}
            >
                Сбросить
            </button>
            <button
                onClick={onApply}
                className="flex-1 px-3 py-3 text-sm rounded-lg transition-colors font-semibold"
                style={{ 
                    backgroundColor: 'rgb(26, 79, 126)',
                    color: 'white',
                    fontWeight: 'var(--font-weight-semibold)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(20, 60, 96)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(26, 79, 126)'}
            >
                Применить
            </button>
        </div>
    );
};

export default FilterModalFooter;