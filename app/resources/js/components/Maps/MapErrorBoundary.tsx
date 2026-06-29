import { AlertCircle, RefreshCw } from 'lucide-react';
import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface MapErrorBoundaryProps {
  children: ReactNode;
}

interface MapErrorBoundaryState {
  hasError: boolean;
}

export class MapErrorBoundary extends Component<MapErrorBoundaryProps, MapErrorBoundaryState> {
  constructor(props: MapErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): MapErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Map rendering error:', error, errorInfo);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full min-h-70 md:min-h-[420px] flex flex-col items-center justify-center gap-3 rounded-md bg-ts-bg-gray">
          <AlertCircle className="w-8 h-8 text-ts-brand-red" />
          <p className="text-sm text-ts-brand-red font-medium">Не удалось загрузить карту</p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="flex items-center gap-1.5 px-4 py-2 bg-ts-brand-red text-white text-sm font-medium rounded-md hover:bg-ts-brand-red-hover transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Повторить
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
