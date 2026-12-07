import cloudAmplifyImage from "../assets/cloud-amplify.webp";
import marketingAttributionImage from "../assets/marketing-attribution.webp";
import tradeReconciliationImage from "../assets/trade-reconciliation.webp";
import operationsRoomImage from "../assets/operations-room.webp";
import workingSessionImage from "../assets/working-session.webp";
import decisionPathImage from "../assets/decision-path.webp";
import openDoorImage from "../assets/open-door.webp";

export const siteImages = {
  operationsRoom: operationsRoomImage,
  workingSession: workingSessionImage,
  decisionPath: decisionPathImage,
  openDoor: openDoorImage,
} as const;

export const services = [
  [
    "01",
    "Strategic Process Automation",
    "We map where work stalls or gets repeated, simplify the process, and automate the steps that follow clear rules. Approvals and exceptions go to the people responsible for them.",
    "Control the handoffs",
  ],
  [
    "02",
    "Real-Time Analytics",
    "We start with how quickly a team can act, then build the reporting, alerts, or workflows that deliver the right signal in time.",
    "Act on the signal",
  ],
  [
    "03",
    "Legacy Data Modernization & Observability",
    "We replace fragile parts of the stack in stages and verify that critical reports still reconcile. We add monitoring for late data, quality checks for bad records, and lineage to show what a failure affects.",
    "Catch data issues early",
  ],
] as const;

export const caseStudies = [
  {
    slug: "cloud-amplify",
    label: "Solution example / Cloud Amplify",
    title: "Modernize the stack. Keep reporting steady.",
    result:
      "A phased cloud migration for teams that need to replace legacy pipelines while keeping critical reporting dependable.",
    metric: "Focus / Phased migration",
    accent: "yellow",
    image: cloudAmplifyImage,
  },
  {
    slug: "marketing-attribution",
    label: "Solution example / Marketing Attribution",
    title: "Connect campaign spend to revenue.",
    result:
      "An attribution approach for marketing and finance teams deciding where to put the next dollar.",
    metric: "Focus / Spend to revenue",
    accent: "blue",
    image: marketingAttributionImage,
  },
  {
    slug: "trade-reconciliation",
    label: "Solution example / Trade Reconciliation",
    title: "Give every trade break a path to resolution.",
    result:
      "A reconciliation workflow that matches trade records and gives operations teams a clear way to investigate exceptions.",
    metric: "Focus / Exception routing",
    accent: "green",
    image: tradeReconciliationImage,
  },
] as const;

export const pageMeta: Record<string, [string, string]> = {
  home: [
    "Sparta | Strategic Process Automation & Real Time Analytics",
    "Modernize legacy data stacks, automate critical workflows, and put real-time analytics and AI to work with Sparta.",
  ],
  about: [
    "About Sparta | Strategic Process Automation & Real Time Analytics",
    "Learn how Sparta works with analytics, marketing, finance, and executive teams to build stronger systems.",
  ],
  brand: [
    "Sparta Brand Lab | Logo, Color & Typography",
    "Compare the Sparta wordmark and emblem in Signal Yellow, Warm Blue, and Warm Green.",
  ],
  "assessment-data": [
    "Data Maturity Assessment | Sparta",
    "Explore how a data maturity assessment can identify gaps in data quality, freshness, access, and ownership.",
  ],
  "assessment-ai": [
    "AI Readiness Assessment | Sparta",
    "Explore how to choose an AI use case, assess data and oversight, and define what a first pilot should prove.",
  ],
  "case-cloud-amplify": [
    "Cloud Amplify | Cloud Data Modernization Example | Sparta",
    "Explore a phased approach to migrating legacy pipelines, validating key reports, and monitoring data quality during a cloud migration.",
  ],
  "case-marketing-attribution": [
    "Marketing Attribution Example | Sparta",
    "Explore how to connect campaign spend and CRM revenue, compare attribution models, and give marketing and finance a common view.",
  ],
  "case-trade-reconciliation": [
    "Trade Reconciliation Automation Example | Sparta",
    "Explore how to match trade records, route exceptions, and document resolutions for reconciliation and close.",
  ],
};

export const brandDirections = [
  [
    "Signal Yellow",
    "brand-yellow",
    "The primary palette. Bright yellow draws attention to the emblem and key actions.",
  ],
  [
    "Warm Blue",
    "brand-blue",
    "A quieter accent for cloud, platform, and architecture stories.",
  ],
  [
    "Warm Green",
    "brand-green",
    "An accent for workflows, system health, and operational progress.",
  ],
  [
    "Signal Red",
    "brand-red",
    "A disciplined accent for action, risk, and high-stakes decisions.",
  ],
] as const;
