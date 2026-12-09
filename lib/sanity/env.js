export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityApiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";

export const hasSanityConfig = Boolean(sanityProjectId && sanityDataset);

export const configuredSanityProjectId = sanityProjectId || "missingprojectid";

export const sanityWriteToken =
  process.env.SANITY_API_WRITE_TOKEN ||
  process.env.SANITY_API_TOKEN_WRITE ||
  process.env.SANITY_API_READ_TOKEN ||
  "";

