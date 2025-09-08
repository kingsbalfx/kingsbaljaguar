import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-transparent py-4 px-6 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <img src="/logo.svg" alt="KINGSBALFX" className="h-10 w-10" />
        <div className="text-white font-bold">KINGSBALFX</div>
      </div>
      <nav>
        <Link href="/">
          <a className="text-gray-200 hover:text-white px-3">Home</a>
        </Link>
        <Link href="/pricing">
          <a className="text-gray-200 hover:text-white px-3">Pricing</a>
        </Link>
        <Link href="/login">
          <a className="text-gray-200 hover:text-white px-3">Login</a>
        </Link>
      </nav>
    </header>
  );
}
