import { useState } from 'react';

export default function App() {
  const [playerVotes, setPlayerVotes] = useState({});
  const [finalizedDate, setFinalizedDate] = useState(null);

  const dmSelectedDates = [6, 10, 14, 18, 21, 25];

  const voteCycle = {
    none: 'good',
    good: 'maybe',
    maybe: 'no',
    no: 'good',
  };

  const voteColors = {
    good: 'bg-green-500',
    maybe: 'bg-yellow-400',
    no: 'bg-red-500',
  };

  const handleVote = (day) => {
    if (!dmSelectedDates.includes(day)) return;

    setPlayerVotes((prev) => {
      const currentVote = prev[day] || 'none';
      return {
        ...prev,
        [day]: voteCycle[currentVote],
      };
    });
  };

  const finalizeVote = () => {
    let bestDay = null;
    let bestScore = -1;

    dmSelectedDates.forEach((day) => {
      const vote = playerVotes[day];
      const score =
        vote === 'good' ? 2 :
        vote === 'maybe' ? 1 : 0;

      if (score > bestScore) {
        bestScore = score;
        bestDay = day;
      }
    });

    setFinalizedDate(bestDay);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-950/80 sticky top-0 z-50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-purple-400">
              Dungeon Calendar
            </h1>
            <p className="text-slate-400 text-sm">
              Schedule your campaign effortlessly
            </p>
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800">
              Login
            </button>

            <button className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 font-semibold">
              Start Free
            </button>
          </div>
        </div>
      </header>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-700 text-sm text-slate-300 mb-6">
              🎲 Built for D&D and tabletop RPG groups
            </div>

            <h2 className="text-6xl font-black leading-tight mb-6">
              Stop Arguing About
              <span className="text-purple-400 block">
                Scheduling
              </span>
            </h2>

            <p className="text-xl text-slate-300 mb-8 max-w-xl">
              Dungeon Calendar helps Dungeon Masters schedule sessions faster using interactive availability voting.
            </p>

            <div className="flex gap-4">
              <button className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 font-bold text-lg">
                Launch Your Campaign
              </button>

              <button className="px-8 py-4 rounded-2xl border border-slate-700 hover:bg-slate-900 font-semibold text-lg">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-950">
              <div>
                <h3 className="font-bold text-lg">Curse of Strahd</h3>
                <p className="text-sm text-slate-400">Weekly Session Vote</p>
              </div>

              <button
                onClick={finalizeVote}
                className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-xl font-semibold"
              >
                Finalize Vote
              </button>
            </div>

            <div className="p-6">
              {finalizedDate && (
                <div className="mb-6 p-4 rounded-2xl bg-purple-900/30 border border-purple-700 text-center">
                  <div className="text-sm uppercase text-purple-300 mb-2">
                    Finalized Session Date
                  </div>

                  <div className="text-5xl font-black text-purple-200">
                    {finalizedDate}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-7 gap-3">
                {Array.from({ length: 35 }).map((_, index) => {
                  const day = index - 1;
                  const isSelectable = dmSelectedDates.includes(day);
                  const vote = playerVotes[day];

                  let backgroundClass = 'bg-slate-950';

                  if (isSelectable) backgroundClass = 'bg-sky-500';
                  if (vote) backgroundClass = voteColors[vote];
                  if (finalizedDate === day) backgroundClass = 'bg-purple-500';

                  return (
                    <button
                      key={index}
                      onClick={() => handleVote(day)}
                      disabled={!isSelectable}
                      className={`
                        aspect-square
                        rounded-2xl
                        border border-slate-800
                        flex items-center justify-center
                        font-bold transition-all
                        ${backgroundClass}
                        ${isSelectable ? 'hover:scale-105' : 'opacity-30 cursor-not-allowed'}
                      `}
                    >
                      {day > 0 && day < 32 ? day : ''}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-8 text-sm">
                <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="w-4 h-4 rounded bg-sky-500" />
                  DM Selected
                </div>

                <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="w-4 h-4 rounded bg-green-500" />
                  Good
                </div>

                <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="w-4 h-4 rounded bg-yellow-400" />
                  Maybe
                </div>

                <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="w-4 h-4 rounded bg-red-500" />
                  No Go
                </div>

                <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="w-4 h-4 rounded bg-purple-500" />
                  Finalized
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-5xl font-black mb-6">
            Everything a DM Needs
          </h3>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-16">
            Built specifically for tabletop roleplaying groups.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              ['🗓️', 'Interactive Scheduling'],
              ['🎲', 'Player Voting'],
              ['⚔️', 'Automatic Best Date'],
            ].map(([icon, title]) => (
              <div
                key={title}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-8"
              >
                <div className="text-5xl mb-6">{icon}</div>
                <h4 className="text-2xl font-bold mb-4">{title}</h4>
                <p className="text-slate-400">
                  Streamline your campaign scheduling.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-5xl font-black mb-6">
            Simple Subscription Plans
          </h3>

          <div className="grid lg:grid-cols-2 gap-10 mt-16">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-left">
              <div className="text-slate-400 font-semibold mb-3">FREE</div>
              <div className="text-6xl font-black mb-6">$0</div>

              <ul className="space-y-4 text-slate-300 text-lg">
                <li>✓ 1 Campaign</li>
                <li>✓ Up to 5 Players</li>
                <li>✓ Voting Calendar</li>
              </ul>
            </div>

            <div className="bg-gradient-to-b from-purple-700 to-purple-900 rounded-3xl p-10 text-left">
              <div className="text-purple-200 font-semibold mb-3">
                PREMIUM
              </div>

              <div className="text-6xl font-black mb-2">$7</div>

              <div className="text-purple-200 mb-6">per month</div>

              <ul className="space-y-4 text-lg">
                <li>✓ Unlimited Campaigns</li>
                <li>✓ Unlimited Players</li>
                <li>✓ Notifications</li>
                <li>✓ Calendar Sync</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
