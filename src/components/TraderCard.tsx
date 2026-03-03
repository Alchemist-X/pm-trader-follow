import type { Trader } from '../data/traders'

interface Props {
  trader: Trader
}

function PolymarketIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export default function TraderCard({ trader }: Props) {
  const initial = trader.displayName.charAt(0).toUpperCase()

  const avatarColors = [
    'from-indigo-500 to-violet-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-pink-600',
    'from-sky-500 to-cyan-600',
  ]
  const colorIndex = trader.username.charCodeAt(0) % avatarColors.length
  const avatarGradient = avatarColors[colorIndex]

  return (
    <div className="group relative rounded-2xl border border-slate-700/60 bg-slate-800/60 p-6 transition-all duration-200 hover:border-slate-600 hover:bg-slate-800 hover:shadow-xl hover:shadow-black/20">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradient} text-xl font-bold text-white shadow-lg`}
        >
          {initial}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">@{trader.displayName}</h2>
          </div>

          {trader.note && (
            <p className="mt-0.5 text-sm text-slate-400">{trader.note}</p>
          )}

          <p className="mt-2 font-mono text-xs text-slate-600 truncate" title={trader.walletAddress}>
            {trader.walletAddress.slice(0, 10)}…{trader.walletAddress.slice(-8)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={trader.polymarketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600/20 px-3 py-1.5 text-xs font-medium text-indigo-400 ring-1 ring-indigo-500/30 transition-colors hover:bg-indigo-600/30 hover:text-indigo-300"
        >
          <PolymarketIcon />
          Polymarket
        </a>

        {trader.twitterUrl && (
          <a
            href={trader.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-700/60 px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-slate-600/50 transition-colors hover:bg-slate-700 hover:text-white"
          >
            <XIcon />
            Twitter / X
          </a>
        )}
      </div>
    </div>
  )
}
