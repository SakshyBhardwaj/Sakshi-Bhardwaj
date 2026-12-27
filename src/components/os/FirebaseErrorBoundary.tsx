import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
}

export class FirebaseErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Guestbook boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 text-center space-y-3">
          <p className="text-[14px] font-medium text-[#1A1A18] dark:text-white">
            {this.props.fallbackTitle ?? 'Something went wrong loading the guestbook.'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="rounded-full bg-[#111110] dark:bg-white text-white dark:text-[#111110] px-4 py-1.5 text-[12px] font-medium"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
