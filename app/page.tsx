'use client';

import ThanosButton from "@/components/ThanosButton";

export default function Home() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-black" suppressHydrationWarning>
            <div className="text-center space-y-12" suppressHydrationWarning>
                <div className="space-y-4">
                    <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                        Thanos Snap Button
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Click the button and watch it disintegrate into dust...
                    </p>
                </div>

                <div className="flex flex-col items-center gap-8">
                    <ThanosButton
                        className="px-12 py-6 text-2xl font-bold text-white bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-2xl shadow-2xl hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300 border-2 border-yellow-400/50"
                        onSnapComplete={() => {
                            setTimeout(() => {
                                window.location.reload();
                            }, 1000);
                        }}
                    >
                        ✨ Snap Me ✨
                    </ThanosButton>

                    <div className="text-sm text-gray-500 max-w-md">
                        <p>
                            This button uses html2canvas to capture the button's appearance,
                            then creates particles that animate away using framer-motion,
                            simulating the Thanos snap effect.
                        </p>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <ThanosButton
                        className="px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
                    >
                        Button 1
                    </ThanosButton>

                    <ThanosButton
                        className="px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl shadow-lg hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300"
                    >
                        Button 2
                    </ThanosButton>

                    <ThanosButton
                        className="px-6 py-3 text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl shadow-lg hover:shadow-rose-500/50 hover:scale-105 transition-all duration-300"
                    >
                        Button 3
                    </ThanosButton>
                </div>
            </div>
        </main>
    );
}
