'use client'

import { PWAProvider } from "next-pwa-pack";

interface Props {
  children: React.ReactNode;
}

export default function ClientPWAProvider({ children }: Props) {
  // Fast Refresh needs the current HTML and webpack chunks on every request.
  if (process.env.NODE_ENV !== "production") return <>{children}</>;
  return <PWAProvider>{children}</PWAProvider>;
}
