function Hero() {
    return (
        <section className="bg-slate-50">
            <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col items-center justify-center gap-12 px-4 py-14 sm:px-6 sm:py-16 md:py-20 lg:flex-row lg:gap-16 lg:px-8">
                <div className="w-full max-w-2xl text-center lg:w-1/2 lg:text-left">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">
                        SmartTask workspace
                    </p>

                    <h1 className="text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
                        Manage your tasks smarter
                    </h1>

                    <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg lg:mx-0">
                        Organize, track, and complete your work efficiently with SmartTask.
                        Keep priorities clear and move from idea to done without the clutter.
                    </p>

                    <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                        <button className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            Get Started
                        </button>

                        <button className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-800 shadow-sm transition hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2">
                            Watch Demo
                        </button>
                    </div>
                </div>

                <div className="w-full max-w-xl lg:w-1/2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 sm:p-6">
                        <div className="mb-5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold text-slate-500">Today</p>
                                <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">
                                    Project board
                                </h2>
                            </div>
                            <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                                82% done
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                            {["Backlog", "In progress", "Done"].map((column, index) => (
                                <div key={column} className="rounded-xl bg-slate-100 p-3">
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-700">
                                            {column}
                                        </span>
                                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                                    </div>

                                    <div className="space-y-3">
                                        {[0, 1, 2].map((item) => (
                                            <div
                                                key={item}
                                                className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm"
                                            >
                                                <div className="mb-3 h-2 w-3/4 rounded-full bg-slate-200" />
                                                <div className="h-2 w-1/2 rounded-full bg-slate-200" />
                                                <div className="mt-4 h-1.5 rounded-full bg-slate-100">
                                                    <div
                                                        className="h-1.5 rounded-full bg-blue-500"
                                                        style={{ width: `${45 + index * 15 + item * 5}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl bg-blue-600 p-4 text-white">
                                <p className="text-sm text-blue-100">Completed tasks</p>
                                <p className="mt-1 text-3xl font-bold">128</p>
                            </div>
                            <div className="rounded-xl bg-slate-900 p-4 text-white">
                                <p className="text-sm text-slate-300">Team focus time</p>
                                <p className="mt-1 text-3xl font-bold">24h</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
