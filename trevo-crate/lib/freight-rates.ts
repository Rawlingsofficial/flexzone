// LTL freight rate model, v2. Base rates scale by weight; a distance-zone
// multiplier (derived from destination ZIP3 vs. the Dallas, TX 75201
// warehouse — see DATABASE.md site_settings seed) approximates how LTL
// carriers price by distance. Not a real carrier rate chart — replace with a
// carrier rating API for firm quotes. ZIP is required for the zone
// multiplier; without one this falls back to a Zone 3 (regional) estimate.
const ORIGIN_ZIP3 = 752;

const WEIGHT_TIERS = [
  { maxWeight: 500, min: 150, max: 300 },
  { maxWeight: 1000, min: 300, max: 500 },
  { maxWeight: 1500, min: 500, max: 700 },
  { maxWeight: 2000, min: 700, max: 900 },
  { maxWeight: Infinity, min: 900, max: 1200 },
];

const ZONE_BANDS = [
  { maxZip3Delta: 40, zone: 1, multiplier: 0.75, label: "Regional (same area)" },
  { maxZip3Delta: 120, zone: 2, multiplier: 0.9, label: "Nearby states" },
  { maxZip3Delta: 250, zone: 3, multiplier: 1.0, label: "Regional" },
  { maxZip3Delta: 400, zone: 4, multiplier: 1.15, label: "Multi-region" },
  { maxZip3Delta: 550, zone: 5, multiplier: 1.3, label: "Cross-country (near)" },
  { maxZip3Delta: 700, zone: 6, multiplier: 1.45, label: "Cross-country" },
  { maxZip3Delta: 850, zone: 7, multiplier: 1.6, label: "Cross-country (far)" },
  { maxZip3Delta: Infinity, zone: 8, multiplier: 1.75, label: "Coast-to-coast" },
];

const LIFTGATE_FEE = 100;
const RESIDENTIAL_FEE = 90;
// Additional pallets ship consolidated on one BOL, so each extra pallet
// costs meaningfully less than a standalone shipment would.
const ADDITIONAL_PALLET_RATE = 0.6;

export type FreightOptions = {
  weightLbs: number;
  destinationZip?: string;
  palletCount?: number;
  liftgate?: boolean;
  residential?: boolean;
};

export type FreightEstimate = {
  min: number;
  max: number;
  zone: number | null;
  zoneLabel: string;
  accessorialTotal: number;
};

function weightTier(weightLbs: number) {
  return (
    WEIGHT_TIERS.find((t) => weightLbs <= t.maxWeight) ?? WEIGHT_TIERS[WEIGHT_TIERS.length - 1]
  );
}

export function zoneForZip(destinationZip?: string) {
  if (!destinationZip || !/^\d{5}$/.test(destinationZip)) return null;
  const destZip3 = Number(destinationZip.slice(0, 3));
  const delta = Math.abs(destZip3 - ORIGIN_ZIP3);
  return ZONE_BANDS.find((z) => delta <= z.maxZip3Delta) ?? ZONE_BANDS[ZONE_BANDS.length - 1];
}

export function estimateFreight(options: FreightOptions): FreightEstimate {
  const {
    weightLbs,
    destinationZip,
    palletCount = 1,
    liftgate = false,
    residential = false,
  } = options;

  const tier = weightTier(weightLbs);
  const zoneBand = zoneForZip(destinationZip);
  const multiplier = zoneBand?.multiplier ?? 1;

  const pallets = Math.max(1, palletCount);
  const palletMultiplier = 1 + (pallets - 1) * ADDITIONAL_PALLET_RATE;

  const accessorialTotal = (liftgate ? LIFTGATE_FEE : 0) + (residential ? RESIDENTIAL_FEE : 0);

  return {
    min: Math.round(tier.min * multiplier * palletMultiplier + accessorialTotal),
    max: Math.round(tier.max * multiplier * palletMultiplier + accessorialTotal),
    zone: zoneBand?.zone ?? null,
    zoneLabel: zoneBand ? zoneBand.label : "Regional (no ZIP entered)",
    accessorialTotal,
  };
}
