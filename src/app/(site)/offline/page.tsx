import Link from "next/link";
import { WifiOff } from "lucide-react";

export const metadata = { title: "Offline — Mohamed Nitro" };

export default function Offline() {
  return (
    <main className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-brand/30 bg-brand/10 text-brand">
          <WifiOff size={28} />
        </span>
        <h1 className="mt-6 text-3xl font-bold">You&apos;re offline</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
          This page isn&apos;t saved yet. Pages you&apos;ve already opened still work — reconnect to see the rest.
        </p>
        <Link href="/" className="btn-primary mt-6">Back to home</Link>
      </div>
    </main>
  );
}
