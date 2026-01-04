"use client"

export default function Skeleton() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#020617] overflow-hidden">
      {/* 1. Navbar Skeleton */}
      <div className="fixed top-0 w-full py-8 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="h-8 w-12 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-pulse" />
          <div className="flex gap-8">
            <div className="h-4 w-60 bg-zinc-100 dark:bg-zinc-900 rounded-full animate-pulse hidden md:block" />
            <div className="h-8 w-8 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* 2. Hero Skeleton (Mirrors your centered layout) */}
      <section className="h-screen w-full flex flex-col justify-center items-center px-6 relative">
        {/* Background "Liza" Watermark Skeleton */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
          <div className="h-[20vw] w-[60vw] bg-zinc-400 dark:bg-zinc-700 rounded-3xl animate-pulse" />
        </div>

        <div className="max-w-7xl w-full flex flex-col items-center text-center z-10 space-y-8">
          {/* Full Name line */}
          <div className="h-4 w-48 bg-zinc-100 dark:bg-zinc-900 rounded-full animate-pulse" />
          
          {/* Main Headline line 1 & 2 */}
          <div className="space-y-4">
            <div className="h-20 md:h-32 w-[60vw] bg-zinc-200 dark:bg-zinc-800 rounded-2xl animate-pulse" />
            <div className="h-20 md:h-32 w-[40vw] bg-zinc-200 dark:bg-zinc-800 rounded-2xl animate-pulse" />
          </div>

          {/* Subtitle line */}
          <div className="h-4 w-64 bg-zinc-100 dark:bg-zinc-900 rounded-full animate-pulse" />

          {/* Buttons area */}
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <div className="h-16 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
            <div className="h-16 w-48 border-2 border-zinc-100 dark:border-zinc-900 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* 3. Section Skeletons (Journey/Tech) */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        <div className="h-[400px] w-full bg-zinc-50 dark:bg-zinc-900/30 rounded-[3rem] animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  )
}
