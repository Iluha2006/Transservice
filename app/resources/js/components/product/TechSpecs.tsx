import {ChevronDown, ChevronUp} from 'lucide-react';
import {useState} from 'react';
import type {ProductSpec} from '@/types/product';

interface Props {
    specs: ProductSpec[];
}

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function isHexColor(value: string): boolean {
    return HEX_COLOR_RE.test(value.trim());
}

function SpecValue({value, unit}: { value: string; unit?: string | null }) {
    if (isHexColor(value)) {
        return (
            <span className="inline-block w-5 h-5 rounded-full border border-ts-border-input shrink-0"
                  style={{backgroundColor: value.trim()}}
                  title={value.trim()}/>
        );
    }

    return <>{value}{unit ? <span className="text-ts-text-secondary ml-1">{unit}</span> : null}</>;
}

export function TechSpecs({specs}: Props) {
    const [collapsed, setCollapsed] = useState(true);

    const valid = specs.filter((s) => s.name.trim() !== '' && s.value.trim() !== '');
    const visible = collapsed ? valid.slice(0, 4) : valid;

    if (valid.length === 0) {
        return null;
    }

    return (
        <section className="mb-10 bg-white rounded-lg border border-ts-border-input overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 cursor-pointer select-none bg-ts-brand-blue"
                 onClick={() => setCollapsed((c) => !c)}>
                <h2 className="text-base font-semibold text-white">Характеристики</h2>
                <button className="text-white/70 hover:text-white transition-colors">
                    {collapsed ? <ChevronDown className="w-5 h-5"/> : <ChevronUp className="w-5 h-5"/>}
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <tbody>
                    {visible.map((spec, idx) => (
                        <tr key={spec.name} className={idx % 2 === 0 ? 'bg-white' : 'bg-ts-bg-gray'}>
                            <td className="px-6 py-3 text-ts-text-secondary w-1/3 font-medium">{spec.name}</td>
                            <td className="px-6 py-3 text-ts-text-primary font-medium">
                                <SpecValue value={spec.value} unit={spec.unit}/>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {valid.length > 4 && (
                <div className="px-6 py-3 border-t border-ts-border-input">
                    <button onClick={() => setCollapsed((c) => !c)}
                            className="text-sm text-ts-brand-blue hover:underline font-medium">
                        {collapsed ? `Показать все ${valid.length} характеристик \u2193` : 'Свернуть \u2191'}
                    </button>
                </div>
            )}
        </section>
    );
}
