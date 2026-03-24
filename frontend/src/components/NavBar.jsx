import React from "react";

const NavBar = ({
  onBack,
  onLogout,
  walletAddress,
  currentPage = "Blockchain Voting",
}) => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-white/10 px-6 py-4 flex justify-between items-center text-white">
      <div className="flex items-center space-x-4">
        {onBack && (
          <button
            onClick={onBack}
            className="hover:bg-white/10 p-2 rounded-full transition-colors"
            title="Go Back"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}
        <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {currentPage}
        </div>
      </div>

      <div className="flex items-center space-x-6">
        {walletAddress && (
          <div className="hidden md:flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-mono opacity-80">
              {`${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`}
            </span>
          </div>
        )}
        
        {onLogout && (
          <button
            onClick={onLogout}
            className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/50 px-4 py-2 rounded-xl text-sm font-bold transition-all"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
