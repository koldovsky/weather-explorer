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

export const DailyForecastSchema = z.object({
  time: z.array(z.string()),
  weather_code: z.array(z.number()),
  temperature_2m_max: z.array(z.number()),
  temperature_2m_min: z.array(z.number()),
  precipitation_probability_max: z.array(z.number()),
  wind_speed_10m_max: z.array(z.number()),
  sunrise: z.array(z.string()),
  sunset: z.array(z.string()),
});

export const HourlyForecastSchema = z.object({
  time: z.array(z.string()),
  temperature_2m: z.array(z.number()),
  weather_code: z.array(z.number()).optional(),
});

export const ForecastResponseSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  timezone: z.string(),
  timezone_abbreviation: z.string().optional(),
  utc_offset_seconds: z.number().optional(),
  daily: DailyForecastSchema,
  hourly: HourlyForecastSchema,
});

export type DailyForecast = z.infer<typeof DailyForecastSchema>;
export type HourlyForecast = z.infer<typeof HourlyForecastSchema>;
export type ForecastResponse = z.infer<typeof ForecastResponseSchema>;
