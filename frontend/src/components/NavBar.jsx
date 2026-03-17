import React from "react";

const NavBar = ({ onBack, onNext, walletAddress, currentPage = "" }) => {
  return (
    <nav className="bg-gradient-to-r from-blue-900 to-purple-900 shadow-lg p-4 flex justify-between items-center text-white">
      <button
        onClick={onBack}
        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold transition duration-300 flex items-center space-x-2"
      >
        <svg
          className="w-5 h-5"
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
        <span>Back to Landing</span>
      </button>

      <div className="text-xl font-bold">
        {currentPage || "Blockchain Voting"}
      </div>

      <div className="flex items-center space-x-4">
        {walletAddress && (
          <span className="text-sm bg-black bg-opacity-50 px-3 py-1 rounded-full truncate max-w-xs">
            {`${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`}
          </span>
        )}
        <button
          onClick={onNext}
          className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-semibold transition duration-300 flex items-center space-x-2"
          disabled={!onNext}
        >
          <span>Next</span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
