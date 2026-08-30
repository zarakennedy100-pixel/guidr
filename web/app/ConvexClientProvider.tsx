"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";

const convexDeploymentUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

// Created once at module scope so the websocket is shared across renders.
const convexReactClient = convexDeploymentUrl
  ? new ConvexReactClient(convexDeploymentUrl)
  : null;

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  // Without a deployment URL (e.g. a preview build before Convex is linked)
  // the page still renders; the waitlist form reports the misconfiguration.
  if (!convexReactClient) {
    return <>{children}</>;
  }

  return <ConvexProvider client={convexReactClient}>{children}</ConvexProvider>;
}
