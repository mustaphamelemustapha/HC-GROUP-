import React, { useState, useEffect, useRef } from 'react';
import { 
  Layers, Sparkles, Plus, FileText, ShoppingBag, 
  MessageCircle, Check, X, RotateCcw,
  Ruler, Calculator, CheckCircle2, Play, Video
} from 'lucide-react';

// Complete local showroom fallback dataset matching backend/database/seed.sql (53 verified items)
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
  },
  {
    "id": "prod_wardrobe_eucalyptus",
    "name": "Italian Fluted Smoked Eucalyptus Wardrobe",
    "description": "Bespoke floor-to-ceiling modular walk-in wardrobe system with smoked eucalyptus veneers, dark bronze structural stiles, concealed 3000K LED channels, and velvet jewelry drawers.",
    "sku_prefix": "WH-WARD",
    "category_id": "cat_kitchen",
    "image_url": "/assets/products/interior_1.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Kitchen & Wardrobe Systems",
    "variants": [
      {
        "id": "var_wardrobe_eucalyptus_std",
        "product_id": "prod_wardrobe_eucalyptus",
        "sku": "WH-WARD-ITA-36",
        "price_markup": 5200000.0,
        "stock_quantity": 12,
        "weight_kg": 320.0,
        "volume_m3": 5.8,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3600mm (W) x 2800mm (H) x 650mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Low-Sheen Natural Oil Polyurethane & Bronze Anodizing"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 (S1-d0)"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "650kg Total Shelving and Drawer Load Capacity"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Smoked Eucalyptus Veneers, Dark Bronze Stiles & Tempered Glass"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_wardrobe_walnut",
    "name": "Minimalist American Walnut Wardrobe System",
    "description": "Floor-to-ceiling modular wardrobe featuring solid American walnut edge banding, soft-close Blum hardware, integrated pant racks, and biometric hidden jewelry safe.",
    "sku_prefix": "WH-WARD",
    "category_id": "cat_kitchen",
    "image_url": "/assets/products/interior_1.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Kitchen & Wardrobe Systems",
    "variants": [
      {
        "id": "var_wardrobe_walnut_std",
        "product_id": "prod_wardrobe_walnut",
        "sku": "WH-WARD-WAL-32",
        "price_markup": 4200000.0,
        "stock_quantity": 16,
        "weight_kg": 260.0,
        "volume_m3": 4.8,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3200mm (W) x 2600mm (H) x 650mm (D)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Matte Lacquered American Walnut Veneer"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 (S1-d0)"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "520kg Total Shelving Capacity (Blum Soft-Close)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Solid American Walnut Edge Banding & Moisture-Proof MDF Core"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_kitchen_island",
    "name": "Monolithic Quartz Waterfall Kitchen Island",
    "description": "Minimalist kitchen island featuring book-matched quartz waterfall slabs, push-to-open fluted dark timber cabinetry, and integrated concealed induction prep zone.",
    "sku_prefix": "WH-KTCH",
    "category_id": "cat_kitchen",
    "image_url": "/assets/products/interior_5.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Kitchen & Wardrobe Systems",
    "variants": [
      {
        "id": "var_kitchen_island_std",
        "product_id": "prod_kitchen_island",
        "sku": "WH-KTCH-ISL-34",
        "price_markup": 6800000.0,
        "stock_quantity": 6,
        "weight_kg": 450.0,
        "volume_m3": 6.2,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "3400mm (L) x 1100mm (W) x 900mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Honed Matte Quartz Surface & Smoked Oak Cabinets"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Fireproof Quartz Countertop"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Scratch, Stain & 280°C Heat Thermal Resistance"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Engineered Calacatta Quartz Waterfall & Fluted Marine Ply Core"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_marble_floor",
    "name": "Carrara Marble Flooring Slabs",
    "description": "Premium grade polished Italian Carrara white marble flooring tiles (600mm x 600mm x 20mm), batch-matched for seamless residential and commercial halls.",
    "sku_prefix": "FS-MARB",
    "category_id": "cat_flooring",
    "image_url": "/assets/products/interior_3.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Flooring & Marble Slabs",
    "variants": [
      {
        "id": "var_marble_slab_60",
        "product_id": "prod_marble_floor",
        "sku": "FS-MARB-SLB60",
        "price_markup": 110000.0,
        "stock_quantity": 800,
        "weight_kg": 30.0,
        "volume_m3": 0.08,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "600mm x 600mm x 20mm Thickness (per m² batch)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Polished Mirror Gloss"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible Stone"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Compressive Strength: 115 MPa"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "100% Authentic Italian Carrara White Marble"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 100,
            "unit_price": 95000.0
          },
          {
            "min_quantity": 300,
            "unit_price": 85000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_marble_calacatta",
    "name": "Bookmatched Italian Calacatta Oro Slabs",
    "description": "Authentic Italian Calacatta Oro marble slabs quarried in Carrara, Italy. Mirror-matched continuous vein panels with a 95-gloss diamond polish for dramatic feature walls.",
    "sku_prefix": "FS-MARB",
    "category_id": "cat_flooring",
    "image_url": "/assets/products/interior_3.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Flooring & Marble Slabs",
    "variants": [
      {
        "id": "var_marble_calacatta_m2",
        "product_id": "prod_marble_calacatta",
        "sku": "FS-MARB-CAL-M2",
        "price_markup": 145000.0,
        "stock_quantity": 1200,
        "weight_kg": 32.0,
        "volume_m3": 0.08,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2800mm x 1800mm x 20mm Thickness (Slab Form)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "95-Gloss Diamond Liquid Mirror Polish (Bookmatched Pair)"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible Stone"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Compressive Strength: 125 MPa (ASTM C170)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "100% Authentic Italian Calacatta Oro Natural Marble"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 100,
            "unit_price": 130000.0
          },
          {
            "min_quantity": 300,
            "unit_price": 115000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_marble_nero",
    "name": "Nero Marquina Velvet Black Marble Slabs",
    "description": "Deep obsidian black marble with stark white crystalline calcite veining. Dense micro-crystal structure with oleophobic stain pre-seal for VIP bathrooms and lobbies.",
    "sku_prefix": "FS-MARB",
    "category_id": "cat_flooring",
    "image_url": "/assets/products/interior_3.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Flooring & Marble Slabs",
    "variants": [
      {
        "id": "var_marble_nero_m2",
        "product_id": "prod_marble_nero",
        "sku": "FS-MARB-NERO-M2",
        "price_markup": 125000.0,
        "stock_quantity": 950,
        "weight_kg": 32.0,
        "volume_m3": 0.08,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2600mm x 1650mm x 20mm Thickness (per m²)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Oleophobic Sealed High-Mirror Polish"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible Stone"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Compressive Strength: 120 MPa"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Natural Spanish Nero Marquina Calcite-Veined Marble"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_marble_verde",
    "name": "Verde Alpi Emerald Luxury Marble Slabs",
    "description": "Deep alpine forest emerald marble with golden and white brecciated veining, finished with diamond liquid mirror polish for luxury powder rooms and executive suites.",
    "sku_prefix": "FS-MARB",
    "category_id": "cat_flooring",
    "image_url": "/assets/products/interior_3.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Flooring & Marble Slabs",
    "variants": [
      {
        "id": "var_marble_verde_m2",
        "product_id": "prod_marble_verde",
        "sku": "FS-MARB-VERDE-M2",
        "price_markup": 165000.0,
        "stock_quantity": 750,
        "weight_kg": 34.0,
        "volume_m3": 0.09,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2700mm x 1700mm x 20mm Thickness (per m²)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Diamond Liquid Mirror Polish"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible Stone"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Compressive Strength: 130 MPa"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Quarried Italian Verde Alpi Brecciated Serpentine Marble"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_bath_monolith",
    "name": "Monolithic Freestanding Solid Stone Bathtub",
    "description": "Solid composite mineral stone bathtub carved into an ergonomic organic oval, providing 2x thermal heat retention, velvet tactile matte finish, and integrated pop-up drain.",
    "sku_prefix": "SW-BTHT",
    "category_id": "cat_sanitary",
    "image_url": "/assets/products/interior_2.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Sanitary Ware & Baths",
    "variants": [
      {
        "id": "var_bath_monolith_std",
        "product_id": "prod_bath_monolith",
        "sku": "SW-BTHT-RES-18",
        "price_markup": 1850000.0,
        "stock_quantity": 10,
        "weight_kg": 160.0,
        "volume_m3": 1.4,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "1800mm (L) x 850mm (W) x 580mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Velvet Tactile Honed Matte White"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class 1 Fire Retardant"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "550kg Water & Bather Capacity Load Limit"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Cast Mineral Resin Composite Solid Stone (210kg Dry Weight)"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_basin_fluted",
    "name": "Freestanding Fluted Pedestal Basalt Basin",
    "description": "Carved monolithic basalt pedestal washbasin with vertical exterior flute grooves, honed anti-splash basin bowl, and floor-mounted waste connection.",
    "sku_prefix": "SW-BASN",
    "category_id": "cat_sanitary",
    "image_url": "/assets/products/interior_2.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Sanitary Ware & Baths",
    "variants": [
      {
        "id": "var_basin_fluted_std",
        "product_id": "prod_basin_fluted",
        "sku": "SW-BASN-PED-85",
        "price_markup": 680000.0,
        "stock_quantity": 14,
        "weight_kg": 55.0,
        "volume_m3": 0.4,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "450mm (Dia) x 850mm (H)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Chiseled Fluted Exterior & Honed Basin"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Non-Combustible"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Non-Porous Sealed Interior Bowl"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Monolithic Carved Natural Volcanic Basalt Stone"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_shower_brass",
    "name": "Concealed Champagne Brass Rain Shower System",
    "description": "Ceiling-recessed 400mm thermostatic rainfall shower system forged from solid brass with PVD champagne gold coating and anti-scald digital pressure balance valve.",
    "sku_prefix": "SW-SHWR",
    "category_id": "cat_sanitary",
    "image_url": "/assets/products/interior_2.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Sanitary Ware & Baths",
    "variants": [
      {
        "id": "var_shower_brass_std",
        "product_id": "prod_shower_brass",
        "sku": "SW-SHWR-BRS-40",
        "price_markup": 850000.0,
        "stock_quantity": 20,
        "weight_kg": 12.0,
        "volume_m3": 0.15,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "400mm x 400mm Ceiling Rain Head + Concealed Mixer"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "PVD Brushed Champagne Brass"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class A1 Metal"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Tested to 10 Bar Hydrostatic Pressure"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "DZR Solid Forged Brass & Ceramic Thermostatic Cartridge"
          }
        ],
        "bulk_pricing_rules": []
      }
    ]
  },
  {
    "id": "prod_lounge_panel",
    "name": "Acoustic Wood Wall Panels",
    "description": "Seamless natural American walnut slatted wood cladding panel with high-density acoustic felt backing for luxury living room and cinema customization.",
    "sku_prefix": "WH-WOOD",
    "category_id": "cat_whole_house",
    "image_url": "/assets/products/interior_4.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Whole-House Customization",
    "variants": [
      {
        "id": "var_panel_walnut",
        "product_id": "prod_lounge_panel",
        "sku": "WH-WOOD-WAL",
        "price_markup": 65000.0,
        "stock_quantity": 1200,
        "weight_kg": 12.0,
        "volume_m3": 0.04,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2400mm (H) x 600mm (W) x 21mm (D) (Single Panel)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Matte Satin Protective Varnish"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 Flame Retardant"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Noise Reduction Coefficient (NRC): 0.85"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Natural American Walnut Slats & High-Density Acoustic Felt"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 200,
            "unit_price": 58000.0
          }
        ]
      }
    ]
  },
  {
    "id": "prod_panel_acoustic",
    "name": "Acoustic Smoked Walnut Wall Slats (Pack of 4)",
    "description": "Contractor 4-panel bundle of seamless sound-dampening architectural wall slats featuring natural smoked walnut veneers over recycled acoustic PET felt backing.",
    "sku_prefix": "WH-WOOD",
    "category_id": "cat_whole_house",
    "image_url": "/assets/products/interior_4.jpeg",
    "is_active": 1,
    "created_at": "2026-11-27 22:44:44",
    "video_url": null,
    "category_name": "Whole-House Customization",
    "variants": [
      {
        "id": "var_panel_acoustic_pack4",
        "product_id": "prod_panel_acoustic",
        "sku": "WH-WOOD-WAL-PK4",
        "price_markup": 260000.0,
        "stock_quantity": 800,
        "weight_kg": 38.0,
        "volume_m3": 0.18,
        "attributes": [
          {
            "name": "dimensions",
            "display_name": "Dimensions (CAD Blueprint)",
            "value": "2400mm (H) x 600mm (W) x 21mm (D) per panel (Pack of 4)"
          },
          {
            "name": "finish",
            "display_name": "Surface Finish",
            "value": "Matte Satin Protective Oil"
          },
          {
            "name": "flammability",
            "display_name": "Fire Safety Grade",
            "value": "Class B1 Flame Retardant"
          },
          {
            "name": "load_capacity",
            "display_name": "Weight Load Limit / Traffic Grade",
            "value": "Noise Reduction Coefficient (NRC): 0.85 (5.76 m² Coverage)"
          },
          {
            "name": "material",
            "display_name": "Material Composition",
            "value": "Natural Smoked Walnut Slats & Recycled PET Acoustic Felt"
          }
        ],
        "bulk_pricing_rules": [
          {
            "min_quantity": 20,
            "unit_price": 230000.0
          }
        ]
      }
    ]
  }
];

const FALLBACK_BY_ID = Object.fromEntries(FALLBACK_CATALOG_PRODUCTS.map(item => [item.id, item]));

const normalizeCategoryId = (cat) => {
  if (cat === 'cat_marble') return 'cat_flooring';
  if (cat === 'cat_acoustic') return 'cat_whole_house';
  return cat || '';
};

export default function Catalog({ onAddToCart, initialCategory = '' }) {
  const [products, setProducts] = useState([]);
  const [projectBoards, setProjectBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(normalizeCategoryId(initialCategory));

  useEffect(() => {
    if (initialCategory !== undefined) {
      setCategory(normalizeCategoryId(initialCategory));
    }
  }, [initialCategory]);
  
  // Selected variant state per product (keyed by product ID)
  const [selectedVariants, setSelectedVariants] = useState({});
  // Selected tab per product card: 'overview' or 'blueprint' (keyed by product ID)
  const [activeCardTabs, setActiveCardTabs] = useState({});

  // Lightweight Video Showcase States (hover preview + modal player)
  const [hoveredVideoId, setHoveredVideoId] = useState(null);
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const hoverTimerRef = useRef(null);

  // Project board selection per product (keyed by product ID)
  const [selectedBoards, setSelectedBoards] = useState({});
  const [newBoardName, setNewBoardName] = useState('');
  const [creatingBoard, setCreatingBoard] = useState(false);
  const [addedItemEffect, setAddedItemEffect] = useState({});

  // CAD Sizing Calculator Modal State (Pillar 2)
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
    const initialTabs = {};
    list.forEach(p => {
      if (p.variants && p.variants.length > 0) {
        initialVariants[p.id] = p.variants[0];
      }
      initialTabs[p.id] = 'overview';
    });
    setSelectedVariants(initialVariants);
    setActiveCardTabs(initialTabs);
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

      // Filter out temporary test records and attach video_url metadata if remote DB has not migrated yet
      let cleanData = prodData
        .filter(p => p.name && !p.name.startsWith('Test') && !p.name.startsWith('Size '))
        .map(p => ({
          ...p,
          video_url: p.video_url || FALLBACK_BY_ID[p.id]?.video_url || null,
          variants: (p.variants || []).map(v => ({
            ...v,
            price_markup: Number(v.price_markup || 0)
          }))
        }));

      // Ensure new Luxury Seating & Furniture collection appears even if remote VPS has not restarted yet
      if (!cleanData.some(p => p.category_id === 'cat_furniture')) {
        const furnitureItems = FALLBACK_CATALOG_PRODUCTS.filter(p => p.category_id === 'cat_furniture');
        cleanData = [...cleanData, ...furnitureItems];
      }

      const activeList = applyCatalogProducts(cleanData);

      // Fetch project boards (non-blocking)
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
        // Ignore optional project board fetch errors
      }

      setLoading(false);
    } catch {
      clearTimeout(timeoutId);
      // Immediate local JSON fallback so the showroom never renders an empty or broken screen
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
    if (!activeVideoModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideoModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideoModal]);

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

  const toggleCardTab = (productId, tab) => {
    setActiveCardTabs(prev => ({ ...prev, [productId]: tab }));
  };

  const handleAddToCartClick = (product) => {
    const variant = selectedVariants[product.id] || (product.variants && product.variants[0]);
    if (!variant) return;

    if (onAddToCart) {
      onAddToCart(variant.id, product.name, variant.sku, variant.price_markup);
    }

    // Snappy visual feedback on the button
    setAddedItemEffect(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemEffect(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const getWhatsAppProductLink = (product) => {
    const variant = selectedVariants[product.id] || (product.variants && product.variants[0]);
    const priceStr = variant ? `₦${variant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}` : '';
    const skuStr = variant ? variant.sku : '';
    const msg = `Hello HC Group, I am interested in ordering/inquiring about:\n*${product.name}*\nSKU: ${skuStr}\nPrice: ${priceStr}\n\nPlease share lead time and delivery schedule to Maiduguri / our site. Thank you.`;
    return `https://wa.me/2349068875555?text=${encodeURIComponent(msg)}`;
  };

  // Open CAD Sizing Modal for a specific product
  const handleOpenCadModal = (product) => {
    if (!product) return;
    setActiveCadModal(product);
    setCadAddedEffect(false);

    // Contextually preset realistic dimensions based on category
    if (product.category_id === 'cat_carpets') {
      setCadDimensions({
        widthMm: 3000,
        heightMm: 2000,
        depthMm: 12,
        materialGrade: 'highland_wool_silk',
        projectNote: 'Living room custom area rug'
      });
    } else if (product.category_id === 'cat_furniture') {
      setCadDimensions({
        widthMm: 2450,
        heightMm: 1220,
        depthMm: 960,
        materialGrade: 'carved_beechwood_velvet',
        projectNote: 'Bespoke royal salon seating upholstery & 24K gilt finish'
      });
    } else if (product.category_id === 'cat_doors') {
      setCadDimensions({
        widthMm: 1200,
        heightMm: 2800,
        depthMm: 80,
        materialGrade: 'solid_hardwood_core',
        projectNote: 'Grand entrance architectural pivot aperture'
      });
    } else if (product.category_id === 'cat_kitchen') {
      setCadDimensions({
        widthMm: 3200,
        heightMm: 2400,
        depthMm: 650,
        materialGrade: 'walnut_veneer_mdf',
        projectNote: 'Floor-to-ceiling modular wardrobe joinery'
      });
    } else if (product.category_id === 'cat_flooring') {
      setCadDimensions({
        widthMm: 1200,
        heightMm: 600,
        depthMm: 20,
        materialGrade: 'carrara_polished_marble',
        projectNote: 'Batch-matched marble flooring slabs'
      });
    } else {
      setCadDimensions({
        widthMm: 2000,
        heightMm: 2400,
        depthMm: 50,
        materialGrade: 'composite_resin_stone',
        projectNote: 'Custom architectural specifications'
      });
    }
  };

  // Real-time CAD sizing math calculation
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
    } else if (activeCadModal?.category_id === 'cat_flooring') {
      densityKgM3 = 2700;
      baseRatePerM2 = 180000;
    } else if (activeCadModal?.category_id === 'cat_kitchen') {
      densityKgM3 = 650;
      baseRatePerM2 = 420000;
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
    const customSku = `CAD-${(activeCadModal.sku_prefix || 'HC').toUpperCase()}-${cadDimensions.widthMm}x${cadDimensions.heightMm}`;
    const customName = `${activeCadModal.name} (Custom CAD: ${cadDimensions.widthMm}mm × ${cadDimensions.heightMm}mm)`;
    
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
    const msg = `Hello HC Group Technical Team, I need an official custom CAD production quotation for:\n*${activeCadModal.name}*\n\n*Custom Blueprint Specifications:*\n• Width: ${cadDimensions.widthMm} mm\n• Height/Length: ${cadDimensions.heightMm} mm\n• Depth/Thickness: ${cadDimensions.depthMm} mm\n• Calculated Surface Area: ${quote.areaM2} m²\n• Calculated Volume: ${quote.volumeM3} m³\n• Estimated Unit Weight: ${quote.estimatedWeightKg} kg\n• Material Grade: ${cadDimensions.materialGrade.replace(/_/g, ' ').toUpperCase()}\n• Estimated Custom Supply Rate: ₦${quote.estimatedPrice.toLocaleString('en-NG')}\n• Recommended Fleet: ${quote.transportRecommendation.toUpperCase()}\n\nDelivery Destination: Maiduguri / Project Site.\nPlease review aperture parameters and confirm production schedule.`;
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
      alert('Please select or create a Project Board first');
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
      if (!res.ok) throw new Error('Failed to assign item');
      
      const targetBoard = projectBoards.find(b => b.id === boardId);
      alert(`Assigned "${variant.sku}" to Board "${targetBoard?.name}". You can review freight in the Cart/Project Board.`);
      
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
        <p style={{ fontFamily: 'var(--font-display)', color: '#aa8c2c', fontSize: '1.5rem' }}>
          Loading Architectural Materials...
        </p>
      </div>
    );
  }

  const cadQuote = activeCadModal ? calculateCadQuote() : null;
  const activeVideoVariant = activeVideoModal
    ? (selectedVariants[activeVideoModal.id] || (activeVideoModal.variants && activeVideoModal.variants[0]))
    : null;

  return (
    <div className="catalog-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="badge-luxury">WHOLE-HOUSE ARCHITECTURAL PORTFOLIO</span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.25rem' }}>
            Materials Catalog & CAD Specifications
          </h2>
          <p style={{ color: '#334155', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Factory-direct pricing in Nigerian Naira (₦), configurable dimensions, and 1-tap WhatsApp consultation.
          </p>
        </div>

        {/* Quick Project Board Creator */}
        <form onSubmit={handleCreateBoard} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', width: '100%', maxWidth: '440px' }}>
          <input 
            type="text" 
            placeholder="New Project Board (e.g. Master Suite)" 
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '6px',
              border: '1px solid var(--color-border-light)',
              fontSize: '0.85rem',
              flex: '1 1 180px',
              minWidth: 0,
              maxWidth: '100%'
            }}
          />
          <button 
            type="submit" 
            className="btn-gold"
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
            disabled={creatingBoard}
          >
            <Plus size={16} /> New Board
          </button>
        </form>
      </div>

      <div className="catalog-layout">
        {/* Sidebar Filters */}
        <aside className="filter-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 className="filter-title" style={{ margin: 0 }}>Filter Portfolio</h3>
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
            <label>Keyword Search</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                className="filter-input" 
                placeholder="e.g. Throne Chair, Silk Carpet, Pivot Door..." 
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
            <label>Material Classification</label>
            <select 
              className="filter-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Architectural Lines</option>
              <option value="cat_furniture">Luxury Seating & Bespoke Furniture</option>
              <option value="cat_doors">Luxury Doors & Entries</option>
              <option value="cat_carpets">Luxury Architectural Carpets & Rugs</option>
              <option value="cat_whole_house">Whole-House Customization</option>
              <option value="cat_flooring">Flooring & Marble Slabs</option>
              <option value="cat_kitchen">Kitchen & Wardrobe Systems</option>
              <option value="cat_sanitary">Sanitary Ware & Baths</option>
            </select>
          </div>

          {/* Interactive CAD Sizing Calculator Callout Box */}
          <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--color-border-gold)', marginTop: '2rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '1px', color: 'var(--color-gold-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem' }}>
              <Calculator size={14} color="var(--color-gold)" /> CUSTOM CAD SIZING MATRIX
            </span>
            <p style={{ fontSize: '0.85rem', color: '#334155', lineHeight: '1.5', marginBottom: '1rem' }}>
              Need non-standard apertures, custom rug dimensions, or book-matched slab square meters? Calculate instant CAD blueprints.
            </p>
            <button
              className="btn-gold"
              style={{ width: '100%', padding: '0.6rem', fontSize: '0.82rem', justifyContent: 'center', marginBottom: '0.5rem' }}
              onClick={() => handleOpenCadModal(filteredProducts[0] || products[0])}
            >
              <Ruler size={14} /> Open CAD Sizer Tool
            </button>
            <a 
              href={`https://wa.me/2349068875555?text=${encodeURIComponent('Hello HC Group, I need custom dimension quotes for an architectural commission in Maiduguri / Nigeria.')}`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="whatsapp-action-btn"
              style={{ padding: '0.5rem', fontSize: '0.82rem', justifyContent: 'center' }}
            >
              <MessageCircle size={14} /> WhatsApp Hotline (+234 9068875555)
            </a>
          </div>
        </aside>

        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1, minWidth: 0, width: '100%' }}>
          
          {/* Quick-Filter Horizontal Category Pills */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
            {[
              { id: '', label: 'All Collections' },
              { id: 'cat_furniture', label: 'Luxury Chairs & Furniture' },
              { id: 'cat_doors', label: 'Luxury Doors' },
              { id: 'cat_carpets', label: 'Luxury Carpets & Rugs' },
              { id: 'cat_whole_house', label: 'Whole-House Joinery' },
              { id: 'cat_flooring', label: 'Marble & Stone' },
              { id: 'cat_kitchen', label: 'Kitchen & Wardrobe' },
              { id: 'cat_sanitary', label: 'Sanitary Ware' }
            ].map(cat => {
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  style={{
                    whiteSpace: 'nowrap',
                    padding: '0.6rem 1.25rem',
                    borderRadius: '2px',
                    fontSize: '0.78rem',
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

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid var(--color-border-light)' }}>
              <Layers size={48} color="#94a3b8" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-bg-navy)', marginBottom: '0.5rem' }}>No Materials Found</h3>
              <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                No materials matched your filter query "{search}". Try searching for another item or reset filters.
              </p>
              <button 
                className="btn-gold"
                onClick={() => { setSearch(''); setCategory(''); }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => {
                const currentVariant = selectedVariants[product.id] || (product.variants && product.variants[0]);
                const currentTab = activeCardTabs[product.id] || 'overview';
                const isAdded = addedItemEffect[product.id];
                const isVideoHovered = hoveredVideoId === product.id && Boolean(product.video_url);
                
                return (
                  <article key={product.id} className="product-card">
                    {/* Visual Header */}
                    <div 
                      className="product-image-container"
                      onMouseEnter={() => handleCardMouseEnter(product)}
                      onMouseLeave={handleCardMouseLeave}
                    >
                      <span className="product-category-tag">
                        {product.category_name || (
                          product.category_id === 'cat_furniture' ? 'Luxury Seating & Furniture' :
                          product.category_id === 'cat_carpets' ? 'Luxury Architectural Carpets' :
                          product.category_id === 'cat_doors' ? 'Luxury Doors & Entries' :
                          product.category_id === 'cat_flooring' ? 'Flooring & Marble' :
                          product.category_id === 'cat_kitchen' ? 'Kitchen & Wardrobe' :
                          product.category_id === 'cat_sanitary' ? 'Sanitary Ware' :
                          product.category_id === 'cat_whole_house' ? 'Whole-House Custom' :
                          'Architectural Specification'
                        )}
                      </span>
                      <span style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: 'rgba(12, 22, 48, 0.88)',
                        backdropFilter: 'blur(6px)',
                        WebkitBackdropFilter: 'blur(6px)',
                        border: '1px solid rgba(16, 185, 129, 0.4)',
                        color: '#34d399',
                        fontSize: '0.7rem',
                        fontWeight: '600',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        zIndex: 2
                      }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                        Direct Supply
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
                        <Sparkles size={40} style={{ color: '#d4af37', marginBottom: '0.5rem' }} />
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', letterSpacing: '1px', padding: '0 1rem', textAlign: 'center' }}>
                          {product.name}
                        </div>
                      </div>

                      {/* Lightweight Inline Muted Video Preview on Hover */}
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

                      {/* Showcase Video Trigger Badge */}
                      {product.video_url && (
                        <button
                          type="button"
                          className="product-video-badge"
                          onClick={(e) => {
                            e.stopPropagation();
                            setHoveredVideoId(null);
                            setActiveVideoModal(product);
                          }}
                          title="Watch full showroom motion showcase"
                        >
                          <Play size={12} fill="currentColor" />
                          <span>{isVideoHovered ? 'Playing Preview • Expand' : 'Video Showcase'}</span>
                        </button>
                      )}
                    </div>

                    <div className="product-info">
                      {/* Title & Short Description */}
                      <h3 className="product-name">{product.name}</h3>
                      
                      {/* Tab selection switches */}
                      <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border-light)', marginBottom: '1rem' }}>
                        <button 
                          onClick={() => toggleCardTab(product.id, 'overview')}
                          style={{
                            flex: 1,
                            padding: '0.5rem',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            border: 'none',
                            background: 'none',
                            borderBottom: currentTab === 'overview' ? '2.5px solid var(--color-gold)' : 'none',
                            color: currentTab === 'overview' ? 'var(--color-bg-navy)' : '#64748b',
                            cursor: 'pointer'
                          }}
                        >
                          Overview & Order
                        </button>
                        <button 
                          onClick={() => toggleCardTab(product.id, 'blueprint')}
                          style={{
                            flex: 1,
                            padding: '0.5rem',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            border: 'none',
                            background: 'none',
                            borderBottom: currentTab === 'blueprint' ? '2.5px solid var(--color-gold)' : 'none',
                            color: currentTab === 'blueprint' ? 'var(--color-bg-navy)' : '#64748b',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <FileText size={12} /> CAD Specifications
                        </button>
                      </div>

                      {currentTab === 'overview' ? (
                        <div>
                          <p className="product-desc" style={{ minHeight: '44px', fontSize: '0.88rem', color: '#334155', marginBottom: '0.75rem', lineHeight: '1.5' }}>
                            {product.description}
                          </p>

                          {/* Variant Selection */}
                          {product.variants && product.variants.length > 1 && (
                            <div className="filter-group" style={{ marginBottom: '0.75rem' }}>
                              <label style={{ fontSize: '0.75rem', fontWeight: '600', color: '#475569' }}>Configuration / Spec</label>
                              <select 
                                className="filter-select" 
                                value={currentVariant?.id || ''}
                                onChange={(e) => handleVariantChange(product.id, e.target.value, product)}
                                style={{ padding: '0.45rem', fontSize: '0.85rem' }}
                              >
                                {product.variants.map((v) => (
                                  <option key={v.id} value={v.id}>
                                    SKU: {v.sku} — ₦{v.price_markup.toLocaleString('en-NG')}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          {/* Price Display */}
                          {currentVariant && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.75rem' }}>
                              <div className="variant-price" style={{ margin: 0 }}>
                                ₦{currentVariant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                              </div>
                              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                                Base Supply (Ex-Factory)
                              </span>
                            </div>
                          )}

                          {/* Custom CAD Sizer Trigger Button */}
                          <button
                            type="button"
                            onClick={() => handleOpenCadModal(product)}
                            style={{
                              width: '100%',
                              padding: '0.45rem',
                              fontSize: '0.78rem',
                              color: 'var(--color-bg-navy)',
                              backgroundColor: '#f1f5f9',
                              border: '1px solid #cbd5e1',
                              borderRadius: '6px',
                              marginBottom: '0.75rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.35rem',
                              cursor: 'pointer',
                              fontWeight: '600',
                              transition: 'var(--transition-fast)'
                            }}
                          >
                            <Ruler size={13} color="var(--color-gold-muted)" />
                            <span>Custom CAD Aperture & Sizing Calculator</span>
                          </button>

                          {/* Action Buttons */}
                          <div className="product-card-actions">
                            <button
                              className="btn-gold"
                              style={{
                                padding: '0.65rem 0.75rem',
                                fontSize: '0.85rem',
                                justifyContent: 'center',
                                backgroundColor: isAdded ? '#10b981' : 'var(--color-gold)',
                                color: isAdded ? '#ffffff' : 'var(--color-bg-navy)'
                              }}
                              onClick={() => handleAddToCartClick(product)}
                            >
                              {isAdded ? (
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
                              href={getWhatsAppProductLink(product)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="whatsapp-action-btn"
                              style={{
                                padding: '0.65rem 0.5rem',
                                fontSize: '0.8rem',
                                justifyContent: 'center'
                              }}
                              title="Quick inquiry on WhatsApp"
                            >
                              <MessageCircle size={15} /> WhatsApp
                            </a>
                          </div>
                        </div>
                      ) : (
                        /* Blueprint specs list EAV parameters */
                        <div style={{ minHeight: '166px', fontSize: '0.8rem', color: '#475569', backgroundColor: '#f8fafc', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--color-border-light)', marginBottom: '1rem' }}>
                          <div style={{ fontWeight: '700', color: 'var(--color-bg-navy)', marginBottom: '0.5rem', borderBottom: '1px solid var(--color-border-light)', paddingBottom: '0.25rem' }}>
                            TECHNICAL SPECIFICATION GRID
                          </div>
                          {currentVariant && currentVariant.attributes && currentVariant.attributes.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                              {currentVariant.attributes.map((attr, idx) => (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #e2e8f0', paddingBottom: '0.2rem', gap: '0.5rem' }}>
                                  <span style={{ color: '#64748b' }}>{attr.display_name}</span>
                                  <span style={{ fontWeight: '600', color: '#1e293b', textAlign: 'right' }}>{attr.value}</span>
                                </div>
                              ))}
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#64748b' }}>Weight</span>
                                <span style={{ fontWeight: '600', color: '#1e293b' }}>{currentVariant.weight_kg} kg</span>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#64748b' }}>Volume</span>
                                <span style={{ fontWeight: '600', color: '#1e293b' }}>{currentVariant.volume_m3} m³</span>
                              </div>
                            </div>
                          ) : (
                            <p style={{ color: '#94a3b8' }}>Custom milling available on request.</p>
                          )}
                        </div>
                      )}

                      {/* Project Board Allocation */}
                      <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <select 
                            className="filter-select"
                            value={selectedBoards[product.id] || ''}
                            onChange={(e) => setSelectedBoards(prev => ({ ...prev, [product.id]: e.target.value }))}
                            style={{ padding: '0.35rem', fontSize: '0.75rem' }}
                          >
                            {projectBoards.map((b) => (
                              <option key={b.id} value={b.id}>
                                Board: {b.name}
                              </option>
                            ))}
                            {projectBoards.length === 0 && (
                              <option value="">Default Project</option>
                            )}
                          </select>
                          <button 
                            onClick={() => handleAssignToBoard(product.id)}
                            className="btn-outline"
                            style={{ width: 'auto', padding: '0.35rem 0.75rem', fontSize: '0.75rem', whiteSpace: 'nowrap' }}
                          >
                            Assign
                          </button>
                        </div>
                      </div>

                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Showroom Motion Video Lightbox Modal */}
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
                  <Video size={11} style={{ marginRight: '4px' }} /> SHOWROOM MOTION SHOWCASE
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#ffffff', margin: '0.45rem 0 0.2rem 0' }}>
                  {activeVideoModal.name}
                </h3>
                <p style={{ color: '#cbd5e1', fontSize: '0.84rem', margin: 0, lineHeight: '1.45' }}>
                  {activeVideoModal.description}
                </p>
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
                aria-label="Close video showcase"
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
                  <>
                    <span style={{ display: 'block', fontSize: '0.72rem', color: '#94a3b8', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      SKU: {activeVideoVariant.sku} • Direct Factory Supply
                    </span>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-gold)' }}>
                      ₦{activeVideoVariant.price_markup.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                    </div>
                  </>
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
                      <Check size={16} /> Added to Order!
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
                  <MessageCircle size={15} /> WhatsApp Concierge
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pillar 2: Interactive CAD Sizing & Area Calculator Modal */}
      {activeCadModal && cadQuote && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(7, 13, 30, 0.75)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1.5px solid var(--color-border-gold)',
            boxShadow: 'var(--shadow-xl)',
            width: '100%',
            maxWidth: '680px',
            maxHeight: '92vh',
            overflowY: 'auto',
            position: 'relative',
            padding: '2rem'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
              <div>
                <span className="badge-luxury" style={{ margin: 0, padding: '0.2rem 0.65rem', fontSize: '0.72rem' }}>
                  <Calculator size={11} style={{ marginRight: '4px' }} /> MILLIMETER CAD APERTURE SIZER
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--color-bg-navy)', margin: '0.4rem 0 0.2rem 0' }}>
                  {activeCadModal.name}
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.85rem', margin: 0 }}>
                  Enter tailored dimensions to calculate instant surface area, volumetric mass, and custom pricing in ₦.
                </p>
              </div>
              <button
                onClick={() => setActiveCadModal(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  padding: '4px'
                }}
                aria-label="Close CAD Sizer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Inputs Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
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
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.95rem',
                    fontFamily: 'monospace',
                    fontWeight: '700'
                  }}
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
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.95rem',
                    fontFamily: 'monospace',
                    fontWeight: '700'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.35rem' }}>
                  Thickness / Pile Depth (mm)
                </label>
                <input
                  type="number"
                  min="5"
                  max="1500"
                  step="5"
                  value={cadDimensions.depthMm}
                  onChange={(e) => setCadDimensions(prev => ({ ...prev, depthMm: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.95rem',
                    fontFamily: 'monospace',
                    fontWeight: '700'
                  }}
                />
              </div>
            </div>

            {/* Material Grade Selection */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.35rem' }}>
                Specification & Material Density Grade
              </label>
              <select
                value={cadDimensions.materialGrade}
                onChange={(e) => setCadDimensions(prev => ({ ...prev, materialGrade: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.75rem',
                  borderRadius: '6px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.9rem',
                  backgroundColor: '#ffffff'
                }}
              >
                <option value="carved_beechwood_velvet">Hand-Carved European Beechwood, 24K Gold Leaf & Silk Velvet</option>
                <option value="highland_wool_silk">Highland Wool & Mulberry Silk Blend (1,200,000 Knots/m²)</option>
                <option value="pure_silk">100% Pure Mulberry Silk Luxury Weave (1,600,000 Knots/m²)</option>
                <option value="solid_hardwood_core">Solid Hardwood & Thermal Insulated Core (Heavy Architectural Grade)</option>
                <option value="carrara_polished_marble">100% Authentic Carrara Marble (20mm Mirror Gloss Polish)</option>
                <option value="walnut_veneer_mdf">American Walnut Millwork & Moisture-Proof Acoustic Core</option>
              </select>
            </div>

            {/* Calculated Metrics Display Bar */}
            <div style={{
              backgroundColor: '#070d1e',
              color: '#ffffff',
              borderRadius: '8px',
              padding: '1.25rem',
              marginBottom: '1.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '1rem',
              textAlign: 'center'
            }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Surface Area</span>
                <div style={{ fontFamily: 'monospace', fontSize: '1.25rem', fontWeight: '700', color: '#ffffff' }}>
                  {cadQuote.areaM2} m²
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Volume</span>
                <div style={{ fontFamily: 'monospace', fontSize: '1.25rem', fontWeight: '700', color: '#ffffff' }}>
                  {cadQuote.volumeM3} m³
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Est. Weight</span>
                <div style={{ fontFamily: 'monospace', fontSize: '1.25rem', fontWeight: '700', color: '#ffffff' }}>
                  {cadQuote.estimatedWeightKg} kg
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transport Fleet</span>
                <div style={{ fontFamily: 'monospace', fontSize: '1rem', fontWeight: '700', color: '#34d399', textTransform: 'uppercase' }}>
                  {cadQuote.transportRecommendation.replace('_', ' ')}
                </div>
              </div>
            </div>

            {/* Price Calculation and Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.25rem' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b' }}>Estimated Tailored Supply Rate</span>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: '700', color: 'var(--color-bg-navy)' }}>
                  ₦{cadQuote.estimatedPrice.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </div>
                <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: '600' }}>
                  Millimeter CAD Precision Guaranteed
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{
                    padding: '0.75rem 1.25rem',
                    fontSize: '0.88rem',
                    backgroundColor: cadAddedEffect ? '#10b981' : 'var(--color-gold)',
                    color: cadAddedEffect ? '#ffffff' : 'var(--color-bg-navy)',
                    fontWeight: '700'
                  }}
                  onClick={handleAddCadToCart}
                >
                  {cadAddedEffect ? (
                    <>
                      <CheckCircle2 size={16} /> Added to BoQ!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Add Custom Sized Item
                    </>
                  )}
                </button>

                <a
                  href={getWhatsAppCadLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-action-btn"
                  style={{ padding: '0.75rem 1.1rem', fontSize: '0.85rem' }}
                >
                  <MessageCircle size={16} /> WhatsApp Blueprint
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
