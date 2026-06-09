import type {ReactNode} from 'react';
import { ModalRenderer } from '@/components/modal/modal-renderer';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ModalProvider } from '@/contexts/modal-context';

export function ClientProviders({ children }: { children: ReactNode }) {
    return (
        <TooltipProvider delayDuration={0}>
            <ModalProvider>
                {children}
                <ModalRenderer />
            </ModalProvider>
            <Toaster />
        </TooltipProvider>
    );
}
