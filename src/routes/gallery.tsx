import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Images, Film } from "lucide-react";
import { motion } from "motion/react";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Hariom Caterers" },
      {
        name: "description",
        content:
          "Real events, real food. Photos and videos of our catering craftsmanship in action.",
      },
      { property: "og:title", content: "Gallery — Hariom Caterers" },
      { property: "og:description", content: "Photos and videos of Hariom Caterers' events." },
    ],
  }),
  component: GalleryPage,
});

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    label: "Grand Feast Setup",
  },
  {
    src: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1200&q=80",
    label: "Traditional Thali",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    label: "Live Counter",
  },
  {
    src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
    label: "Mocktail Bar",
  },
  {
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
    label: "Dessert Bar",
  },
  {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80",
    label: "Paneer Delights",
  },
  {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
    label: "Master Chef Craft",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    label: "Signature Dishes",
  },
  {
    src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    label: "Indian Sweets",
  },
  {
    src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80",
    label: "Wedding Plating",
  },
  {
    src: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1200&q=80",
    label: "Buffet Setup",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    label: "Chaat Station",
  },
];

// Real, embeddable food/catering videos (Pexels + Coverr free stock).
const VIDEOS: { src: string; poster: string; label: string }[] = [
  {
    src: "https://videos.pexels.com/video-files/3196284/3196284-uhd_2560_1440_25fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    label: "Live Kitchen Action",
  },
  {
    src: "https://videos.pexels.com/video-files/3298676/3298676-hd_1920_1080_30fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    label: "Grand Buffet Spread",
  },
  {
    src: "https://videos.pexels.com/video-files/4057739/4057739-uhd_2560_1440_25fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80",
    label: "Chef's Signature Plating",
  },
  {
    src: "https://videos.pexels.com/video-files/3298687/3298687-hd_1920_1080_30fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    label: "Wedding Feast",
  },
  {
    src: "https://videos.pexels.com/video-files/4252188/4252188-uhd_2560_1440_25fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    label: "Dessert Craft",
  },
  {
    src: "https://videos.pexels.com/video-files/5836161/5836161-hd_1920_1080_30fps.mp4",
    poster:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
    label: "Mocktail Bar",
  },
];

function GalleryPage() {
  const [tab, setTab] = useState<"photos" | "videos">("photos");

  return (
    <SiteLayout>
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-gold">
              <span className="h-px w-8 bg-gold" /> Gallery <span className="h-px w-8 bg-gold" />
            </div>
            <h1 className="mt-4 text-5xl md:text-6xl font-display font-bold">
              Moments we've served.
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/85 max-w-2xl mx-auto font-light">
              A glimpse into the celebrations we've had the honor to be part of across Gujarat.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10 max-w-7xl mx-auto px-4">
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setTab("photos")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition cursor-pointer ${tab === "photos" ? "bg-primary text-primary-foreground shadow-elegant" : "bg-card text-foreground hover:bg-primary/5"}`}
          >
            <Images className="w-4 h-4" /> Photos
          </button>
          <button
            onClick={() => setTab("videos")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition cursor-pointer ${tab === "videos" ? "bg-primary text-primary-foreground shadow-elegant" : "bg-card text-foreground hover:bg-primary/5"}`}
          >
            <Film className="w-4 h-4" /> Videos
          </button>
        </div>
      </section>

      {tab === "photos" && (
        <section className="pb-16 max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-elegant transition-all border border-border/40"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-primary-foreground translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                  <div className="text-xl font-display font-bold">{img.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {tab === "videos" && (
        <section className="pb-16 max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEOS.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-elegant transition-all bg-black border border-border/40"
              >
                <video
                  src={v.src}
                  poster={v.poster}
                  controls
                  preload="none"
                  playsInline
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-card">
                  <div className="text-lg font-display font-bold text-primary">{v.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
