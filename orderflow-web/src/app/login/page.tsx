"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("nuwan@shop.lk");
  const [password, setPassword] = useState("••••••••••••");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    router.push("/dashboard");
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Dark left panel */}
      <div className="flex flex-col justify-between bg-[#11141A] p-10 text-white lg:p-14">
        <div className="flex items-center gap-3">
          <Image src="/logo-mark.svg" alt="OrderFlow" width={36} height={36} />
          <div>
            <div className="text-base font-bold">OrderFlow</div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Ops Console
            </div>
          </div>
        </div>

        <div className="my-12 max-w-md space-y-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Every order, every channel, one dashboard.
          </h1>
          <p className="text-sm leading-6 text-zinc-400">
            Capture leads from Meta, Google, TikTok and WhatsApp, deliver with
            your own riders or a courier partner, and keep the customer informed
            automatically.
          </p>

          <div className="space-y-4 pt-2 text-sm">
            <div className="rounded-[12px] border border-white/10 bg-white/5 p-4">
              <div className="font-semibold text-white">Unified lead inbox</div>
              <div className="text-xs text-zinc-400">
                Ad leads and WhatsApp messages become orders in two clicks.
              </div>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-white/5 p-4">
              <div className="font-semibold text-white">Hybrid delivery</div>
              <div className="text-xs text-zinc-400">
                Own riders for the city, courier APIs for everywhere else.
              </div>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-white/5 p-4">
              <div className="font-semibold text-white">
                Automatic customer SMS
              </div>
              <div className="text-xs text-zinc-400">
                A message and a live tracking link at every status change.
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-zinc-500">OrderFlow · Ops Console</div>
      </div>

      {/* Light right panel */}
      <div className="flex items-center justify-center bg-[#F3F1EC] p-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-[14px] border border-black/10 bg-white p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#11141A]">
            Sign in
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Welcome back. Use your workspace account.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700">
                Work email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full rounded-[9px] border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF5B29]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-[9px] border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#FF5B29]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-[9px] bg-[#FF5B29] py-2.5 text-sm font-semibold text-white hover:bg-[#e54e20]"
            >
              Sign in
            </button>

            <div className="relative py-2 text-center text-xs text-zinc-400">
              <span className="bg-white px-2">OR</span>
            </div>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="w-full rounded-[9px] border border-zinc-200 bg-white py-2.5 text-sm font-medium text-[#11141A] hover:bg-zinc-50"
            >
              Continue with Google
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Riders should use the <strong>OrderFlow Rider</strong> mobile app.
          </p>
        </form>
      </div>
    </div>
  );
}
