# Comfort Wash — Asset Inventory & Mapping

Generated after recursive inspection and visual preview of `C:\Users\IKA\comfort-wash\ComfortWash-Assets\`.

## 1. Summary

- **Photos (`photos/`)**: 20 JPEG files (`.jpg`)
  - 7 Portrait product studio shots (`895×1120`, aspect ratio `0.799` / ~4:5, 425–563 KB)
  - 7 Landscape product lifestyle/context shots (`1344×756` or `1376×768`, 16:9, 523–755 KB)
  - 1 Full-collection hero/group shot (`1344×756`, 16:9, 778 KB)
  - 2 Liquid/foam texture shots (`1344×756`, 16:9, 620–755 KB)
  - 3 Interior environment shots for Homes, Schools, and Offices (`1344×756` / `1376×768`, 16:9, 689–808 KB)
- **Videos (`videos/`)**: 5 MP4 files (H.264, `1280×720`, 24 fps, 2.84–4.86 MB)
- **Extracted Sequences (`output/*-frames/`)**: 5 WebP frame sequences (1280×720, 24 fps, 120 or 168 frames each; ZIP archives are excluded from web delivery)

---

## 2. Photo Inventory & Section Mapping

### Product Photography (All 7 Official Categories Covered)

| Product | Portrait Studio (`895×1120`, ~4:5) | Size | Landscape Context (`16:9`) | Size | Usage |
|---|---|---|---|---|---|
| **Liquid Soap** | `Liquid_soap_bottle_on_studio_8b6bca2b.jpg` | 424.8 KB | `Green_liquid_soap_flowing_around…_a488e6f5.jpg` (1376×768) | 604.9 KB | Product card, PDP gallery, Hero fallback |
| **Liquid Air Freshener** | `Air_freshener_product_advertisement_639e0821.jpg` | 521.1 KB | `Air_freshener_bottle_on_table_f57a3e9c.jpg` (1344×756) | 565.0 KB | Product card, PDP gallery |
| **Bleach** | `Bleach_container_product_photograph_41f38cb6.jpg` | 438.5 KB | `Bleach_container_on_white_tile_7228a0fd.jpg` (1344×756) | 586.1 KB | Product card, PDP gallery |
| **Izal** | `Izal_household_cleaning_liquid_b…_d8a94b94.jpg` | 436.5 KB | `Disinfectant_bottle_on_counter_078e0257.jpg` (1344×756) | 600.5 KB | Product card, PDP gallery |
| **Body Vaseline** | `Comfort_Wash_body_vaseline_jar_f09e9cc9.jpg` | 461.4 KB | `Petroleum_jelly_cosmetic_jar_adv…_9a7779a7.jpg` (1344×756) | 549.1 KB | Product card, PDP gallery |
| **Hair Shampoo** | `Shampoo_bottle_product_photograph_10bbb92a.jpg` | 563.4 KB | `Shampoo_bottle_in_bathroom_48df50cd.jpg` (1344×756) | 656.4 KB | Product card, PDP gallery |
| **Hair Conditioner** | `Hair_conditioner_bottle_on_display_11a6c4e1.jpg` | 441.4 KB | `Cream_ribbon_flowing_on_surface_4ceb2213.jpg` (1344×756) | 523.0 KB | Product card, PDP gallery |

### Brand, Texture & Environment Photography

| Filename | Dimensions | Size | Visual Content (Verified) | Mapped Section |
|---|---|---|---|---|
| `Cleaning_and_personal_care_products_1199f49c (1).jpg` | 1344×756 | 777.8 KB | All 7 Comfort Wash products arranged on stone plinths with green water splash | Chapter 3 & 4 fallback, About Us, OG image |
| `Emerald_liquid_waves_flowing_bac…_d46e2fb1.jpg` | 1344×756 | 620.0 KB | Luminous emerald green liquid waves with floating bubbles | Background texture / Chapter 1–2 transition |
| `Green_liquid_stream_transforming…_1d1530ca.jpg` | 1344×756 | 754.5 KB | Green liquid stream splashing into white foam and bubbles | Chapter 2 fallback / Why Comfort Wash |
| `Modern_living_room_with_sunlight_46522909.jpg` | 1344×756 | 753.2 KB | Sunlit modern living room with indoor plants | Section 07 — Who We Serve: Homes |
| `remove_all_plants_ddcc255d.jpg` | 1376×768 | 688.8 KB | Bright modern office workspace with green/wood accents *(filename misleading; verified visually)* | Section 07 — Who We Serve: Offices |
| `Modern_school_classroom_interior_4ee048fe.jpg` | 1376×768 | 807.6 KB | Clean, sunlit school classroom interior | Section 07 — Who We Serve: Schools |

> **Note on Gaps:** There is no dedicated retail/commercial store interior photo for "Businesses" in Section 07. We will reuse `Cleaning_and_personal_care_products_1199f49c (1).jpg` (full commercial lineup) for Businesses/Retailers, clearly documented in the asset manifest. Also, no standalone vector Comfort Wash logo file was supplied; we will craft a clean typographic/SVG brand mark inspired by the packaging wordmark.

---

## 3. Video & Scroll Sequence Mapping

All 5 sequences are `1280×720` at `24 fps`:

| Sequence Name | Video (`videos/*.mp4`) | Frames (`output/*-frames/`) | Frame Count | Duration | Total WebP Size | Mapped Section & Delivery Strategy |
|---|---|---|---|---|---|---|
| **hero-intro** | `hero-intro.mp4` (2.84 MB) | `hero-intro-frames/` | 120 | 5.0s | 4.74 MB | **Chapter 01 (Hero)**: Canvas scroll-scrubbed WebP sequence on desktop (progressive preload); static poster + subtle CSS motion on mobile/reduced-motion |
| **liquid-transformation** | `liquid-transformation.mp4` (4.53 MB) | `liquid-transformation-frames/` | 120 | 5.0s | 6.01 MB | **Chapter 02 (The Formula)**: Canvas scroll-scrubbed WebP sequence on desktop; static foam/liquid image on mobile/reduced-motion |
| **product-reveal** | `product-reveal.mp4` (3.85 MB) | `product-reveal-frames/` | 120 | 5.0s | 7.95 MB | **Chapter 03 (The Collection)**: Canvas scroll-scrubbed WebP sequence introducing the 7 products; static group shot on mobile/reduced-motion |
| **final-reveal** | `final-reveal.mp4` (4.86 MB) | `final-reveal-frames/` | 168 | 7.0s | 13.64 MB | **Chapter 04 (The Reveal)**: Pinned canvas scroll-scrubbed pull-back of all 7 products |
| **home-experience** | `home-experience.mp4` (4.20 MB) | `home-experience-frames/` | 168 | 7.0s | 10.16 MB | **Section 07 / Brand Story**: Continuous muted auto-playing HTML5 `<video>` (with `Modern_living_room_with_sunlight_46522909.jpg` poster) for smooth ambient motion |
