/**
 * Loading Spinner Component
 */

const LoadingSpinner = ({ fullScreen = false, message, text = 'Loading...' }) => {
  const displayMsg = message || text;

  const content = (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative w-12 h-12">
        <div className="w-12 h-12 border-4 border-amber-200 border-t-primary-800 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-xs">🍲</div>
      </div>
      {displayMsg && (
        <p className="text-slate-600 font-semibold text-xs tracking-wider uppercase animate-pulse">
          {displayMsg}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-[#fdfbf7]/80 backdrop-blur-sm z-50 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default LoadingSpinner;
