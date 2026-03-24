import NavBar from "../NavBar";
import "./LandingPage.css";

function LandingPage({ onConnect, onGoBack, onSignInClick, onSignUpClick }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <NavBar
        onBack={onGoBack}
        onNext={onConnect}
        walletAddress={null}
        currentPage="Welcome to Blockchain Voting"
      />

      {/* Hero Section */}
      <section className="py-20 px-4 md:px-10 lg:px-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 animate-pulse">
            Decentralized Voting
          </h1>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Secure, transparent, and tamper-proof voting powered by blockchain
            technology. Every vote counts, every voice matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onConnect}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-12 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:-translate-y-1"
            >
              Connect Wallet
            </button>
            <button
              onClick={onSignInClick}
              className="border-2 border-white/50 hover:border-white px-12 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all duration-500"
            >
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 md:px-10 lg:px-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Why Choose Our Platform?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Secure */}
            <div className="group p-8 rounded-3xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 mx-auto">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center">Secure</h3>
              <p className="text-lg opacity-90 text-center leading-relaxed">
                Blockchain ensures every vote is encrypted and immutable.
              </p>
            </div>

            {/* Transparent */}
            <div className="group p-8 rounded-3xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 mx-auto">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-6h13M9 7h13M5 7h.01M5 17h.01M5 12h.01"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center">
                Transparent
              </h3>
              <p className="text-lg opacity-90 text-center leading-relaxed">
                Every transaction is publicly verifiable on the blockchain.
              </p>
            </div>

            {/* Decentralized */}
            <div className="group p-8 rounded-3xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 mx-auto">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center">
                Decentralized
              </h3>
              <p className="text-lg opacity-90 text-center leading-relaxed">
                No central authority — power is distributed among users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 md:px-10 lg:px-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">
                10K+
              </div>
              <div className="text-lg opacity-90">Votes Cast</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-green-400 mb-2">
                100%
              </div>
              <div className="text-lg opacity-90">Secure</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-purple-400 mb-2">
                50+
              </div>
              <div className="text-lg opacity-90">Elections</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-pink-400 mb-2">
                0
              </div>
              <div className="text-lg opacity-90">Disputes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 md:px-10 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Trusted By Voters
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 text-center">
              <p className="text-lg mb-6 italic">
                "Finally a voting system I can trust. Every vote is visible and
                secure."
              </p>
              <div className="font-bold">Sarah Johnson</div>
              <div className="text-sm opacity-75">Voter, 2024 Election</div>
            </div>
            <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 text-center">
              <p className="text-lg mb-6 italic">
                "As an admin, the transparency has revolutionized election
                management."
              </p>
              <div className="font-bold">Mike Chen</div>
              <div className="text-sm opacity-75">Election Official</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Vote?</h2>
        <p className="text-lg opacity-80 mb-10">
          Join the future of voting today.
        </p>
        <button
          onClick={onSignUpClick}
          className="bg-gradient-to-r from-blue-500 to-purple-600 px-12 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300"
        >
          Sign Up Now
        </button>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Blockchain Voting System. All rights
        reserved.
      </footer>
    </div>
  );
}

export default LandingPage;
