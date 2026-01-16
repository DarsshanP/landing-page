
"use client";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#11152b]">
      {/* HERO */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-20 lg:pb-28 flex flex-col lg:flex-row items-center gap-16">
          {/* Left: copy */}
          <div className="w-full lg:w-1/2 space-y-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-orange-300 uppercase">
              Launching first in Richmond
            </p>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                Find lasting
                <br />
                friendships.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-md">
                Discover local events and communities and show up with people
                like you.
              </p>
            </div>
            <button
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#ff4b3a] px-7 py-3 text-sm font-semibold shadow-[0_14px_30px_rgba(255,75,58,0.45)] hover:translate-y-[1px] hover:shadow-[0_10px_20px_rgba(255,75,58,0.35)] transition"
              onClick={() => {
                if (typeof window !== "undefined" && (window as any).ml) {
                  (window as any).ml('show', 'UCf8V4', true);
                }
              }}
            >
              Join the Waitlist!
            </button>
          </div>

          {/* Right: phone mockup */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-[270px] sm:w-[300px] h-[540px] sm:h-[600px] rounded-[40px] bg-[#050713] shadow-[0_30px_80px_rgba(0,0,0,0.7)] p-3 flex items-center justify-center">
              {/* Inner phone body */}
              <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
                {/* Notch / status bar */}
                <div className="absolute inset-x-16 top-0 h-7 bg-[#050713] rounded-b-2xl z-20" />

                {/* Top unified event card */}
                <div className="pt-8 pb-2 px-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/20">
                    {/* Top gradient section */}
                    <div className="h-32 bg-gradient-to-br from-[#ff8a3a] via-[#ff5c54] to-[#ff3d7f]
                        relative flex items-center justify-center p-4 text-xs text-white">

                      {/* Centered icon */}
                      <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                      </div>
                      {/* Top-right badge */}
                      <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/20 text-[10px] font-medium">
                        Tonight
                      </span>
                    </div>


                    {/* Bottom white section */}
                    <div className="bg-white p-4 space-y-2 text-[11px] text-slate-600">
                      <p className="font-semibold text-[12px] text-slate-900">
                        Live Music Night
                      </p>
                      <p>The Bandito&apos;s Burrito Lounge</p>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500">
                        <span> Downtown Richmond</span>
                        <span className="mx-1">•</span>
                        <span>12 going</span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex -space-x-2">
                          <div className="w-5 h-5 rounded-full bg-[#ff8a3a] border-2 border-white" />
                          <div className="w-5 h-5 rounded-full bg-[#ff5c54] border-2 border-white" />
                          <div className="w-5 h-5 rounded-full bg-[#ff3d7f] border-2 border-white" />
                        </div>
                        <button className="text-[11px] px-4 py-1.5 rounded-full bg-[#ff4b3a] text-white font-semibold">
                          Join
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Middle card */}
                <div className="px-5 pt-0">
                  <div className="mt-3 rounded-2xl bg-slate-50 border border-slate-100 px-4 py-4 shadow-md shadow-black/10 space-y-3">

                    {/* Title row */}
                    <div className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-4 h-4 text-slate-700"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                        />
                      </svg>

                      <p className="text-[12px] text-slate-900 font-semibold">
                        Buddy Match
                      </p>
                    </div>

                    {/* User row */}
                    <div className="flex items-center justify-between gap-3">

                      {/* Avatar + text */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#ff8a3a] flex items-center justify-center text-sm text-white font-semibold shrink-0">
                          J
                        </div>

                        <div className="flex flex-col min-w-0">
                          <p className="text-[11px] text-slate-700 font-medium leading-none">
                            Jamie
                          </p>
                          <p className="text-[10px] text-slate-500 leading-none">
                            Also going to <br/> Live Music Night
                          </p>
                        </div>
                      </div>

                      {/* Button */}
                      <button className="text-[10px] px-3 py-1 rounded-full bg-[#ff4b3a] text-white font-semibold shrink-0 whitespace-nowrap">
                        Say hi
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom card */}
                <div className="px-5 mt-4">
                  <div className="rounded-2xl bg-[#141733] text-white px-4 py-3 text-[10px] flex flex-col gap-4 shadow-lg shadow-black/25">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[9px]">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
                          </svg>
                        </span>
                        <p className="text-[11px] font-semibold">
                          Richmond Foodies
                        </p>
                      </div>
                      <span className="text-[9px] text-white/70">
                        24 online
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/10 px-3 py-2">
                      <p>Who&apos;s down for brunch tomorrow?</p>
                    </div>
                  </div>
                </div>
                <div className="px-5 mt-4">
                  <div className="rounded-2xl bg-[#191d40] text-white px-4 py-3 text-[10px] flex flex-col gap-4 shadow-lg shadow-black/25">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[9px]">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
                          </svg>
                        </span>
                        <p className="text-[11px] font-semibold">
                          Music Club
                        </p>
                      </div>
                      <span className="text-[9px] text-white/70">
                        16 online
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/10 px-3 py-2">
                      <p>Who&apos;s down for brunch tomorrow?</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FEATURES STRIP */}
      <section className="bg-[#141733] py-10">
        <div className="max-w-5xl mx-auto px-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-center text-xs text-slate-200">
          <Feature
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
            }
            title="Built with local venues"
            body="Real spots, real people."
          />
          <Feature
            icon={
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
            }
            title="Weekly events"
            body="Something new every day."
          />
          <Feature
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
              </svg>
            }
            title="Buddy matching"
            body="Never go alone."
          />
          <Feature
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
              </svg>
            }
            title="Community + chat"
            body="Stay connected."
          />
        </div>
      </section>
    </div>
  );
}

type FeatureProps = {
  icon: React.ReactNode;
  title: string;
  body: string;
};


function Feature({ icon, title, body }: FeatureProps) {
  return (
    <div className="space-y-3">
      <div className="mx-auto w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ff8a3a] via-[#ff5c54] to-[#ff3d7f] flex items-center justify-center text-lg">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-[11px] text-slate-400 mt-1">{body}</p>
      </div>
    </div>
  );
}

