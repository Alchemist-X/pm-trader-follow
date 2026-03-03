import { traders } from './data/traders'
import TraderCard from './components/TraderCard'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <header className="border-b border-slate-800 bg-slate-900/80 px-6 py-5 backdrop-blur">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            我收藏的 Trader
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {traders.length} 位 Polymarket 交易员
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {traders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700 py-20 text-center text-slate-500">
            还没有收藏的 Trader，在 <code className="text-slate-400">src/data/traders.ts</code> 中添加吧
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {traders.map(trader => (
              <TraderCard key={trader.walletAddress} trader={trader} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
