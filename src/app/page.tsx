'use client'

import { useState } from 'react'

const NICHE_CATEGORIES = [
  { id: 'gaming', name: '🎮 Gaming', color: 'from-purple-500 to-pink-500' },
  { id: 'tech', name: '💻 Tech', color: 'from-blue-500 to-cyan-500' },
  { id: 'finance', name: '💰 Finance', color: 'from-green-500 to-emerald-500' },
  { id: 'fitness', name: '💪 Fitness', color: 'from-red-500 to-orange-500' },
  { id: 'lifestyle', name: '🌿 Lifestyle', color: 'from-green-400 to-teal-500' },
  { id: 'food', name: '🍕 Food', color: 'from-yellow-500 to-red-500' },
  { id: 'education', name: '📚 Education', color: 'from-indigo-500 to-purple-500' },
  { id: 'entertainment', name: '🎬 Entertainment', color: 'from-pink-500 to-rose-500' },
]

const SHORT_IDEAS = {
  gaming: [
    "Unpopular opinion: [game] is overrated",
    "Wait for this [game] glitch 🤯",
    "I spent 100 hours in [game] here's what happened",
    "This [game] secret changed everything",
    "Ranking every [game] character from worst to best",
    "Doing [impossible challenge] in [game]",
    "First time playing [game] in 2024",
    "This [game] Easter egg took 10 years to find",
  ],
  tech: [
    "Wait for this hidden iPhone feature",
    "This AI tool is scary good",
    "The $1000 vs $100 laptop difference",
    "Wait for this Windows trick",
    "This app changed my productivity",
    "The truth about [tech product]",
    "5 settings you need to change NOW",
    "This is why you should switch to [OS]",
  ],
  finance: [
    "Wait for this investing mistake",
    "I made $1000 in [timeframe] doing this",
    "The truth about [financial topic]",
    "This is how rich people actually think",
    "I tried every side hustle - here's the results",
    "The math on [financial decision]",
    "Wait for this money mistake",
    "How to start investing with $0",
  ],
  fitness: [
    "Wait for this workout mistake",
    "I did [famous workout] for 30 days - results",
    "This exercise targets [muscle] perfectly",
    "The truth about [fitness myth]",
    "This one change transformed my body",
    "I tried [celebrity workout] - here's what happened",
    "The best ab exercise you're not doing",
    "This is why you're not seeing results",
  ],
  lifestyle: [
    "Wait for this morning routine secret",
    "This is how [successful person] starts their day",
    "I decluttered my entire house in [time]",
    "The 5 AM club for 30 days",
    "Wait for this productivity hack",
    "This book changed my life",
    "I tried [extreme lifestyle] for a month",
    "The truth about [common belief]",
  ],
  food: [
    "Wait for this food hack",
    "I made [famous dish] from scratch",
    "This restaurant trick will blow your mind",
    "The secret ingredient you're missing",
    "I tried [food trend] for a week",
    "Wait for this cooking mistake",
    "This is how chefs make [dish]",
    "The perfect [meal] - step by step",
  ],
  education: [
    "Wait for this study hack",
    "I learned [skill] in [time] - here's how",
    "This is why you're not learning faster",
    "The best [subject] course I've taken",
    "Wait for this memory technique",
    "I failed [test] then did this",
    "This is how top students actually study",
    "The truth about [educational topic]",
  ],
  entertainment: [
    "Wait for this movie theory",
    "This detail in [show] changed everything",
    "The actor you didn't notice in [movie]",
    "I watched [show] for 24 hours straight",
    "This is why [character] is the best",
    "Wait for this plot twist",
    "The hidden meaning in [movie]",
    "This scene took [time] to film",
  ],
}

const HOOK_FORMULAS = [
  "Wait for this {topic}...",
  "The truth about {topic}",
  "I tried {challenge} for 30 days",
  "This {topic} changed my life",
  "Wait until you see {topic}",
  "The secret nobody tells you about {topic}",
  "{controversial opinion} - here's why",
  "This is why {common belief} is wrong",
]

export default function Home() {
  const [niche, setNiche] = useState(NICHE_CATEGORIES[0])
  const [quantity, setQuantity] = useState(10)
  const [ideas, setIdeas] = useState<string[]>([])
  const [hooks, setHooks] = useState<string[]>([])
  const [generated, setGenerated] = useState(false)

  const generate = () => {
    const nicheIdeas = SHORT_IDEAS[niche.id as keyof typeof SHORT_IDEAS] || SHORT_IDEAS.gaming
    const selected = [...nicheIdeas].sort(() => Math.random() - 0.5).slice(0, quantity)
    setIdeas(selected)
    
    // Generate hooks
    const selectedHooks = HOOK_FORMULAS.sort(() => Math.random() - 0.5).slice(0, 5).map(h => 
      h.replace('{topic}', niche.id === 'gaming' ? 'gaming' : 'this')
    )
    setHooks(selectedHooks)
    setGenerated(true)
  }

  const copyAll = () => {
    const text = ideas.map((idea, i) => `${i + 1}. ${idea}`).join('\n')
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
          ShortsForge
        </h1>
        <p className="text-slate-400 mt-2">YouTube Shorts Idea Generator</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 pb-8">
        {/* Niche Selection */}
        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">🎯 Your Niche</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {NICHE_CATEGORIES.map((n) => (
              <button
                key={n.id}
                onClick={() => setNiche(n)}
                className={`p-3 rounded-xl font-medium transition-all ${
                  niche.id === n.id 
                    ? `bg-gradient-to-r ${n.color} text-white` 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {n.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">📊 Number of Ideas: {quantity}</label>
          <input
            type="range"
            min="5"
            max="20"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Generate */}
        <button
          onClick={generate}
          className="w-full py-4 bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 rounded-xl font-bold text-xl text-white"
        >
          ✨ Generate Shorts Ideas
        </button>

        {/* Results */}
        {generated && (
          <div className="mt-6 space-y-6">
            {/* Hook Formulas */}
            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">🔥 Viral Hook Formulas</h3>
              <div className="space-y-2">
                {hooks.map((hook, i) => (
                  <div key={i} className="bg-slate-700 p-3 rounded-lg text-slate-300">
                    {hook}
                  </div>
                ))}
              </div>
            </div>

            {/* Ideas */}
            <div className="bg-slate-800 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-bold">📝 {quantity} Video Ideas</h3>
                <button onClick={copyAll} className="text-cyan-400 text-sm">📋 Copy All</button>
              </div>
              <div className="space-y-2">
                {ideas.map((idea, i) => (
                  <div key={i} className="flex gap-3 bg-slate-700 p-3 rounded-lg">
                    <span className="text-pink-400 font-bold">{i + 1}</span>
                    <span className="text-white">{idea}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="mt-6 bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="text-white font-bold mb-2">🎬 Shorts Tips</h4>
          <ul className="text-slate-400 text-sm space-y-1">
            <li>• Hook in first 3 seconds</li>
            <li>• Use trending sounds</li>
            <li>• End with engagement question</li>
            <li>• Post 3-5 times daily for growth</li>
            <li>• Use high contrast thumbnails</li>
          </ul>
        </div>
      </main>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖</p>
      </footer>
    </div>
  )
}
