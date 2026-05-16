export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff] bg-opacity-10 border border-[#58a6ff] border-opacity-30 rounded-full px-4 py-1 text-[#58a6ff] text-sm mb-6">
          Discord Stage Bot
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Manage Speaker Queues in Discord Stages
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Automated hand-raising, time limits, and speaker rotation for your Discord stage channels. Keep events running smoothly.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg hover:bg-opacity-90 transition-opacity"
        >
          Get Started — $9/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#161b22] rounded-lg p-4">
            <div className="text-[#58a6ff] text-2xl font-bold">✋</div>
            <div className="text-sm text-[#8b949e] mt-1">Hand Raising</div>
          </div>
          <div className="bg-[#161b22] rounded-lg p-4">
            <div className="text-[#58a6ff] text-2xl font-bold">⏱</div>
            <div className="text-sm text-[#8b949e] mt-1">Time Limits</div>
          </div>
          <div className="bg-[#161b22] rounded-lg p-4">
            <div className="text-[#58a6ff] text-2xl font-bold">🔄</div>
            <div className="text-sm text-[#8b949e] mt-1">Auto Rotation</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] text-sm font-semibold uppercase tracking-wide mb-2">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$9<span className="text-lg text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to run great stage events</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited stage channels",
              "Configurable time limits per speaker",
              "Automated queue rotation",
              "Real-time dashboard monitoring",
              "Slash command controls",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-semibold py-3 rounded-lg hover:bg-opacity-90 transition-opacity"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How does the queue work?</h3>
            <p className="text-[#8b949e] text-sm">Members use a slash command to raise their hand. The bot adds them to the queue and automatically invites the next speaker when the current speaker's time is up or they step down.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I customize time limits?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can set per-channel time limits from 1 to 60 minutes via the dashboard or slash commands. Moderators can also extend time for individual speakers on the fly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">What permissions does the bot need?</h3>
            <p className="text-[#8b949e] text-sm">The bot needs Manage Stage Channels and Move Members permissions to control speaker slots. It only operates in stage channels you explicitly configure.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
