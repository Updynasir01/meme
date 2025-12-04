import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  // Decorative SVG illustrations
  const MemeIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="2"/>
      <circle cx="30" cy="30" r="8" fill="#9CA3AF"/>
      <circle cx="70" cy="30" r="8" fill="#9CA3AF"/>
      <path d="M 25 50 Q 50 65 75 50" stroke="#9CA3AF" strokeWidth="3" fill="none" strokeLinecap="round"/>
    </svg>
  )

  const TrophyIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 30 20 L 30 40 L 20 40 L 20 50 Q 20 60 30 60 L 30 70 L 70 70 L 70 60 Q 80 60 80 50 L 80 40 L 70 40 L 70 20 Z" fill="#FCD34D" stroke="#F59E0B" strokeWidth="2"/>
      <circle cx="50" cy="45" r="12" fill="#F59E0B"/>
      <rect x="40" y="70" width="20" height="15" rx="2" fill="#6B7280"/>
    </svg>
  )

  const FriendsIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="35" r="12" fill="#A78BFA" stroke="#7C3AED" strokeWidth="2"/>
      <circle cx="70" cy="35" r="12" fill="#F472B6" stroke="#EC4899" strokeWidth="2"/>
      <path d="M 20 60 Q 30 50 50 50 Q 70 50 80 60 L 80 75 L 20 75 Z" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2"/>
    </svg>
  )

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      {/* Hero Section */}
      <section className="relative z-10 overflow-hidden pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Fun decorative elements */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="text-4xl animate-bounce" style={{animationDelay: '0s'}}>😂</div>
            <div className="text-4xl animate-bounce" style={{animationDelay: '0.2s'}}>🎭</div>
            <div className="text-4xl animate-bounce" style={{animationDelay: '0.4s'}}>🔥</div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            The Meme Game That Destroys Friendships…
            <br />
            <span className="text-gray-800">
              In a Funny Way.
            </span>
          </h1>
          
          <div className="space-y-3 mb-10 text-xl md:text-2xl text-gray-700 font-medium">
            <p>Pick the funniest meme. Roast your friends. Win the round.</p>
            <p className="text-lg md:text-xl text-gray-600">No login. No stress. Just pure chaos.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate('/create')}
              className="group px-8 py-4 bg-gray-900 text-white font-bold text-lg rounded-full shadow-xl transform hover:scale-105 transition-all duration-200 hover:shadow-2xl flex items-center gap-2"
            >
              <span>Start Chaos</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button
              onClick={() => navigate('/join')}
              className="px-8 py-4 bg-gray-100 text-gray-900 font-bold text-lg rounded-full border-2 border-gray-300 shadow-lg transform hover:scale-105 transition-all duration-200 hover:bg-gray-200"
            >
              Join Room
            </button>
          </div>
        </div>
      </section>

      {/* What Is This Game Section */}
      <section className="relative z-10 py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Simple Header */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-5xl">🤔</span>
              <h2 className="text-4xl md:text-6xl font-bungee text-black">
                WHAT IS THIS GAME?
              </h2>
              <span className="text-4xl">🎮</span>
            </div>
            <div className="flex justify-center gap-1 mt-2">
              <span className="text-gray-400">━</span>
              <span className="text-gray-400">━</span>
              <span className="text-gray-400">━</span>
            </div>
          </div>

          {/* Clean Card */}
          <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 rounded-2xl p-8 md:p-10 shadow-lg border-2 border-gray-200">
            {/* First Point */}
            <div className="mb-6">
              <p className="text-xl md:text-2xl font-fun text-black leading-relaxed">
                A <span className="font-bungee text-purple-600">WEB-BASED MEME BATTLE ARENA</span> for groups of friends.
              </p>
            </div>

            {/* Second Point */}
            <div className="mb-6">
              <p className="text-lg md:text-xl font-comic text-black leading-relaxed">
                Someone becomes the <span className="font-bold text-red-600">admin</span>, asks the question, and everyone picks the <span className="font-bold text-orange-600">funniest meme</span> from their grid.
              </p>
            </div>

            {/* Third Point - Highlighted Box */}
            <div className="mt-8 p-6 bg-purple-100 rounded-xl border-2 border-purple-300">
              <p className="text-lg md:text-xl font-fun text-black leading-relaxed">
                The admin chooses the winner <span className="text-xl">→</span> <span className="font-bold text-red-600">arguments begin</span> <span className="text-xl">→</span> <span className="font-bold text-green-600">laughter continues</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <TrophyIcon />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 text-center">
              How It Works 🤣
            </h2>
            <TrophyIcon />
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200 transform hover:scale-105 transition-all duration-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 transform group-hover:rotate-12 transition-transform">1️⃣</div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Create a Room</h3>
                <p className="text-gray-700 text-lg">
                  Invite your friends. Or enemies. Both work.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200 transform hover:scale-105 transition-all duration-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-pink-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 transform group-hover:rotate-12 transition-transform">2️⃣</div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Pick Your Meme</h3>
                <p className="text-gray-700 text-lg">
                  150+ memes ready. Only the brave survive.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200 transform hover:scale-105 transition-all duration-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 transform group-hover:rotate-12 transition-transform">3️⃣</div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Win the Round</h3>
                <p className="text-gray-700 text-lg">
                  If the admin likes your meme → you win.
                  <br />
                  If not → please don't cry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It's Fun Section */}
      <section className="relative z-10 py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <FriendsIcon />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 text-center">
              Why It's Fun 🔥
            </h2>
            <FriendsIcon />
          </div>
          
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-purple-100 to-pink-100 rounded-br-full opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-yellow-100 to-orange-100 rounded-tl-full opacity-30"></div>
            
            <ul className="space-y-5 text-lg md:text-xl text-gray-800 relative z-10">
              <li className="flex items-start gap-4 group">
                <span className="text-3xl transform group-hover:scale-125 transition-transform">✔</span>
                <span className="pt-1"><strong className="text-purple-600">150+ memes</strong> ready on Day 1</span>
              </li>
              <li className="flex items-start gap-4 group">
                <span className="text-3xl transform group-hover:scale-125 transition-transform">✔</span>
                <span className="pt-1"><strong className="text-pink-600">Real-time multiplayer</strong> - no lag, just laughs</span>
              </li>
              <li className="flex items-start gap-4 group">
                <span className="text-3xl transform group-hover:scale-125 transition-transform">✔</span>
                <span className="pt-1"><strong className="text-yellow-600">Works on any device</strong> (even your old phone 😂)</span>
              </li>
              <li className="flex items-start gap-4 group">
                <span className="text-3xl transform group-hover:scale-125 transition-transform">✔</span>
                <span className="pt-1"><strong className="text-blue-600">Built by Somali developers</strong> 🇸🇴</span>
              </li>
              <li className="flex items-start gap-4 group">
                <span className="text-3xl transform group-hover:scale-125 transition-transform">✔</span>
                <span className="pt-1"><strong className="text-green-600">No email, no login, no headache</strong> - just fun</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative elements */}
          <div className="flex justify-center gap-8 mb-6 opacity-50">
            <div className="text-5xl animate-bounce" style={{animationDelay: '0s'}}>🎮</div>
            <div className="text-5xl animate-bounce" style={{animationDelay: '0.3s'}}>🎯</div>
            <div className="text-5xl animate-bounce" style={{animationDelay: '0.6s'}}>🏆</div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-8">
            Ready to embarrass your friends? 😎
          </h2>
          <button
            onClick={() => navigate('/create')}
            className="group px-12 py-5 bg-gray-900 text-white font-black text-2xl rounded-full shadow-2xl transform hover:scale-110 transition-all duration-200 hover:shadow-3xl flex items-center gap-3 mx-auto"
          >
            <span>Start a Room</span>
            <span className="text-3xl group-hover:rotate-12 transition-transform">🚀</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-gray-600 text-sm">
        <p>Made with 💜 and chaos by Somali developers 🇸🇴</p>
      </footer>
    </div>
  )
}

