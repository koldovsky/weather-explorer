import { z } from "zod";

export const GeoLocationSchema = z.object({
  id: z.number(),
  name: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  country: z.string().optional(),
  country_code: z.string().optional(),
  admin1: z.string().optional(),
  admin2: z.string().optional(),
  population: z.number().optional(),
  timezone: z.string().optional(),
  feature_code: z.string().optional(),
});

export const GeocodingResponseSchema = z.object({
  results: z.array(GeoLocationSchema).optional(),
  generationtime_ms: z.number().optional(),
});

export type GeoLocation = z.infer<typeof GeoLocationSchema>;
export type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>;
