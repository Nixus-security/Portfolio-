"use client";

import dynamic from "next/dynamic";

export const ServicesStageLoader = dynamic(() => import("./Stage").then((m) => m.ServicesStage), { ssr: false });
