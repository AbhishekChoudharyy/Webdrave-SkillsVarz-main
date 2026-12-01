import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "An unexpected error occurred.",
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Application error boundary caught:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-black text-white flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-purple/60 bg-[#0A0A0A] rounded-2xl p-8 text-center shadow-2xl">
            <p className="text-xs font-spacebold uppercase tracking-widest text-purple mb-3">
              Something went wrong
            </p>
            <h1 className="text-3xl sm:text-4xl font-spacebold uppercase mb-4">
              Unexpected Error
            </h1>
            <p className="text-sm sm:text-base font-spacelight text-white/75 mb-8">
              We ran into a problem rendering this page. You can reload or head
              back to the home page.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-6 py-3 bg-purple text-white text-sm font-spacelight rounded-md hover:shadow-[3px_3px_0_#ffffff] transition-shadow duration-300"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="px-6 py-3 border border-white/30 text-white text-sm font-spacelight rounded-md hover:border-white transition-colors duration-300"
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
