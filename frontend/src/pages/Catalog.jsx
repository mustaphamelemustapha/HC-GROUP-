import React, { useState, useEffect, useRef } from 'react';
import { 
  Layers, Sparkles, Plus, ShoppingBag, 
  MessageCircle, Check, X, RotateCcw,
  Ruler, Calculator, CheckCircle2, Play, Video, Eye
} from 'lucide-react';

// Complete local showroom fallback dataset matching backend/database/seed.sql (41 verified HC-ASSETS items)
const FALLBACK_CATALOG_PRODUCTS = [
  {
    "id": "prod_door_pivot",
    "name": "Monolithic Oxidized Copper Pivot Door",
    "description": "Grand 2.8m architectural pivot entrance portal featuring textured hand-hammered copper cladding, solid walnut core, and high-security biometric multi-point locking.",
    "sku_prefix": "DR-PVT",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_1.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_pivot_std",
        "product_id": "prod_door_pivot",
        "sku": "DR-PVT-COPPER-28",
        "price_markup": 3850000.0,
        "stock_quantity": 10,
        "weight_kg": 210.0,
        "volume_m3": 1.8,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2800mm (H) x 1500mm (W) x 100mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Patinated Matte Copper & Natural Oil Rubbed Walnut"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 (S1-d0)"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Max Pivot Weight Capacity: 350kg (Heavy-Duty German Floor Closer)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid American Walnut Core & Hand-Hammered Textured Copper"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 3,
            "unit_price": 3500000.0
          },
          {
            "min_quantity": 5,
            "unit_price": 3200000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_door_french",
    "name": "Aurelia Slim Steel French Double Doors",
    "description": "Architectural slim-profile carbon steel frame double glass entrance doors with matte black powder coat and double-glazed tempered Low-E acoustic glass.",
    "sku_prefix": "DR-FRN",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_2.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_french_std",
        "product_id": "prod_door_french",
        "sku": "DR-FRN-STEEL-26",
        "price_markup": 2650000.0,
        "stock_quantity": 12,
        "weight_kg": 140.0,
        "volume_m3": 1.1,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2600mm (H) x 1800mm (W) x 50mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Architectural Matte Black Powder Coat"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Wind Load Resistance: Class 4 (EN 12210)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Precision Carbon Steel & Double Tempered Low-E Glass"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_sliding",
    "name": "Minimalist Thermal-Break Sliding Portal",
    "description": "High-performance sliding glass portal with soft-close concealed tracks and multi-point automated locking, engineered for floor-to-ceiling panoramic spans.",
    "sku_prefix": "DR-SLD",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_3.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_sliding_std",
        "product_id": "prod_door_sliding",
        "sku": "DR-SLD-THERM-24",
        "price_markup": 2200000.0,
        "stock_quantity": 14,
        "weight_kg": 115.0,
        "volume_m3": 0.9,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2400mm (H) x 2400mm (W) x 65mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Anodized Charcoal Gray"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Acoustic Damping: 42 dB Noise Attenuation"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Thermally Broken Architectural Aluminum & Triple Glazed Glass"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_classic",
    "name": "Imperial Hand-Carved European Oak Portal",
    "description": "Traditional solid Slavonian European oak entry door with hand-carved classical reliefs, gold leaf accents, and heavy forged brass locksets.",
    "sku_prefix": "DR-OAK",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_4.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_classic_std",
        "product_id": "prod_door_classic",
        "sku": "DR-OAK-IMPERIAL-24",
        "price_markup": 3400000.0,
        "stock_quantity": 8,
        "weight_kg": 150.0,
        "volume_m3": 1.2,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2400mm (H) x 1200mm (W) x 80mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Rubbed Antique Walnut Stain & 24K Gold Leaf Accents"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B2"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "150kg Leaf Weight with Heavy Quad-Ball Bearing Hinges"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid Slavonian White Oak & Solid Cast Brass Hardware"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_flush",
    "name": "Concealed Frame Invisible Interior Door",
    "description": "Sub-millimeter aluminum concealed jamb wall-integrated interior doors with 3D adjustable magnetic latch, primed for seamless wall finish matching.",
    "sku_prefix": "DR-FLS",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_5.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_flush_std",
        "product_id": "prod_door_flush",
        "sku": "DR-FLS-INVIS-24",
        "price_markup": 1250000.0,
        "stock_quantity": 30,
        "weight_kg": 48.0,
        "volume_m3": 0.35,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2400mm (H) x 900mm (W) x 45mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Pre-Primed for Direct Wall Plaster or Paint Matching"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Tested to 200,000 Continuous Operating Cycles"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Honeycomb Wood Core & Concealed Extruded Aluminum Jamb"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 10,
            "unit_price": 1100000.0
          },
          {
            "min_quantity": 20,
            "unit_price": 950000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_door_glass",
    "name": "Acid-Etched Reeded Glass Privacy Door",
    "description": "Architectural reeded fluted tempered glass interior door with brushed champagne gold perimeter frame and ergonomic solid brass lever hardware.",
    "sku_prefix": "DR-GLS",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_6.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_glass_std",
        "product_id": "prod_door_glass",
        "sku": "DR-GLS-REED-22",
        "price_markup": 1450000.0,
        "stock_quantity": 18,
        "weight_kg": 65.0,
        "volume_m3": 0.45,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2200mm (H) x 900mm (W) x 42mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Translucent Reeded Satin & Brushed Champagne Gold"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible Glass"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Heavy-Duty Hydraulic Patch Fittings (120kg Rated)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "12mm Acid-Etched Reeded Tempered Safety Glass & Brass Stiles"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_bronze",
    "name": "Smoked Bronze Armored Executive Entryway",
    "description": "Bespoke oversized residential security entrance faced with hand-patinated smoked architectural bronze over an aircraft-grade reinforced steel core.",
    "sku_prefix": "DR-BRZ",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_7.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_bronze_std",
        "product_id": "prod_door_bronze",
        "sku": "DR-BRZ-ARMOR-30",
        "price_markup": 4500000.0,
        "stock_quantity": 6,
        "weight_kg": 260.0,
        "volume_m3": 2.1,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3000mm (H) x 1600mm (W) x 110mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Burnished Smoked Architectural Bronze"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "60-Minute Fire Integrity Rated"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "EN 1627 RC4 Burglar-Resistant Structural Rating"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Aircraft-Grade Steel Security Core & Patinated Bronze Cladding"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_armored",
    "name": "Heavy Armored Security Vault Pivot Portal",
    "description": "Class 4 high-security entrance door with internal steel ballistic lattice, 14-point computerized locking bolts, and continuous acoustic drop seals.",
    "sku_prefix": "DR-SEC",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_8.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_armored_std",
        "product_id": "prod_door_armored",
        "sku": "DR-SEC-VAULT-28",
        "price_markup": 5200000.0,
        "stock_quantity": 5,
        "weight_kg": 320.0,
        "volume_m3": 2.4,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2800mm (H) x 1400mm (W) x 120mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Matte Obsidian Steel & Dark Walnut Veneer"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "90-Minute Fire Rated (EI90)"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "14-Point Motorized Deadbolt Vault Locking"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Ballistic Steel Internal Lattice & Acoustic Timber Exterior"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_walnut_pivot",
    "name": "Acoustic Slat American Walnut Pivot Door",
    "description": "Contemporary entrance door featuring vertical solid American walnut acoustic fluting and German concealed hydraulic 360° fluid pivot floor spring.",
    "sku_prefix": "DR-WAL",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_9.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_walnut_pivot_std",
        "product_id": "prod_door_walnut_pivot",
        "sku": "DR-WAL-SLAT-28",
        "price_markup": 3600000.0,
        "stock_quantity": 9,
        "weight_kg": 190.0,
        "volume_m3": 1.6,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2800mm (H) x 1350mm (W) x 90mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "UV-Stabilized Natural Satin Walnut Oil"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Concealed 360° Hydraulic Pivot (300kg Capacity)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Kiln-Dried Solid American Walnut Ribs & Steel Subframe"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_door_teak",
    "name": "Louvered Natural Aged Teak Villa Door",
    "description": "Weather-resistant Burmese aged teak exterior entrance door with integrated insect ventilation mesh, marine-grade seals, and brushed bronze hardware.",
    "sku_prefix": "DR-LOU",
    "category_id": "cat_doors",
    "image_url": "/assets/products/door_10.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Doors & Entries",
    "variants": [
      {
        "id": "var_door_teak_std",
        "product_id": "prod_door_teak",
        "sku": "DR-LOU-TEAK-24",
        "price_markup": 3100000.0,
        "stock_quantity": 7,
        "weight_kg": 160.0,
        "volume_m3": 1.3,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2400mm (H) x 1100mm (W) x 70mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Rubbed Marine Teak Oil"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B2"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Tropical Monsoon & Harmattan Weather-Sealed"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Aged Burmese Plantation Teak & Marine Bronze Mesh"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_isfahan",
    "name": "Royal Isfahan Hand-Knotted Silk & Wool Rug",
    "description": "Museum-grade floor covering woven with 80% New Zealand highland wool and pure mulberry silk relief, boasting 1,200,000 knots/m² in royal midnight navy and gold.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_1.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/carpets/carpet_showcase.mp4",
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_isfahan_3x2",
        "product_id": "prod_carpet_isfahan",
        "sku": "HC-CRPT-ISF-3020",
        "price_markup": 1850000.0,
        "stock_quantity": 15,
        "weight_kg": 22.0,
        "volume_m3": 0.18,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3000mm (L) x 2000mm (W) x 12mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Lustrous Silk Sheen with Hand-Bound Edge Fringe"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 (Naturally Flame Retardant Wool Core)"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Ultra-High Traffic (1,200,000 Knots/m²)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "80% New Zealand Highland Wool & 20% Pure Mulberry Silk"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 3,
            "unit_price": 1650000.0
          },
          {
            "min_quantity": 5,
            "unit_price": 1500000.0
          }
        ]
      },
      {
        "id": "var_carpet_isfahan_4x3",
        "product_id": "prod_carpet_isfahan",
        "sku": "HC-CRPT-ISF-4030",
        "price_markup": 3400000.0,
        "stock_quantity": 8,
        "weight_kg": 44.0,
        "volume_m3": 0.35,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "4000mm (L) x 3000mm (W) x 12mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Lustrous Silk Sheen with Hand-Bound Edge Fringe"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 (Naturally Flame Retardant Wool Core)"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Ultra-High Traffic (1,200,000 Knots/m²)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "80% New Zealand Highland Wool & 20% Pure Mulberry Silk"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_kashan",
    "name": "Imperial Kashan Medallion Classical Carpet",
    "description": "Monumental classical medallion rug woven with hand-spun Ghazni wool and antique herbal dyes, engineered for presidential estates and grand reception salons.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_2.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_kashan_3x2",
        "product_id": "prod_carpet_kashan",
        "sku": "HC-CRPT-KSH-3020",
        "price_markup": 1450000.0,
        "stock_quantity": 20,
        "weight_kg": 25.0,
        "volume_m3": 0.2,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3000mm (L) x 2000mm (W) x 14mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Antique Patina Herbal Wash"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Heavy Contract Traffic (950,000 Knots/m²)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "100% Hand-Spun Ghazni Wool with Cotton Warp"
          }
        ],
        "bulk_pricing_rules": []
      },
      {
        "id": "var_carpet_kashan_4x3",
        "product_id": "prod_carpet_kashan",
        "sku": "HC-CRPT-KSH-4030",
        "price_markup": 2650000.0,
        "stock_quantity": 10,
        "weight_kg": 48.0,
        "volume_m3": 0.38,
        "attributes": [],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_tabriz",
    "name": "Tabriz Mahi Heritage Silk & Gold Weft Rug",
    "description": "Celebrated Tabriz fish motif rug woven with high-twist pure silk on a fine cotton warp, featuring luminous reflective glaze and metallic lurex borders.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_3.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_tabriz_3x2",
        "product_id": "prod_carpet_tabriz",
        "sku": "HC-CRPT-TAB-3222",
        "price_markup": 2200000.0,
        "stock_quantity": 12,
        "weight_kg": 20.0,
        "volume_m3": 0.16,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3200mm (L) x 2200mm (W) x 10mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Reflective Silk Glaze & Gold-Lurex Selvedge"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 Non-Flammable"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "1,400,000 Knots/m² Master Knotter Quality"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Hand-Knotted Pure Silk on Fine Cotton Foundation"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_abstract",
    "name": "Aura Minimalist Abstract Bamboo Silk Carpet",
    "description": "Modern low-profile architectural area rug woven from botanical bamboo silk and fine matte wool, with hand-carved high-low relief in platinum and charcoal ombre.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_4.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_abstract_3x2",
        "product_id": "prod_carpet_abstract",
        "sku": "HC-CRPT-ABS-3020",
        "price_markup": 980000.0,
        "stock_quantity": 25,
        "weight_kg": 18.0,
        "volume_m3": 0.15,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3000mm (L) x 2000mm (W) x 11mm (Variable Relief)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Carved Multi-Level High-Low Pile"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 Commercial Fire Grade"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Medium-High Residential & Executive Lounge Traffic"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "70% Botanical Bamboo Silk, 30% Matte Highland Wool"
          }
        ],
        "bulk_pricing_rules": []
      },
      {
        "id": "var_carpet_abstract_4x3",
        "product_id": "prod_carpet_abstract",
        "sku": "HC-CRPT-ABS-4030",
        "price_markup": 1850000.0,
        "stock_quantity": 14,
        "weight_kg": 35.0,
        "volume_m3": 0.3,
        "attributes": [],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_heriz",
    "name": "Heriz Geometric Royal Palace Wool Carpet",
    "description": "Bold rectilinear architectural medallion rug in rich terracotta, deep indigo, and sun-aged gold. High-lanolin mountain wool pile engineered for heavy footfall.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_5.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_heriz_4x3",
        "product_id": "prod_carpet_heriz",
        "sku": "HC-CRPT-HRZ-4030",
        "price_markup": 2650000.0,
        "stock_quantity": 9,
        "weight_kg": 52.0,
        "volume_m3": 0.42,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "4000mm (L) x 3000mm (W) x 15mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Sun-Aged Natural Mineral Dye Luster"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 Natural Self-Extinguishing"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Extreme Palace Salon & Banquet Footfall"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "High-Lanolin Mountain Wool on Heavy Cotton Warp"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_oushak",
    "name": "Anatolian Oushak Soft-Tone Living Rug",
    "description": "Subtle Turkish Oushak styling characterized by soft pastel earth tones, large-scale botanical palmettes, and an ultra-plush velvety foot feel for master suites.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_6.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_oushak_3x2",
        "product_id": "prod_carpet_oushak",
        "sku": "HC-CRPT-OSH-3024",
        "price_markup": 1250000.0,
        "stock_quantity": 18,
        "weight_kg": 26.0,
        "volume_m3": 0.22,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3000mm (L) x 2400mm (W) x 16mm (Plush Velvet Pile)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Stonewashed Matte Velvet Finish"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Master Bedroom & Private Lounge Luxury Grade"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Carded Anatolian Wool with Hand-Spun Luster"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_qom",
    "name": "Qom Pure Mulberry Silk Masterpiece",
    "description": "The pinnacle of fine weaving: 100% pure organic mulberry silk warp, weft, and pile boasting 1,600,000 knots/m² with dual-direction chromatic light reflection.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_8.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_qom_2x15",
        "product_id": "prod_carpet_qom",
        "sku": "HC-CRPT-QOM-2516",
        "price_markup": 3850000.0,
        "stock_quantity": 6,
        "weight_kg": 14.0,
        "volume_m3": 0.12,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2500mm (L) x 1600mm (W) x 7mm (Ultra-Dense Fine Pile)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Dual-Direction Chromatic Silk Reflection"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A Fire Retardant"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "1,600,000 Knots/m² Ultra-Fine Master Weave"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "100% Pure Mulberry Silk (Warp, Weft & Pile)"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_nain",
    "name": "Nain Habibian Arabesque Silk & Wool Rug",
    "description": "Prestigious 6-La weave rug rendered in cream ivory, navy sapphire, and sky blue with pure silk outlining around every individual blossom and intertwining vine.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_10.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_nain_3x2",
        "product_id": "prod_carpet_nain",
        "sku": "HC-CRPT-NAI-3020",
        "price_markup": 2100000.0,
        "stock_quantity": 11,
        "weight_kg": 21.0,
        "volume_m3": 0.17,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3000mm (L) x 2000mm (W) x 10mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Embossed Silk Relief with Ivory Fringe"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 Natural Wool Rating"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "1,100,000 Knots/m² (6-La Habibian Precision)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Fine Kork Wool & Mulberry Silk Blossom Outlining"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_runner",
    "name": "Executive Palace Grand Gallery Silk Runner",
    "description": "High-traffic commercial-grade silk and wool runner (6,000mm x 1,000mm) crafted for monumental grand entryways, diplomatic corridors, and presidential galleries.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_11.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_runner_6x1",
        "product_id": "prod_carpet_runner",
        "sku": "HC-CRPT-RUN-6010",
        "price_markup": 1750000.0,
        "stock_quantity": 8,
        "weight_kg": 28.0,
        "volume_m3": 0.24,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "6000mm (L) x 1000mm (W) x 12mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Reinforced Non-Curl Gallery Border"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 Commercial Grade"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Heavy Corridor & Grand Staircase Traffic"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "85% Worsted Highland Wool & 15% Mulberry Silk"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_carpet_sapphire",
    "name": "Presidential Sapphire Hand-Carved Silk Rug",
    "description": "Deep sapphire blue foundation with hand-carved floral scrolls and raised champagne gold silk highlights, woven for VIP suites and formal boardrooms.",
    "sku_prefix": "HC-CRPT",
    "category_id": "cat_carpets",
    "image_url": "/assets/products/carpets/carpet_12.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Architectural Carpets & Rugs",
    "variants": [
      {
        "id": "var_carpet_sapphire_35x25",
        "product_id": "prod_carpet_sapphire",
        "sku": "HC-CRPT-SAP-3525",
        "price_markup": 2900000.0,
        "stock_quantity": 7,
        "weight_kg": 36.0,
        "volume_m3": 0.31,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3500mm (L) x 2500mm (W) x 11mm (Pile Depth)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Carved Sapphire & Raised Gold Silk Relief"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "1,300,000 Knots/m² VIP Salon Grade"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Pure Mulberry Silk & Combed Merino Wool"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_01",
    "name": "Imperial Celadon & 24K Gold-Leaf Throne Pair",
    "description": "Pair of hand-carved kiln-dried beechwood royal throne armchairs finished in mirror 24K gold leaf with deep button-tufted celadon velvet backs and silver-brocade damask cushions.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_01.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_01.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_01_pair",
        "product_id": "prod_chair_01",
        "sku": "HC-FURN-CEL-01",
        "price_markup": 2850000.0,
        "stock_quantity": 6,
        "weight_kg": 95.0,
        "volume_m3": 1.8,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "960mm (W) x 920mm (D) x 1280mm (H) per Throne (Pair)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Applied 24K Mirror Gold Leaf"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5 Flame-Retardant Upholstery"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "220kg Static Load per Armchair (38 DNS High-Resilience Foam)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Kiln-Dried Carved Beechwood, Celadon Velvet & Silver Brocade"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 3,
            "unit_price": 2600000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_chair_02",
    "name": "Sovereign Celadon Button-Tufted Royal Bergère",
    "description": "Ceremonial high-crest single throne armchair featuring Rococo acanthus leaf hand-carving, celadon silk-velvet diamond tufting, and tailored bolster accent.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_02.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_02.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_02_single",
        "product_id": "prod_chair_02",
        "sku": "HC-FURN-CEL-02",
        "price_markup": 1550000.0,
        "stock_quantity": 10,
        "weight_kg": 48.0,
        "volume_m3": 0.95,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "960mm (W) x 920mm (D) x 1280mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "24K Gold Leaf & Celadon Piping"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "220kg Static Load (Webbed Coil Spring Deck)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Hand-Carved Solid European Beechwood & Silk-Velvet"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_03",
    "name": "Imperial Celadon & Gold-Leaf 4-Seater Majlis Sofa",
    "description": "Monumental 4-seater palace salon divan crowned with a gilded baroque central medallion, metallic jacquard seat deck, and hand-knotted tassel cushions.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_03.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_03.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_03_sofa",
        "product_id": "prod_chair_03",
        "sku": "HC-FURN-CEL-03",
        "price_markup": 4600000.0,
        "stock_quantity": 4,
        "weight_kg": 145.0,
        "volume_m3": 3.2,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2650mm (L) x 1020mm (D) x 1340mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "24K Gold-Leaf Rococo Medallion Crest"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "650kg 4-Seater Structural Hardwood Frame"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid Carved Beechwood, Jacquard Silk Damask & Plush Velvet"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_04",
    "name": "Royal Celadon VIP Reception Duo & Gilt Side Table",
    "description": "Coordinated diplomatic reception conversation set combining two carved 24K gold-leaf celadon thrones with a matching marble-top gilded gueridon table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_04.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_04_set",
        "product_id": "prod_chair_04",
        "sku": "HC-FURN-CEL-04",
        "price_markup": 3350000.0,
        "stock_quantity": 5,
        "weight_kg": 118.0,
        "volume_m3": 2.3,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x Thrones (960x920x1280mm) + Side Table (600x720mm)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "24K Gold Leaf & Polished Cream Marble"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Commercial VIP Reception Grade"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Carved Beechwood Frames, Celadon Velvet & Marble Inlay Table"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_05",
    "name": "Ottoman Mink Velvet & Antique Bronze 7-Seater Suite",
    "description": "Complete 7-piece executive salon ensemble crafted from solid beechwood in burnished antique bronze patina, deep mink velvet tufting, and smoked glass center table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_05.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_04.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_05_suite",
        "product_id": "prod_chair_05",
        "sku": "HC-FURN-MNK-05",
        "price_markup": 8900000.0,
        "stock_quantity": 3,
        "weight_kg": 340.0,
        "volume_m3": 7.5,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x 3-Seater Sofas (2400mm) + 3x Wing Chairs + Center Table"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Hand-Rubbed Antique Pewter-Bronze Patina"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Full 7-Seater Presidential Salon Rating"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid Beechwood, Deep-Tufted Mink Velvet & Smoked Tempered Glass"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 2,
            "unit_price": 8250000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_chair_06",
    "name": "Mink Velvet Wingback Pair & Obsidian Glass Table",
    "description": "Twin high-back diamond-tufted mink velvet salon armchairs paired with an ornate cabriole-leg antique bronze and tempered obsidian glass cocktail table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_06.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_05.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_06_set",
        "product_id": "prod_chair_06",
        "sku": "HC-FURN-MNK-06",
        "price_markup": 3150000.0,
        "stock_quantity": 6,
        "weight_kg": 125.0,
        "volume_m3": 2.4,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x Chairs (880x860x1180mm) + Cocktail Table (1250x750x500mm)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Antique Bronze Metallic Leaf"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "200kg per Chair • Tempered Safety Tabletop"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Carved Beechwood, Mink Velvet & 12mm Smoked Obsidian Glass"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_07",
    "name": "Lattice-Arm Antique Bronze 3-Seater Salon Divan",
    "description": "Sculptural 3-seater salon sofa featuring pierced latticework beechwood side panels in antique pewter-bronze, floral silk jacquard seat deck, and bullion fringe pillows.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_07.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_06.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_07_sofa",
        "product_id": "prod_chair_07",
        "sku": "HC-FURN-MNK-07",
        "price_markup": 3950000.0,
        "stock_quantity": 5,
        "weight_kg": 130.0,
        "volume_m3": 2.8,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2450mm (L) x 980mm (D) x 1190mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Burnished Antique Bronze & Passementerie Cord"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "550kg Reinforced Mortise-and-Tenon Frame"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Pierced Lattice Beechwood, Mink Velvet & Floral Silk Jacquard"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_08",
    "name": "Versailles Champagne Gold & Ivory Tufted 4-Seater Sofa",
    "description": "Neoclassical architectural 4-seater salon sofa with satin champagne-gold fluted rails, pearl-ivory velvet diamond tufting, and pleated waterfall base.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_08.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_07.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_08_sofa",
        "product_id": "prod_chair_08",
        "sku": "HC-FURN-VRS-08",
        "price_markup": 4250000.0,
        "stock_quantity": 5,
        "weight_kg": 138.0,
        "volume_m3": 3.0,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2550mm (L) x 960mm (D) x 1160mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Satin Champagne Gold Fluted Frame"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "600kg 4-Seater Salon Capacity"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Kiln-Dried Beechwood, Pearl-Ivory Velvet & Champagne Brocade"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_09",
    "name": "Grand Versailles Ivory & Emperador Marble 9-Piece Suite",
    "description": "Full presidential majlis commission comprising twin 4-seater tufted sofas, four high-wing salon chairs, and three polished Emperador marble-top gilded tables.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_09.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_08.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_09_suite",
        "product_id": "prod_chair_09",
        "sku": "HC-FURN-VRS-09",
        "price_markup": 10800000.0,
        "stock_quantity": 2,
        "weight_kg": 460.0,
        "volume_m3": 9.2,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x 4-Seaters (2550mm) + 4x Armchairs + 3x Marble Tables"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Satin Champagne Gold & Mirror-Polished Marble"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "12-Person Grand Majlis Seating Capacity"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Carved Beechwood, Ivory Velvet & Natural Brown Emperador Marble"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_10",
    "name": "Pleated-Flank Champagne Gold Architectural Settee",
    "description": "Tailored salon settee detailed with vertical pleated exterior velvet flanks, hand-carved crest ornament, and stain-resistant ivory damask cushion.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_10.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_10_settee",
        "product_id": "prod_chair_10",
        "sku": "HC-FURN-VRS-10",
        "price_markup": 3750000.0,
        "stock_quantity": 6,
        "weight_kg": 115.0,
        "volume_m3": 2.5,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2200mm (L) x 940mm (D) x 1140mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Brushed Champagne Gold Lacquer"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "480kg 3-Seater Load Rating"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Fluted Beechwood, Pleated Ivory Velvet & Silk Damask Deck"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_11",
    "name": "Executive Ivory Salon Suite with Twin Marble Tables",
    "description": "Turnkey formal living room furniture package pairing champagne-gilt ivory tufted seating with bookmatched brown Emperador marble center and side tables.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_11.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_11_suite",
        "product_id": "prod_chair_11",
        "sku": "HC-FURN-VRS-11",
        "price_markup": 9400000.0,
        "stock_quantity": 3,
        "weight_kg": 410.0,
        "volume_m3": 8.4,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x Sofas (2500mm) + 2x Wing Chairs + Center & Side Marble Tables"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Champagne Gold & Bevelled Natural Marble"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Heavy Residential & Diplomatic Villa Grade"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid Beechwood, Tufted Ivory Velvet & Emperador Marble Slabs"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_12",
    "name": "Anatolian Platinum Rose-Filigree 8-Seater Salon Suite",
    "description": "Flagship metallic champagne-silver reception suite showcasing open-pierced rose-relief arm panels, dove-grey velvet upholstery, and hexagonal filigree center table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_12.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_09.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_12_suite",
        "product_id": "prod_chair_12",
        "sku": "HC-FURN-PLT-12",
        "price_markup": 11200000.0,
        "stock_quantity": 2,
        "weight_kg": 430.0,
        "volume_m3": 8.8,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x 3-Seater Sofas (2480mm) + 4x Filigree Armchairs + Hex Table"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Metallic Platinum Champagne-Silver Leaf"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "10-Seater Flagship Reception Suite"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Pierced Rose-Carved Beechwood, Dove-Grey Velvet & Bevelled Glass"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_13",
    "name": "Rose-Filigree Hexagonal Center Table & Armchair Set",
    "description": "Statement hexagonal cocktail table with deep relief metallic silver-leaf rose carvings paired with two matching pierced-back luxury armchairs.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_13.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_10.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_13_set",
        "product_id": "prod_chair_13",
        "sku": "HC-FURN-PLT-13",
        "price_markup": 4100000.0,
        "stock_quantity": 4,
        "weight_kg": 140.0,
        "volume_m3": 2.6,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "Hexagonal Table (1100x1100x520mm) + 2x Armchairs (860x880x1120mm)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Antiqued Platinum Silver Leaf"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Artisanal Hand-Pierced Structural Relief"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Open-Lattice Rose-Relief Hardwood, Velvet & Tempered Glass"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_14",
    "name": "Silver-Leaf Two-Tier Carved Gueridon & Sofa Corner",
    "description": "Circular bevelled-mirror two-tier carved accent table engineered to anchor dove-grey and burgundy silk-bow formal reception seating.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_14.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_14_set",
        "product_id": "prod_chair_14",
        "sku": "HC-FURN-PLT-14",
        "price_markup": 3450000.0,
        "stock_quantity": 5,
        "weight_kg": 110.0,
        "volume_m3": 2.1,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "Gueridon (680mm Dia x 740mm H) + Lounge Pairing"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Champagne Silver Patina"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Commercial Boutique & Salon Grade"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Carved Beechwood, Mirrored Glass Shelf & Dove-Grey Velvet"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_15",
    "name": "Sculpted Rose-Relief Wingback Armchairs (Pair)",
    "description": "Pair of curved-wing salon bergères featuring metallic champagne-silver rose filigree exterior panels, corded piping, and tasseled velvet cushions.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_15.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_11.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_15_pair",
        "product_id": "prod_chair_15",
        "sku": "HC-FURN-PLT-15",
        "price_markup": 2750000.0,
        "stock_quantity": 7,
        "weight_kg": 92.0,
        "volume_m3": 1.75,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "870mm (W) x 890mm (D) x 1150mm (H) per Chair (Pair)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Metallic Silver-Champagne & Braided Cord Trim"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "210kg Static Load per Wingback Chair"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Curved-Wing Beechwood, Rose Filigree Panels & Plush Velvet"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_16",
    "name": "Dove-Grey & Burgundy Tassel 4-Seater Filigree Sofa",
    "description": "Sweeping curved-back platinum-leaf 4-seater sofa accented with burgundy silk bow cushions, gold passementerie fringe, and rose-carved cabriole legs.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_16.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_16_sofa",
        "product_id": "prod_chair_16",
        "sku": "HC-FURN-PLT-16",
        "price_markup": 4400000.0,
        "stock_quantity": 4,
        "weight_kg": 142.0,
        "volume_m3": 3.1,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2520mm (L) x 980mm (D) x 1160mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Platinum Silver Leaf & Gold Bullion Tassels"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "580kg 4-Seater Load Capacity"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Curved Beechwood, Dove-Grey Velvet & Burgundy Silk Cushions"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_17",
    "name": "Bosphorus Taupe Damask & Champagne Gilt Salon Suite",
    "description": "Opulent Turkish palace suite combining oval medallion damask armchairs, curved tufted 4-seater sofa, love seat, and veined marble oval cocktail table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_17.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_12.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_17_suite",
        "product_id": "prod_chair_17",
        "sku": "HC-FURN-BSP-17",
        "price_markup": 9850000.0,
        "stock_quantity": 3,
        "weight_kg": 395.0,
        "volume_m3": 8.2,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "4-Seater (2550mm) + Loveseat (1850mm) + 2x Armchairs + Oval Table"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Antique Champagne Gold Leaf & Polished Marble"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "9-Seater Complete Turkish Palace Suite"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Carved Beechwood, Taupe Silk Damask, Chenille & Veined Marble"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_18",
    "name": "Medallion-Back Taupe Damask Armchairs & Marble Table",
    "description": "Pair of open-arm oval medallion lounge chairs upholstered in silver-taupe jacquard silk damask alongside a carved cabriole marble center table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_18.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_18_set",
        "product_id": "prod_chair_18",
        "sku": "HC-FURN-BSP-18",
        "price_markup": 3600000.0,
        "stock_quantity": 5,
        "weight_kg": 135.0,
        "volume_m3": 2.5,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x Chairs (850x840x1160mm) + Oval Table (1300x800x500mm)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Champagne Gilt & Silver-Taupe Damask"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "200kg per Chair • Natural Stone Top"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Medallion Beechwood Frames, Jacquard Damask & Oval Marble Top"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_19",
    "name": "Cradled Scroll-Arm Champagne Gilt Lounge Throne",
    "description": "Deep-seated barrel lounge throne crafted with sweeping rope-carved champagne-gold arms, heavy chenille seat cushion, and fringed lumbar pillow.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_19.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_13.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_19_single",
        "product_id": "prod_chair_19",
        "sku": "HC-FURN-BSP-19",
        "price_markup": 1680000.0,
        "stock_quantity": 8,
        "weight_kg": 54.0,
        "volume_m3": 1.05,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "980mm (W) x 940mm (D) x 1180mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Antique Champagne Gold & Bullion Fringe"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Fire Safe"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "230kg Oversized Barrel Throne"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Scroll-Carved Beechwood, Heavy Chenille & Jacquard Back"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_20",
    "name": "Sultana Blush Velvet & 24K Gold-Leaf 7-Seater Suite",
    "description": "Regal bridal and VIP reception suite upholstered in rose-blush and pearl velvet over ornate 24K gold-leaf carved beechwood with twin marble nesting tables.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_20.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": "/assets/products/chairs/chair_video_14.mp4",
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_20_suite",
        "product_id": "prod_chair_20",
        "sku": "HC-FURN-SLT-20",
        "price_markup": 9600000.0,
        "stock_quantity": 3,
        "weight_kg": 380.0,
        "volume_m3": 7.9,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3-Seater (2420mm) + Loveseat (1800mm) + 2x Chairs + Nesting Tables"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "24K Gold Leaf & Rose-Blush Silk Velvet"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "7-Seater VIP & Bridal Salon Suite"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "24K Gold-Leaf Carved Beechwood, Blush Velvet & Breccia Marble"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_chair_21",
    "name": "Imperial Taupe & Burnished Gold Bow-Cushion Majlis Suite",
    "description": "Grand presidential salon suite pairing twin curved 24K gold-leaf sofas, damask-backed accent armchairs with sculpted bow cushions, and round marble center table.",
    "sku_prefix": "HC-FURN",
    "category_id": "cat_furniture",
    "image_url": "/assets/products/chairs/chair_21.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Luxury Seating & Bespoke Furniture",
    "variants": [
      {
        "id": "var_chair_21_suite",
        "product_id": "prod_chair_21",
        "sku": "HC-FURN-IMP-21",
        "price_markup": 10500000.0,
        "stock_quantity": 2,
        "weight_kg": 420.0,
        "volume_m3": 8.6,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2x Sofas (2500mm) + 4x Armchairs + Round Marble Table (1150mm)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Burnished 24K Gold Leaf"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "BS 5852 Crib 5"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "10-Seater Presidential Majlis Rating"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid Beechwood, Taupe Velvet, Brocade Back & Marble Center Table"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  }
];

const FALLBACK_BY_ID = Object.fromEntries(FALLBACK_CATALOG_PRODUCTS.map(item => [item.id, item]));

const ALLOWED_CATEGORIES = new Set(['cat_doors', 'cat_carpets', 'cat_furniture']);

const normalizeCategoryId = (cat) => {
  if (!cat) return '';
  return ALLOWED_CATEGORIES.has(cat) ? cat : '';
};

export default function Catalog({ onAddToCart, initialCategory = '' }) {
  const [products, setProducts] = useState([]);
  const [projectBoards, setProjectBoards] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(normalizeCategoryId(initialCategory));

  useEffect(() => {
    if (initialCategory !== undefined) {
      setCategory(normalizeCategoryId(initialCategory));
    }
  }, [initialCategory]);

  const [selectedVariants, setSelectedVariants] = useState({});
  const [hoveredVideoId, setHoveredVideoId] = useState(null);
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [activeDetailModal, setActiveDetailModal] = useState(null);
  const hoverTimerRef = useRef(null);

  const [selectedBoards, setSelectedBoards] = useState({});
  const [newBoardName, setNewBoardName] = useState('');
  const [creatingBoard, setCreatingBoard] = useState(false);
  const [addedItemEffect, setAddedItemEffect] = useState({});

  const [activeCadModal, setActiveCadModal] = useState(null);
  const [cadDimensions, setCadDimensions] = useState({
    widthMm: 2400,
    heightMm: 3000,
    depthMm: 65,
    materialGrade: 'highland_wool_silk',
    projectNote: ''
  });
  const [cadAddedEffect, setCadAddedEffect] = useState(false);

  const applyCatalogProducts = (list) => {
    setProducts(list);
    const initialVariants = {};
    list.forEach(p => {
      if (p.variants && p.variants.length > 0) {
        initialVariants[p.id] = p.variants[0];
      }
    });
    setSelectedVariants(initialVariants);
    return list;
  };

  const fetchCatalogData = async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    try {
      const prodRes = await fetch('/api/v1/products', { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!prodRes.ok) throw new Error('Failed to load products');
      const prodData = await prodRes.json();
      if (!Array.isArray(prodData) || prodData.length === 0) {
        throw new Error('Empty catalog response');
      }

      let cleanData = prodData
        .filter(p => p.name && !p.name.startsWith('Test') && !p.name.startsWith('Size ') && ALLOWED_CATEGORIES.has(p.category_id))
        .map(p => ({
          ...p,
          video_url: p.video_url || FALLBACK_BY_ID[p.id]?.video_url || null,
          variants: (p.variants || []).map(v => ({
            ...v,
            price_markup: Number(v.price_markup || 0)
          }))
        }));

      if (!cleanData.some(p => p.category_id === 'cat_furniture')) {
        const furnitureItems = FALLBACK_CATALOG_PRODUCTS.filter(p => p.category_id === 'cat_furniture');
        cleanData = [...cleanData, ...furnitureItems];
      }

      if (cleanData.length === 0) {
        cleanData = FALLBACK_CATALOG_PRODUCTS;
      }

      const activeList = applyCatalogProducts(cleanData);

      try {
        const projRes = await fetch('/api/v1/projects');
        if (projRes.ok) {
          const projData = await projRes.json();
          setProjectBoards(projData);
          if (projData.length > 0) {
            const initialBoardSelect = {};
            activeList.forEach(p => {
              initialBoardSelect[p.id] = projData[0].id;
            });
            setSelectedBoards(initialBoardSelect);
          }
        }
      } catch {
        // Optional project board fetch
      }

      setLoading(false);
    } catch {
      clearTimeout(timeoutId);
      applyCatalogProducts(FALLBACK_CATALOG_PRODUCTS);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalogData();
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activeVideoModal && !activeDetailModal && !activeCadModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveVideoModal(null);
        setActiveDetailModal(null);
        setActiveCadModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideoModal, activeDetailModal, activeCadModal]);

  const handleCardMouseEnter = (product) => {
    if (!product?.video_url) return;
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setHoveredVideoId(product.id);
    }, 180);
  };

  const handleCardMouseLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setHoveredVideoId(null);
  };

  const handleVariantChange = (productId, variantId, product) => {
    const variant = product.variants.find(v => v.id === variantId);
    setSelectedVariants(prev => ({ ...prev, [productId]: variant }));
  };

  const handleAddToCartClick = (product) => {
    const variant = selectedVariants[product.id] || (product.variants && product.variants[0]);
    if (!variant) return;

    if (onAddToCart) {
      onAddToCart(variant.id, product.name, variant.sku, variant.price_markup);
    }

    setAddedItemEffect(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemEffect(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const getWhatsAppProductLink = (product) => {
    const variant = selectedVariants[product.id] || (product.variants && product.variants[0]);
    const priceStr = variant ? `₦${variant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}` : '';
    const skuStr = variant ? variant.sku : '';
    const msg = `Hello HC Group, I would like to inquire about:
*${product.name}*
Code: ${skuStr}
Price: ${priceStr}

Please confirm availability and delivery timeline.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  // Extract concise 1-line Size + Material summary for clean cards
  const getKeySummary = (product, variant) => {
    const attrs = variant?.attributes || [];
    const dim = attrs.find(a => a.name === 'dimensions')?.value || '';
    const mat = attrs.find(a => a.name === 'material')?.value || '';
    const shortDim = dim.split('(')[0].trim();
    const shortMat = mat.split('&')[0].trim();
    if (shortDim && shortMat) return `${shortDim} • ${shortMat}`;
    if (shortDim) return shortDim;
    if (shortMat) return shortMat;
    return product.description?.slice(0, 75) || 'Custom sizes & finishes available';
  };

  const getCategoryLabel = (product) => {
    if (product.category_id === 'cat_furniture') return 'Royal Furniture';
    if (product.category_id === 'cat_carpets') return 'Carpets & Rugs';
    if (product.category_id === 'cat_doors') return 'Luxury Doors';
    return product.category_name || 'Collection';
  };

  const handleOpenCadModal = (product) => {
    if (!product) return;
    setActiveDetailModal(null);
    setActiveCadModal(product);
    setCadAddedEffect(false);

    if (product.category_id === 'cat_carpets') {
      setCadDimensions({
        widthMm: 3000,
        heightMm: 2000,
        depthMm: 12,
        materialGrade: 'highland_wool_silk',
        projectNote: 'Custom room rug'
      });
    } else if (product.category_id === 'cat_furniture') {
      setCadDimensions({
        widthMm: 2450,
        heightMm: 1220,
        depthMm: 960,
        materialGrade: 'carved_beechwood_velvet',
        projectNote: 'Custom salon seating'
      });
    } else {
      setCadDimensions({
        widthMm: 1200,
        heightMm: 2800,
        depthMm: 80,
        materialGrade: 'solid_hardwood_core',
        projectNote: 'Custom doorway size'
      });
    }
  };

  const calculateCadQuote = () => {
    const w = Number(cadDimensions.widthMm) || 1000;
    const h = Number(cadDimensions.heightMm) || 1000;
    const d = Number(cadDimensions.depthMm) || 20;

    const areaM2 = (w * h) / 1000000;
    const volumeM3 = (w * h * d) / 1000000000;

    let densityKgM3 = 600;
    let baseRatePerM2 = 280000;

    if (activeCadModal?.category_id === 'cat_carpets') {
      densityKgM3 = 350;
      baseRatePerM2 = cadDimensions.materialGrade === 'pure_silk' ? 780000 : 310000;
    } else if (activeCadModal?.category_id === 'cat_furniture') {
      densityKgM3 = 180;
      baseRatePerM2 = 1250000;
    } else if (activeCadModal?.category_id === 'cat_doors') {
      densityKgM3 = 780;
      baseRatePerM2 = 520000;
    }

    const estimatedWeightKg = Math.max(12, Math.round(volumeM3 * densityKgM3 * 10) / 10);
    const estimatedPrice = Math.max(180000, Math.round(areaM2 * baseRatePerM2));

    let transportRecommendation = 'parcel';
    if (estimatedWeightKg > 140 || volumeM3 > 1.2) {
      transportRecommendation = 'crane_lift';
    } else if (estimatedWeightKg > 35 || volumeM3 > 0.35) {
      transportRecommendation = 'flatbed';
    }

    return {
      areaM2: areaM2.toFixed(2),
      volumeM3: volumeM3.toFixed(3),
      estimatedWeightKg,
      estimatedPrice,
      transportRecommendation
    };
  };

  const handleAddCadToCart = () => {
    if (!activeCadModal) return;
    const quote = calculateCadQuote();
    const customSku = `CUSTOM-${(activeCadModal.sku_prefix || 'HC').toUpperCase()}-${cadDimensions.widthMm}x${cadDimensions.heightMm}`;
    const customName = `${activeCadModal.name} (Custom Size: ${cadDimensions.widthMm} × ${cadDimensions.heightMm} mm)`;

    if (onAddToCart) {
      onAddToCart(
        `cad_${activeCadModal.id}_${Date.now()}`,
        customName,
        customSku,
        quote.estimatedPrice
      );
    }
    setCadAddedEffect(true);
    setTimeout(() => {
      setCadAddedEffect(false);
      setActiveCadModal(null);
    }, 1500);
  };

  const getWhatsAppCadLink = () => {
    if (!activeCadModal) return '';
    const quote = calculateCadQuote();
    const msg = `Hello HC Group, I would like a custom-size quote for:
*${activeCadModal.name}*

• Width: ${cadDimensions.widthMm} mm
• Height/Length: ${cadDimensions.heightMm} mm
• Estimated Price: ₦${quote.estimatedPrice.toLocaleString('en-NG')}

Please confirm production timeline and delivery.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    if (!newBoardName.trim()) return;
    setCreatingBoard(true);
    try {
      const res = await fetch('/api/v1/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newBoardName })
      });
      if (res.ok) {
        const newBoard = await res.json();
        setProjectBoards(prev => [newBoard, ...prev]);
        setNewBoardName('');
        setSelectedBoards(prev => {
          const updated = { ...prev };
          products.forEach(p => {
            updated[p.id] = newBoard.id;
          });
          return updated;
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCreatingBoard(false);
    }
  };

  const handleAssignToBoard = async (productId) => {
    const variant = selectedVariants[productId];
    const boardId = selectedBoards[productId];
    if (!variant || !boardId) {
      alert('Please create or select a Room List first.');
      return;
    }

    try {
      const res = await fetch('/api/v1/projects/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_board_id: boardId,
          variant_id: variant.id,
          quantity: 1
        })
      });
      if (!res.ok) throw new Error('Could not save item to list');

      const targetBoard = projectBoards.find(b => b.id === boardId);
      alert(`Saved to "${targetBoard?.name || 'Room List'}".`);

      const refreshRes = await fetch('/api/v1/projects');
      if (refreshRes.ok) {
        const refreshed = await refreshRes.json();
        setProjectBoards(refreshed);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredProducts = products.filter(p => {
    const q = search.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(q) ||
                          (p.description && p.description.toLowerCase().includes(q)) ||
                          (p.category_name && p.category_name.toLowerCase().includes(q));
    const matchesCategory = category === '' || category === 'all' || p.category_id === category;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <p style={{ fontFamily: 'var(--font-display)', color: '#aa8c2c', fontSize: '1.35rem' }}>
          Loading Showroom Catalog...
        </p>
      </div>
    );
  }

  const cadQuote = activeCadModal ? calculateCadQuote() : null;
  const activeVideoVariant = activeVideoModal
    ? (selectedVariants[activeVideoModal.id] || (activeVideoModal.variants && activeVideoModal.variants[0]))
    : null;
  const activeDetailVariant = activeDetailModal
    ? (selectedVariants[activeDetailModal.id] || (activeDetailModal.variants && activeDetailModal.variants[0]))
    : null;

  return (
    <div className="catalog-page">
      {/* Clean Header */}
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge-luxury">MAIDUGURI SHOWROOM & FACTORY DIRECT</span>
        <h2 className="section-title" style={{ textAlign: 'left', display: 'block', marginBottom: '0.35rem' }}>
          Showroom Catalog
        </h2>
        <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: '1.6', maxWidth: '640px', margin: 0 }}>
          Browse luxury doors, royal salon furniture, and pure silk carpets—all priced clearly in Nigerian Naira (₦).
        </p>
      </div>

      <div className="catalog-layout">
        {/* Clean Sidebar Filters */}
        <aside className="filter-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 className="filter-title" style={{ margin: 0 }}>Filter Items</h3>
            {(search || category) && (
              <button
                onClick={() => { setSearch(''); setCategory(''); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-gold-muted)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>

          <div className="filter-group">
            <label>Search</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="filter-input"
                placeholder="Search doors, chairs, rugs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingRight: search ? '2.5rem' : '1rem' }}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    padding: '2px'
                  }}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select
              className="filter-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Collections</option>
              <option value="cat_doors">Luxury Doors</option>
              <option value="cat_furniture">Royal Salon Furniture</option>
              <option value="cat_carpets">Carpets & Silk Rugs</option>
            </select>
          </div>

          {/* Custom Size Guide Callout */}
          <div style={{ background: '#f8fafc', padding: '1.15rem', borderRadius: '8px', border: '1px solid var(--color-border-gold)', marginTop: '1.75rem' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: '700', letterSpacing: '0.08em', color: 'var(--color-gold-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
              <Ruler size={14} color="var(--color-gold)" /> CUSTOM SIZES & MATERIALS
            </span>
            <p style={{ fontSize: '0.84rem', color: '#334155', lineHeight: '1.5', marginBottom: '0.9rem' }}>
              Need a custom doorway size or rug dimension? Estimate your price in seconds.
            </p>
            <button
              className="btn-gold"
              style={{ width: '100%', padding: '0.6rem', fontSize: '0.8rem', justifyContent: 'center', marginBottom: '0.5rem' }}
              onClick={() => handleOpenCadModal(filteredProducts[0] || products[0])}
            >
              <Calculator size={14} /> Door & Rug Size Guide
            </button>
            <a
              href={`https://wa.me/2349068875555?text=${encodeURIComponent('Hello HC Group, I need a custom size quote for my project.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-action-btn"
              style={{ padding: '0.5rem', fontSize: '0.8rem', justifyContent: 'center' }}
            >
              <MessageCircle size={14} /> Ask on WhatsApp
            </a>
          </div>
        </aside>

        {/* Main Product Grid Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', flex: 1, minWidth: 0, width: '100%' }}>
          {/* Category Pills */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.35rem', scrollbarWidth: 'none' }}>
            {[
              { id: '', label: 'All Items' },
              { id: 'cat_doors', label: 'Luxury Doors' },
              { id: 'cat_furniture', label: 'Royal Furniture' },
              { id: 'cat_carpets', label: 'Carpets & Rugs' }
            ].map(cat => {
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  style={{
                    whiteSpace: 'nowrap',
                    padding: '0.58rem 1.2rem',
                    borderRadius: '2px',
                    fontSize: '0.76rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontWeight: isSelected ? '700' : '600',
                    border: isSelected ? '1px solid var(--color-gold)' : '1px solid var(--color-border-light)',
                    backgroundColor: isSelected ? 'var(--color-bg-navy)' : '#ffffff',
                    color: isSelected ? 'var(--color-gold)' : '#475569',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    boxShadow: isSelected ? '0 4px 14px rgba(11, 19, 41, 0.2)' : 'var(--shadow-sm)'
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid var(--color-border-light)' }}>
              <Layers size={44} color="#94a3b8" style={{ marginBottom: '0.85rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-bg-navy)', marginBottom: '0.4rem' }}>No Matching Items</h3>
              <p style={{ color: '#64748b', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Nothing matched "{search}". Try another keyword or view all collections.
              </p>
              <button
                className="btn-gold"
                onClick={() => { setSearch(''); setCategory(''); }}
              >
                Show All Items
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => {
                const currentVariant = selectedVariants[product.id] || (product.variants && product.variants[0]);
                const isAdded = addedItemEffect[product.id];
                const isVideoHovered = hoveredVideoId === product.id && Boolean(product.video_url);

                return (
                  <article key={product.id} className="product-card">
                    {/* 1. Photo + Video Badge */}
                    <div
                      className="product-image-container"
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => handleCardMouseEnter(product)}
                      onMouseLeave={handleCardMouseLeave}
                      onClick={() => setActiveDetailModal(product)}
                    >
                      <span className="product-category-tag">
                        {getCategoryLabel(product)}
                      </span>

                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="product-image"
                          loading="lazy"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div className="product-image-fallback" style={{ display: product.image_url ? 'none' : 'flex' }}>
                        <Sparkles size={36} style={{ color: '#d4af37', marginBottom: '0.5rem' }} />
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', padding: '0 1rem', textAlign: 'center' }}>
                          {product.name}
                        </div>
                      </div>

                      {isVideoHovered && (
                        <video
                          src={product.video_url}
                          poster={product.image_url}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="product-inline-video"
                        />
                      )}

                      {product.video_url && (
                        <button
                          type="button"
                          className="product-video-badge"
                          onClick={(e) => {
                            e.stopPropagation();
                            setHoveredVideoId(null);
                            setActiveVideoModal(product);
                          }}
                          title="Watch video"
                        >
                          <Play size={12} fill="currentColor" />
                          <span>{isVideoHovered ? 'Expand Video' : 'Watch Video'}</span>
                        </button>
                      )}
                    </div>

                    {/* 2. Clean Card Body: Name, Naira Price, Key Size/Material, View Details + Add to Order */}
                    <div className="product-info" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <h3
                        className="product-name"
                        style={{ cursor: 'pointer', marginBottom: '0.2rem' }}
                        onClick={() => setActiveDetailModal(product)}
                      >
                        {product.name}
                      </h3>

                      <p className="catalog-card-summary">
                        {getKeySummary(product, currentVariant)}
                      </p>

                      {currentVariant && (
                        <div style={{ marginTop: 'auto', marginBottom: '0.9rem' }}>
                          <div className="variant-price" style={{ margin: 0 }}>
                            ₦{currentVariant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                          </div>
                        </div>
                      )}

                      <div className="product-card-actions">
                        <button
                          type="button"
                          className="btn-outline"
                          style={{
                            padding: '0.62rem 0.65rem',
                            fontSize: '0.8rem',
                            justifyContent: 'center',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                          onClick={() => setActiveDetailModal(product)}
                        >
                          <Eye size={15} /> View Details
                        </button>

                        <button
                          type="button"
                          className="btn-gold"
                          style={{
                            padding: '0.62rem 0.75rem',
                            fontSize: '0.82rem',
                            justifyContent: 'center',
                            backgroundColor: isAdded ? '#10b981' : 'var(--color-gold)',
                            color: isAdded ? '#ffffff' : 'var(--color-bg-navy)'
                          }}
                          onClick={() => handleAddToCartClick(product)}
                        >
                          {isAdded ? (
                            <>
                              <Check size={15} /> Added!
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={15} /> Add to Order
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Product Details Modal (Houses Variant Picker, Technical Specs, SKU, Shipping & Room List) */}
      {activeDetailModal && (
        <div
          className="video-showcase-modal-backdrop"
          onClick={() => setActiveDetailModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              border: '1.5px solid var(--color-border-gold)',
              boxShadow: 'var(--shadow-xl)',
              width: '100%',
              maxWidth: '720px',
              maxHeight: '92dvh',
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              padding: '1.75rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.1rem' }}>
              <div>
                <span className="badge-luxury" style={{ margin: 0, padding: '0.2rem 0.65rem', fontSize: '0.7rem' }}>
                  {getCategoryLabel(activeDetailModal)}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--color-bg-navy)', margin: '0.45rem 0 0' }}>
                  {activeDetailModal.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDetailModal(null)}
                style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#334155', flexShrink: 0 }}
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            {/* Media Preview */}
            <div style={{ borderRadius: '10px', overflow: 'clip', border: '1px solid #e2e8f0', marginBottom: '1.25rem', background: '#070d1e', maxHeight: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {activeDetailModal.video_url ? (
                <video
                  src={activeDetailModal.video_url}
                  poster={activeDetailModal.image_url}
                  controls
                  playsInline
                  style={{ width: '100%', maxHeight: '340px', objectFit: 'contain' }}
                />
              ) : (
                <img
                  src={activeDetailModal.image_url}
                  alt={activeDetailModal.name}
                  style={{ width: '100%', maxHeight: '340px', objectFit: 'cover', display: 'block' }}
                />
              )}
            </div>

            <p style={{ color: '#334155', fontSize: '0.94rem', lineHeight: '1.65', margin: '0 0 1.15rem' }}>
              {activeDetailModal.description}
            </p>

            {/* Size / Option Selector when multiple variants exist */}
            {activeDetailModal.variants && activeDetailModal.variants.length > 1 && (
              <div className="filter-group" style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: '700', color: '#1e293b' }}>Select Size / Option</label>
                <select
                  className="filter-select"
                  value={activeDetailVariant?.id || ''}
                  onChange={(e) => handleVariantChange(activeDetailModal.id, e.target.value, activeDetailModal)}
                >
                  {activeDetailModal.variants.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.sku} — ₦{v.price_markup.toLocaleString('en-NG')}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Price + Primary Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', padding: '1rem 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b' }}>Direct Showroom Price</span>
                {activeDetailVariant && (
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: '700', color: 'var(--color-bg-navy)' }}>
                    ₦{activeDetailVariant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{
                    padding: '0.72rem 1.35rem',
                    fontSize: '0.86rem',
                    backgroundColor: addedItemEffect[activeDetailModal.id] ? '#10b981' : 'var(--color-gold)',
                    color: addedItemEffect[activeDetailModal.id] ? '#ffffff' : 'var(--color-bg-navy)'
                  }}
                  onClick={() => handleAddToCartClick(activeDetailModal)}
                >
                  {addedItemEffect[activeDetailModal.id] ? (
                    <>
                      <Check size={16} /> Added to Order!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Add to Order
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '0.72rem 1rem', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  onClick={() => handleOpenCadModal(activeDetailModal)}
                >
                  <Ruler size={15} /> Custom Size
                </button>

                <a
                  href={getWhatsAppProductLink(activeDetailModal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-action-btn"
                  style={{ padding: '0.72rem 1.05rem', fontSize: '0.82rem' }}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Secondary Technical Specs & Shipping tucked inside native <details> */}
            <details className="spec-disclosure">
              <summary>Dimensions, Material & Shipping Details</summary>
              <div className="spec-disclosure-body">
                {activeDetailVariant && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e2e8f0', paddingBottom: '0.3rem' }}>
                      <span style={{ color: '#64748b' }}>Item Code (SKU)</span>
                      <strong style={{ fontFamily: 'monospace' }}>{activeDetailVariant.sku}</strong>
                    </div>
                    {(activeDetailVariant.attributes || []).map((attr, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e2e8f0', paddingBottom: '0.3rem', gap: '1rem' }}>
                        <span style={{ color: '#64748b' }}>{attr.display_name.replace(' (CAD Blueprint)', '')}</span>
                        <span style={{ fontWeight: '600', textAlign: 'right' }}>{attr.value}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e2e8f0', paddingBottom: '0.3rem' }}>
                      <span style={{ color: '#64748b' }}>Shipping Weight</span>
                      <span style={{ fontWeight: '600' }}>{activeDetailVariant.weight_kg} kg</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748b' }}>Crated Volume</span>
                      <span style={{ fontWeight: '600' }}>{activeDetailVariant.volume_m3} m³</span>
                    </div>
                  </div>
                )}

                {/* Optional Project / Room List Save */}
                <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#475569', marginBottom: '0.4rem' }}>
                    Save to a Room List (Optional)
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <select
                      className="filter-select"
                      value={selectedBoards[activeDetailModal.id] || ''}
                      onChange={(e) => setSelectedBoards(prev => ({ ...prev, [activeDetailModal.id]: e.target.value }))}
                      style={{ flex: '1 1 180px', padding: '0.42rem', fontSize: '0.8rem' }}
                    >
                      {projectBoards.map((b) => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                      ))}
                      {projectBoards.length === 0 && <option value="">No Room List Yet</option>}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleAssignToBoard(activeDetailModal.id)}
                      className="btn-outline"
                      style={{ padding: '0.42rem 0.85rem', fontSize: '0.78rem' }}
                    >
                      Save Item
                    </button>
                  </div>
                  <form onSubmit={handleCreateBoard} style={{ display: 'flex', gap: '0.45rem', marginTop: '0.5rem' }}>
                    <input
                      type="text"
                      placeholder="Create new room list (e.g. Main Living Room)"
                      value={newBoardName}
                      onChange={(e) => setNewBoardName(e.target.value)}
                      style={{ flex: 1, padding: '0.42rem 0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.78rem' }}
                    />
                    <button
                      type="submit"
                      className="btn-outline"
                      disabled={creatingBoard}
                      style={{ padding: '0.42rem 0.75rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                    >
                      <Plus size={13} /> Create
                    </button>
                  </form>
                </div>
              </div>
            </details>
          </div>
        </div>
      )}

      {/* Video Lightbox Modal */}
      {activeVideoModal && (
        <div
          className="video-showcase-modal-backdrop"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="video-showcase-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-showcase-header">
              <div>
                <span className="badge-luxury" style={{ margin: 0, padding: '0.2rem 0.65rem', fontSize: '0.7rem' }}>
                  <Video size={11} style={{ marginRight: '4px' }} /> VIDEO PREVIEW
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#ffffff', margin: '0.45rem 0 0.2rem 0' }}>
                  {activeVideoModal.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoModal(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  color: '#ffffff',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
                aria-label="Close video"
              >
                <X size={18} />
              </button>
            </div>

            <div className="video-showcase-stage">
              <video
                key={activeVideoModal.video_url}
                src={activeVideoModal.video_url}
                poster={activeVideoModal.image_url}
                controls
                autoPlay
                playsInline
                className="video-showcase-player"
              />
            </div>

            <div className="video-showcase-footer">
              <div>
                {activeVideoVariant && (
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: '700', color: 'var(--color-gold)' }}>
                    ₦{activeVideoVariant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </div>
                )}
              </div>

              <div className="video-showcase-footer-actions" style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{ padding: '0.7rem 1.2rem', fontSize: '0.85rem', justifyContent: 'center' }}
                  onClick={() => handleAddToCartClick(activeVideoModal)}
                >
                  {addedItemEffect[activeVideoModal.id] ? (
                    <>
                      <Check size={16} /> Added!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Add to Order
                    </>
                  )}
                </button>
                <a
                  href={getWhatsAppProductLink(activeVideoModal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-action-btn"
                  style={{ padding: '0.7rem 1.1rem', fontSize: '0.85rem', justifyContent: 'center' }}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Size & Price Guide Modal */}
      {activeCadModal && cadQuote && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(7, 13, 30, 0.75)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setActiveCadModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              border: '1.5px solid var(--color-border-gold)',
              boxShadow: 'var(--shadow-xl)',
              width: '100%',
              maxWidth: '640px',
              maxHeight: '92dvh',
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              padding: '1.85rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.9rem' }}>
              <div>
                <span className="badge-luxury" style={{ margin: 0, padding: '0.2rem 0.65rem', fontSize: '0.7rem' }}>
                  <Ruler size={11} style={{ marginRight: '4px' }} /> DOOR & RUG SIZE GUIDE
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--color-bg-navy)', margin: '0.4rem 0 0.2rem 0' }}>
                  {activeCadModal.name}
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.85rem', margin: 0 }}>
                  Enter your custom dimensions in millimeters to estimate your price in Naira (₦).
                </p>
              </div>
              <button
                onClick={() => setActiveCadModal(null)}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: '4px' }}
                aria-label="Close Size Guide"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.35rem' }}>
                  Width (mm)
                </label>
                <input
                  type="number"
                  min="300"
                  max="12000"
                  step="50"
                  value={cadDimensions.widthMm}
                  onChange={(e) => setCadDimensions(prev => ({ ...prev, widthMm: e.target.value }))}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem', fontWeight: '700' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.35rem' }}>
                  Height / Length (mm)
                </label>
                <input
                  type="number"
                  min="300"
                  max="12000"
                  step="50"
                  value={cadDimensions.heightMm}
                  onChange={(e) => setCadDimensions(prev => ({ ...prev, heightMm: e.target.value }))}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem', fontWeight: '700' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.35rem' }}>
                  Depth / Pile (mm)
                </label>
                <input
                  type="number"
                  min="5"
                  max="1500"
                  step="5"
                  value={cadDimensions.depthMm}
                  onChange={(e) => setCadDimensions(prev => ({ ...prev, depthMm: e.target.value }))}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '6px', border: '1.5px solid #cbd5e1', fontSize: '0.92rem', fontWeight: '700' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.35rem' }}>
                Material & Finish
              </label>
              <select
                value={cadDimensions.materialGrade}
                onChange={(e) => setCadDimensions(prev => ({ ...prev, materialGrade: e.target.value }))}
                style={{ width: '100%', padding: '0.65rem 0.75rem', borderRadius: '6px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', backgroundColor: '#ffffff' }}
              >
                <option value="carved_beechwood_velvet">Hand-Carved Beechwood, 24K Gold Leaf & Velvet</option>
                <option value="highland_wool_silk">Highland Wool & Mulberry Silk Blend</option>
                <option value="pure_silk">100% Pure Mulberry Silk Weave</option>
                <option value="solid_hardwood_core">Solid Hardwood & Armored Steel Door Core</option>
              </select>
            </div>

            <div style={{
              backgroundColor: '#070d1e',
              color: '#ffffff',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '1.25rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem',
              textAlign: 'center'
            }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Area</span>
                <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>{cadQuote.areaM2} m²</div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Est. Weight</span>
                <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>{cadQuote.estimatedWeightKg} kg</div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>Delivery Type</span>
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#34d399', textTransform: 'capitalize' }}>
                  {cadQuote.transportRecommendation.replace('_', ' ')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.15rem' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b' }}>Estimated Custom Price</span>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: '700', color: 'var(--color-bg-navy)' }}>
                  ₦{cadQuote.estimatedPrice.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{
                    padding: '0.72rem 1.2rem',
                    fontSize: '0.86rem',
                    backgroundColor: cadAddedEffect ? '#10b981' : 'var(--color-gold)',
                    color: cadAddedEffect ? '#ffffff' : 'var(--color-bg-navy)',
                    fontWeight: '700'
                  }}
                  onClick={handleAddCadToCart}
                >
                  {cadAddedEffect ? (
                    <>
                      <CheckCircle2 size={16} /> Added!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Add Custom Order
                    </>
                  )}
                </button>

                <a
                  href={getWhatsAppCadLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-action-btn"
                  style={{ padding: '0.72rem 1.05rem', fontSize: '0.84rem' }}
                >
                  <MessageCircle size={16} /> Confirm on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
