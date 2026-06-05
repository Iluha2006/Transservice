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

function SpecValue({value}: { value: string }) {
    if (isHexColor(value)) {
        return (
            <span className="inline-block w-5 h-5 rounded-full border border-[#D0D5DD] shrink-0"
                  style={{backgroundColor: value.trim()}}
                  title={value.trim()}/>
        );
    }

    return <>{value}</>;
}

export function TechSpecs({specs}: Props) {
    const [collapsed, setCollapsed] = useState(true);

    const valid = specs.filter((s) => s.name.trim() !== '' && s.value.trim() !== '');
    const visible = collapsed ? valid.slice(0, 4) : valid;

    if (valid.length === 0) {
        return null;
    }

    return (
        <section className="mb-10 bg-white rounded-lg border border-[#D0D5DD] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 cursor-pointer select-none"
                 style={{backgroundColor: '#1A4F7E'}}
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
                        <tr key={spec.name} style={{backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#F5F7F9'}}>
                            <td className="px-6 py-3 text-[#6B7C93] w-1/3 font-medium">{spec.name}</td>
                            <td className="px-6 py-3 text-[#2C3E50] font-medium">
                                <SpecValue value={spec.value}/>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {valid.length > 4 && (
                <div className="px-6 py-3 border-t border-[#D0D5DD]">
                    <button onClick={() => setCollapsed((c) => !c)}
                            className="text-sm text-[#1A4F7E] hover:underline font-medium">
                        {collapsed ? `Показать все ${valid.length} характеристик \u2193` : 'Свернуть \u2191'}
                    </button>
                </div>
            )}
        </section>
    );
}
