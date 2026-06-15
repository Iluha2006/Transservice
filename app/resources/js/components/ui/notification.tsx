
import { X, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface ConfirmDialogProps {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    trigger: React.ReactNode;  
}

export const ConfirmDialog = ({
    title,
    message,
    confirmText = 'Да',
    cancelText = 'Отмена',
    onConfirm,
    trigger,
}: ConfirmDialogProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleConfirm = () => {
        onConfirm();
        setIsOpen(false);
    };

    return (
        <>
           
            <div onClick={() => setIsOpen(true)}>
                {trigger}
            </div>

          
            {isOpen && (
                <div className="fixed inset-0 z-300 flex items-center justify-center p-4">
                    <div 
                        className="absolute inset-0 transition-opacity duration-200"
                        onClick={() => setIsOpen(false)}
                    />
                    
                    <div className="relative bg-white rounded-lg shadow-xl w-full max-w-sm mx-auto overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-ts-border-input bg-ts-bg-gray">
                            <div className="flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-ts-brand-red" />
                                <h3 className="text-base font-semibold text-ts-text-primary">{title}</h3>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-ts-bg-gray rounded-full transition-colors"
                            >
                                <X className="w-4 h-4 text-ts-text-secondary" />
                            </button>
                        </div>
                        
                        <div className="px-4 py-6">
                            <p className="text-sm text-ts-text-primary leading-relaxed">{message}</p>
                        </div>
                        
                        <div className="flex gap-3 px-4 py-3 border-t border-ts-border-input bg-ts-bg-gray">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="flex-1 px-4 py-2 text-sm font-medium text-ts-text-secondary hover:text-ts-text-primary bg-white border border-ts-border-input rounded-md transition-colors hover:bg-ts-bg-gray"
                            >
                                {cancelText}
                            </button>
                            <button
                                onClick={handleConfirm}
                                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-ts-brand-red rounded-md transition-colors hover:bg-ts-brand-red-hover focus:outline-none focus:ring-2 focus:ring-ts-brand-red focus:ring-offset-2"
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};