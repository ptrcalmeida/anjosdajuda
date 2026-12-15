import { MetadataRoute } from "next";
import petsData from "@/data/pets.json";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const pages: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date("2026-12-15"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/castracao`, lastModified: new Date("2026-12-15"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/adote`, lastModified: new Date("2026-12-15"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/doe`, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/apadrinhamento`, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/parceria`, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/quem-somos`, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/transparencia`, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/como-ajudar`, lastModified: new Date("2026-12-15"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contato`, lastModified: new Date("2026-12-15"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/privacidade`, lastModified: new Date("2026-12-15"), changeFrequency: "yearly", priority: 0.3 },
  ];
  const pets: MetadataRoute.Sitemap = petsData
    .filter((p) => p.status === "available" || p.status === "fostered")
    .map((p) => ({ url: `${base}/adote/${p.id}`, changeFrequency: "monthly", priority: 0.6 }));
  return [...pages, ...pets];
}
