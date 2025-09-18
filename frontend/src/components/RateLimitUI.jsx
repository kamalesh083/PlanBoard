import { AlertTriangle } from "lucide-react";

const RateLimitExceeded = () => {
  return (
    <div
      data-theme="sunset"
      className="min-h-screen flex flex-col items-center justify-center bg-base-100 px-6"
    >
      <div className="max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-error/20 p-6 rounded-full">
            <AlertTriangle className="w-16 h-16 text-error" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-error mb-4">
          Too Many Requests
        </h1>
        <p className="text-base-content/70 mb-6">
          You’ve sent too many requests in a short period. Please slow down and
          try again later.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Refresh Page
        </button>
      </div>
    </div>
  );
};

export default RateLimitExceeded;
