"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace("/library");
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center bg-black">
      <div className="text-zinc-500 animate-pulse">Abriendo cancionero...</div>
    </div>
  );
}
