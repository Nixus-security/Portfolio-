"use client";

import dynamic from "next/dynamic";

export const StageLoader = dynamic(() => import("./ScrollStage").then((m) => m.ScrollStage), { ssr: false });
