-- Master Seed Data for HC Group (H-C COMPANY LTD) Whole-House Architectural & Interior Showroom
-- Currency: Nigerian Naira (₦) | Headquarters: Sir Kashim Ibrahim Way, Maiduguri, Borno State

-- 1. Industrial & Showroom Categories
INSERT OR REPLACE INTO categories (id, name, slug, parent_id) VALUES
('cat_doors', 'Luxury Doors & Entries', 'luxury-doors-entries', NULL),
('cat_carpets', 'Luxury Architectural Carpets & Rugs', 'luxury-carpets-rugs', NULL),
('cat_furniture', 'Luxury Seating & Bespoke Furniture', 'luxury-seating-furniture', NULL),
('cat_kitchen', 'Kitchen & Wardrobe Systems', 'kitchen-wardrobe', NULL),
('cat_flooring', 'Flooring & Marble Slabs', 'flooring-staircase', NULL),
('cat_sanitary', 'Sanitary Ware & Baths', 'sanitary-ware', NULL),
('cat_whole_house', 'Whole-House Customization', 'whole-house-customization', NULL);

-- 2. Technical EAV Attributes
INSERT OR REPLACE INTO attributes (id, name, display_name, data_type) VALUES
('attr_material', 'material', 'Material Composition', 'string'),
('attr_dimensions', 'dimensions', 'Dimensions (CAD Blueprint)', 'string'),
('attr_load', 'load_capacity', 'Weight Load Limit / Traffic Grade', 'string'),
('attr_finish', 'finish', 'Surface Finish', 'string'),
('attr_flammability', 'flammability', 'Fire Safety Grade', 'string');

-- 2b. Clean Up Legacy Test Rows, Category Mismatches & Unscaled Prices on Existing DB Volumes
DELETE FROM products WHERE name LIKE 'Test%' OR name LIKE 'Size %';
DELETE FROM products WHERE id IN ('prod_tlga1clrw', 'prod_8tym96aw6', 'prod_a41qehcww', 'prod_rmwf3xxza', 'prod_qmyqs8voh', 'prod_jz92mp2l0', 'prod_rqg5l1smf', 'prod_d0l6bzwnr', 'prod_rami8g9fy', 'prod_pok6r4kf4', 'prod_wardrobe', 'prod_bathtub');
DELETE FROM product_variants WHERE product_id NOT IN (SELECT id FROM products);

-- 3. Products
-- -------------------------------------------------------------------------------------
-- A. LUXURY DOORS & ENTRIES (10 Products)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_door_pivot', 'Monolithic Oxidized Copper Pivot Door', 'Grand 2.8m architectural pivot entrance portal featuring textured hand-hammered copper cladding, solid walnut core, and high-security biometric multi-point locking.', 'DR-PVT', 'cat_doors', '/assets/products/door_1.jpeg', NULL, 1),
('prod_door_french', 'Aurelia Slim Steel French Double Doors', 'Architectural slim-profile carbon steel frame double glass entrance doors with matte black powder coat and double-glazed tempered Low-E acoustic glass.', 'DR-FRN', 'cat_doors', '/assets/products/door_2.jpeg', NULL, 1),
('prod_door_sliding', 'Minimalist Thermal-Break Sliding Portal', 'High-performance sliding glass portal with soft-close concealed tracks and multi-point automated locking, engineered for floor-to-ceiling panoramic spans.', 'DR-SLD', 'cat_doors', '/assets/products/door_3.jpeg', NULL, 1),
('prod_door_classic', 'Imperial Hand-Carved European Oak Portal', 'Traditional solid Slavonian European oak entry door with hand-carved classical reliefs, gold leaf accents, and heavy forged brass locksets.', 'DR-OAK', 'cat_doors', '/assets/products/door_4.jpeg', NULL, 1),
('prod_door_flush', 'Concealed Frame Invisible Interior Door', 'Sub-millimeter aluminum concealed jamb wall-integrated interior doors with 3D adjustable magnetic latch, primed for seamless wall finish matching.', 'DR-FLS', 'cat_doors', '/assets/products/door_5.jpeg', NULL, 1),
('prod_door_glass', 'Acid-Etched Reeded Glass Privacy Door', 'Architectural reeded fluted tempered glass interior door with brushed champagne gold perimeter frame and ergonomic solid brass lever hardware.', 'DR-GLS', 'cat_doors', '/assets/products/door_6.jpeg', NULL, 1),
('prod_door_bronze', 'Smoked Bronze Armored Executive Entryway', 'Bespoke oversized residential security entrance faced with hand-patinated smoked architectural bronze over an aircraft-grade reinforced steel core.', 'DR-BRZ', 'cat_doors', '/assets/products/door_7.jpeg', NULL, 1),
('prod_door_armored', 'Heavy Armored Security Vault Pivot Portal', 'Class 4 high-security entrance door with internal steel ballistic lattice, 14-point computerized locking bolts, and continuous acoustic drop seals.', 'DR-SEC', 'cat_doors', '/assets/products/door_8.jpeg', NULL, 1),
('prod_door_walnut_pivot', 'Acoustic Slat American Walnut Pivot Door', 'Contemporary entrance door featuring vertical solid American walnut acoustic fluting and German concealed hydraulic 360° fluid pivot floor spring.', 'DR-WAL', 'cat_doors', '/assets/products/door_9.jpeg', NULL, 1),
('prod_door_teak', 'Louvered Natural Aged Teak Villa Door', 'Weather-resistant Burmese aged teak exterior entrance door with integrated insect ventilation mesh, marine-grade seals, and brushed bronze hardware.', 'DR-LOU', 'cat_doors', '/assets/products/door_10.jpeg', NULL, 1);

-- -------------------------------------------------------------------------------------
-- B. LUXURY ARCHITECTURAL CARPETS & RUGS (10 Products — All Strictly Mapped to cat_carpets)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_carpet_isfahan', 'Royal Isfahan Hand-Knotted Silk & Wool Rug', 'Museum-grade floor covering woven with 80% New Zealand highland wool and pure mulberry silk relief, boasting 1,200,000 knots/m² in royal midnight navy and gold.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_1.jpeg', '/assets/products/carpets/carpet_showcase.mp4', 1),
('prod_carpet_kashan', 'Imperial Kashan Medallion Classical Carpet', 'Monumental classical medallion rug woven with hand-spun Ghazni wool and antique herbal dyes, engineered for presidential estates and grand reception salons.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_2.jpeg', NULL, 1),
('prod_carpet_tabriz', 'Tabriz Mahi Heritage Silk & Gold Weft Rug', 'Celebrated Tabriz fish motif rug woven with high-twist pure silk on a fine cotton warp, featuring luminous reflective glaze and metallic lurex borders.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_3.jpeg', NULL, 1),
('prod_carpet_abstract', 'Aura Minimalist Abstract Bamboo Silk Carpet', 'Modern low-profile architectural area rug woven from botanical bamboo silk and fine matte wool, with hand-carved high-low relief in platinum and charcoal ombre.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_4.jpeg', NULL, 1),
('prod_carpet_heriz', 'Heriz Geometric Royal Palace Wool Carpet', 'Bold rectilinear architectural medallion rug in rich terracotta, deep indigo, and sun-aged gold. High-lanolin mountain wool pile engineered for heavy footfall.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_5.jpeg', NULL, 1),
('prod_carpet_oushak', 'Anatolian Oushak Soft-Tone Living Rug', 'Subtle Turkish Oushak styling characterized by soft pastel earth tones, large-scale botanical palmettes, and an ultra-plush velvety foot feel for master suites.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_6.jpeg', NULL, 1),
('prod_carpet_qom', 'Qom Pure Mulberry Silk Masterpiece', 'The pinnacle of fine weaving: 100% pure organic mulberry silk warp, weft, and pile boasting 1,600,000 knots/m² with dual-direction chromatic light reflection.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_8.jpeg', NULL, 1),
('prod_carpet_nain', 'Nain Habibian Arabesque Silk & Wool Rug', 'Prestigious 6-La weave rug rendered in cream ivory, navy sapphire, and sky blue with pure silk outlining around every individual blossom and intertwining vine.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_10.jpeg', NULL, 1),
('prod_carpet_runner', 'Executive Palace Grand Gallery Silk Runner', 'High-traffic commercial-grade silk and wool runner (6,000mm x 1,000mm) crafted for monumental grand entryways, diplomatic corridors, and presidential galleries.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_11.jpeg', NULL, 1),
('prod_carpet_sapphire', 'Presidential Sapphire Hand-Carved Silk Rug', 'Deep sapphire blue foundation with hand-carved floral scrolls and raised champagne gold silk highlights, woven for VIP suites and formal boardrooms.', 'HC-CRPT', 'cat_carpets', '/assets/products/carpets/carpet_12.jpeg', NULL, 1);

-- -------------------------------------------------------------------------------------
-- C. LUXURY SEATING & BESPOKE FURNITURE (21 Hand-Carved Royal Salon Suites & Armchairs)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_chair_01', 'Imperial Celadon & 24K Gold-Leaf Throne Pair', 'Pair of hand-carved kiln-dried beechwood royal throne armchairs finished in mirror 24K gold leaf with deep button-tufted celadon velvet backs and silver-brocade damask cushions.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_01.jpeg', '/assets/products/chairs/chair_video_01.mp4', 1),
('prod_chair_02', 'Sovereign Celadon Button-Tufted Royal Bergère', 'Ceremonial high-crest single throne armchair featuring Rococo acanthus leaf hand-carving, celadon silk-velvet diamond tufting, and tailored bolster accent.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_02.jpeg', '/assets/products/chairs/chair_video_02.mp4', 1),
('prod_chair_03', 'Imperial Celadon & Gold-Leaf 4-Seater Majlis Sofa', 'Monumental 4-seater palace salon divan crowned with a gilded baroque central medallion, metallic jacquard seat deck, and hand-knotted tassel cushions.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_03.jpeg', '/assets/products/chairs/chair_video_03.mp4', 1),
('prod_chair_04', 'Royal Celadon VIP Reception Duo & Gilt Side Table', 'Coordinated diplomatic reception conversation set combining two carved 24K gold-leaf celadon thrones with a matching marble-top gilded gueridon table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_04.jpeg', NULL, 1),
('prod_chair_05', 'Ottoman Mink Velvet & Antique Bronze 7-Seater Suite', 'Complete 7-piece executive salon ensemble crafted from solid beechwood in burnished antique bronze patina, deep mink velvet tufting, and smoked glass center table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_05.jpeg', '/assets/products/chairs/chair_video_04.mp4', 1),
('prod_chair_06', 'Mink Velvet Wingback Pair & Obsidian Glass Table', 'Twin high-back diamond-tufted mink velvet salon armchairs paired with an ornate cabriole-leg antique bronze and tempered obsidian glass cocktail table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_06.jpeg', '/assets/products/chairs/chair_video_05.mp4', 1),
('prod_chair_07', 'Lattice-Arm Antique Bronze 3-Seater Salon Divan', 'Sculptural 3-seater salon sofa featuring pierced latticework beechwood side panels in antique pewter-bronze, floral silk jacquard seat deck, and bullion fringe pillows.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_07.jpeg', '/assets/products/chairs/chair_video_06.mp4', 1),
('prod_chair_08', 'Versailles Champagne Gold & Ivory Tufted 4-Seater Sofa', 'Neoclassical architectural 4-seater salon sofa with satin champagne-gold fluted rails, pearl-ivory velvet diamond tufting, and pleated waterfall base.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_08.jpeg', '/assets/products/chairs/chair_video_07.mp4', 1),
('prod_chair_09', 'Grand Versailles Ivory & Emperador Marble 9-Piece Suite', 'Full presidential majlis commission comprising twin 4-seater tufted sofas, four high-wing salon chairs, and three polished Emperador marble-top gilded tables.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_09.jpeg', '/assets/products/chairs/chair_video_08.mp4', 1),
('prod_chair_10', 'Pleated-Flank Champagne Gold Architectural Settee', 'Tailored salon settee detailed with vertical pleated exterior velvet flanks, hand-carved crest ornament, and stain-resistant ivory damask cushion.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_10.jpeg', NULL, 1),
('prod_chair_11', 'Executive Ivory Salon Suite with Twin Marble Tables', 'Turnkey formal living room furniture package pairing champagne-gilt ivory tufted seating with bookmatched brown Emperador marble center and side tables.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_11.jpeg', NULL, 1),
('prod_chair_12', 'Anatolian Platinum Rose-Filigree 8-Seater Salon Suite', 'Flagship metallic champagne-silver reception suite showcasing open-pierced rose-relief arm panels, dove-grey velvet upholstery, and hexagonal filigree center table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_12.jpeg', '/assets/products/chairs/chair_video_09.mp4', 1),
('prod_chair_13', 'Rose-Filigree Hexagonal Center Table & Armchair Set', 'Statement hexagonal cocktail table with deep relief metallic silver-leaf rose carvings paired with two matching pierced-back luxury armchairs.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_13.jpeg', '/assets/products/chairs/chair_video_10.mp4', 1),
('prod_chair_14', 'Silver-Leaf Two-Tier Carved Gueridon & Sofa Corner', 'Circular bevelled-mirror two-tier carved accent table engineered to anchor dove-grey and burgundy silk-bow formal reception seating.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_14.jpeg', NULL, 1),
('prod_chair_15', 'Sculpted Rose-Relief Wingback Armchairs (Pair)', 'Pair of curved-wing salon bergères featuring metallic champagne-silver rose filigree exterior panels, corded piping, and tasseled velvet cushions.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_15.jpeg', '/assets/products/chairs/chair_video_11.mp4', 1),
('prod_chair_16', 'Dove-Grey & Burgundy Tassel 4-Seater Filigree Sofa', 'Sweeping curved-back platinum-leaf 4-seater sofa accented with burgundy silk bow cushions, gold passementerie fringe, and rose-carved cabriole legs.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_16.jpeg', NULL, 1),
('prod_chair_17', 'Bosphorus Taupe Damask & Champagne Gilt Salon Suite', 'Opulent Turkish palace suite combining oval medallion damask armchairs, curved tufted 4-seater sofa, love seat, and veined marble oval cocktail table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_17.jpeg', '/assets/products/chairs/chair_video_12.mp4', 1),
('prod_chair_18', 'Medallion-Back Taupe Damask Armchairs & Marble Table', 'Pair of open-arm oval medallion lounge chairs upholstered in silver-taupe jacquard silk damask alongside a carved cabriole marble center table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_18.jpeg', NULL, 1),
('prod_chair_19', 'Cradled Scroll-Arm Champagne Gilt Lounge Throne', 'Deep-seated barrel lounge throne crafted with sweeping rope-carved champagne-gold arms, heavy chenille seat cushion, and fringed lumbar pillow.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_19.jpeg', '/assets/products/chairs/chair_video_13.mp4', 1),
('prod_chair_20', 'Sultana Blush Velvet & 24K Gold-Leaf 7-Seater Suite', 'Regal bridal and VIP reception suite upholstered in rose-blush and pearl velvet over ornate 24K gold-leaf carved beechwood with twin marble nesting tables.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_20.jpeg', '/assets/products/chairs/chair_video_14.mp4', 1),
('prod_chair_21', 'Imperial Taupe & Burnished Gold Bow-Cushion Majlis Suite', 'Grand presidential salon suite pairing twin curved 24K gold-leaf sofas, damask-backed accent armchairs with sculpted bow cushions, and round marble center table.', 'HC-FURN', 'cat_furniture', '/assets/products/chairs/chair_21.jpeg', NULL, 1);

-- -------------------------------------------------------------------------------------
-- D. WHOLE-HOUSE MODULAR JOINERY & KITCHENS (3 Products)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_wardrobe_eucalyptus', 'Italian Fluted Smoked Eucalyptus Wardrobe', 'Bespoke floor-to-ceiling modular walk-in wardrobe system with smoked eucalyptus veneers, dark bronze structural stiles, concealed 3000K LED channels, and velvet jewelry drawers.', 'WH-WARD', 'cat_kitchen', '/assets/products/interior_1.jpeg', NULL, 1),
('prod_wardrobe_walnut', 'Minimalist American Walnut Wardrobe System', 'Floor-to-ceiling modular wardrobe featuring solid American walnut edge banding, soft-close Blum hardware, integrated pant racks, and biometric hidden jewelry safe.', 'WH-WARD', 'cat_kitchen', '/assets/products/interior_1.jpeg', NULL, 1),
('prod_kitchen_island', 'Monolithic Quartz Waterfall Kitchen Island', 'Minimalist kitchen island featuring book-matched quartz waterfall slabs, push-to-open fluted dark timber cabinetry, and integrated concealed induction prep zone.', 'WH-KTCH', 'cat_kitchen', '/assets/products/interior_5.jpeg', NULL, 1);

-- -------------------------------------------------------------------------------------
-- E. MARBLE & NATURAL STONE SLABS (4 Products — Including Scaled Carrara ₦110,000)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_marble_floor', 'Carrara Marble Flooring Slabs', 'Premium grade polished Italian Carrara white marble flooring tiles (600mm x 600mm x 20mm), batch-matched for seamless residential and commercial halls.', 'FS-MARB', 'cat_flooring', '/assets/products/interior_3.jpeg', NULL, 1),
('prod_marble_calacatta', 'Bookmatched Italian Calacatta Oro Slabs', 'Authentic Italian Calacatta Oro marble slabs quarried in Carrara, Italy. Mirror-matched continuous vein panels with a 95-gloss diamond polish for dramatic feature walls.', 'FS-MARB', 'cat_flooring', '/assets/products/interior_3.jpeg', NULL, 1),
('prod_marble_nero', 'Nero Marquina Velvet Black Marble Slabs', 'Deep obsidian black marble with stark white crystalline calcite veining. Dense micro-crystal structure with oleophobic stain pre-seal for VIP bathrooms and lobbies.', 'FS-MARB', 'cat_flooring', '/assets/products/interior_3.jpeg', NULL, 1),
('prod_marble_verde', 'Verde Alpi Emerald Luxury Marble Slabs', 'Deep alpine forest emerald marble with golden and white brecciated veining, finished with diamond liquid mirror polish for luxury powder rooms and executive suites.', 'FS-MARB', 'cat_flooring', '/assets/products/interior_3.jpeg', NULL, 1);

-- -------------------------------------------------------------------------------------
-- F. SANITARY WARE & BATHS (3 Products)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_bath_monolith', 'Monolithic Freestanding Solid Stone Bathtub', 'Solid composite mineral stone bathtub carved into an ergonomic organic oval, providing 2x thermal heat retention, velvet tactile matte finish, and integrated pop-up drain.', 'SW-BTHT', 'cat_sanitary', '/assets/products/interior_2.jpeg', NULL, 1),
('prod_basin_fluted', 'Freestanding Fluted Pedestal Basalt Basin', 'Carved monolithic basalt pedestal washbasin with vertical exterior flute grooves, honed anti-splash basin bowl, and floor-mounted waste connection.', 'SW-BASN', 'cat_sanitary', '/assets/products/interior_2.jpeg', NULL, 1),
('prod_shower_brass', 'Concealed Champagne Brass Rain Shower System', 'Ceiling-recessed 400mm thermostatic rainfall shower system forged from solid brass with PVD champagne gold coating and anti-scald digital pressure balance valve.', 'SW-SHWR', 'cat_sanitary', '/assets/products/interior_2.jpeg', NULL, 1);

-- -------------------------------------------------------------------------------------
-- G. WHOLE-HOUSE CUSTOMIZATION & ACOUSTIC PANELS (2 Products — Including Scaled ₦65,000 Single Panel)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) VALUES
('prod_lounge_panel', 'Acoustic Wood Wall Panels', 'Seamless natural American walnut slatted wood cladding panel with high-density acoustic felt backing for luxury living room and cinema customization.', 'WH-WOOD', 'cat_whole_house', '/assets/products/interior_4.jpeg', NULL, 1),
('prod_panel_acoustic', 'Acoustic Smoked Walnut Wall Slats (Pack of 4)', 'Contractor 4-panel bundle of seamless sound-dampening architectural wall slats featuring natural smoked walnut veneers over recycled acoustic PET felt backing.', 'WH-WOOD', 'cat_whole_house', '/assets/products/interior_4.jpeg', NULL, 1);

-- Ensure zero silk/wool carpets remain mistagged under cat_doors on any existing DB
UPDATE products SET category_id = 'cat_carpets' WHERE LOWER(name) LIKE '%carpet%' OR LOWER(name) LIKE '%rug%' OR LOWER(name) LIKE '%silk masterpiece%' OR sku_prefix LIKE 'HC-CRPT%';

-- -------------------------------------------------------------------------------------
-- 4. PRODUCT VARIANTS (Realistic Nigerian Luxury Sourcing Prices in ₦)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO product_variants (id, product_id, sku, price_markup, stock_quantity, weight_kg, volume_m3) VALUES
-- Doors (10)
('var_door_pivot_std', 'prod_door_pivot', 'DR-PVT-COPPER-28', 3850000.00, 10, 210.0, 1.8),
('var_door_french_std', 'prod_door_french', 'DR-FRN-STEEL-26', 2650000.00, 12, 140.0, 1.1),
('var_door_sliding_std', 'prod_door_sliding', 'DR-SLD-THERM-24', 2200000.00, 14, 115.0, 0.9),
('var_door_classic_std', 'prod_door_classic', 'DR-OAK-IMPERIAL-24', 3400000.00, 8, 150.0, 1.2),
('var_door_flush_std', 'prod_door_flush', 'DR-FLS-INVIS-24', 1250000.00, 30, 48.0, 0.35),
('var_door_glass_std', 'prod_door_glass', 'DR-GLS-REED-22', 1450000.00, 18, 65.0, 0.45),
('var_door_bronze_std', 'prod_door_bronze', 'DR-BRZ-ARMOR-30', 4500000.00, 6, 260.0, 2.1),
('var_door_armored_std', 'prod_door_armored', 'DR-SEC-VAULT-28', 5200000.00, 5, 320.0, 2.4),
('var_door_walnut_pivot_std', 'prod_door_walnut_pivot', 'DR-WAL-SLAT-28', 3600000.00, 9, 190.0, 1.6),
('var_door_teak_std', 'prod_door_teak', 'DR-LOU-TEAK-24', 3100000.00, 7, 160.0, 1.3),

-- Carpets (13 variants across 10 products)
('var_carpet_isfahan_3x2', 'prod_carpet_isfahan', 'HC-CRPT-ISF-3020', 1850000.00, 15, 22.0, 0.18),
('var_carpet_isfahan_4x3', 'prod_carpet_isfahan', 'HC-CRPT-ISF-4030', 3400000.00, 8, 44.0, 0.35),
('var_carpet_kashan_3x2', 'prod_carpet_kashan', 'HC-CRPT-KSH-3020', 1450000.00, 20, 25.0, 0.20),
('var_carpet_kashan_4x3', 'prod_carpet_kashan', 'HC-CRPT-KSH-4030', 2650000.00, 10, 48.0, 0.38),
('var_carpet_tabriz_3x2', 'prod_carpet_tabriz', 'HC-CRPT-TAB-3222', 2200000.00, 12, 20.0, 0.16),
('var_carpet_abstract_3x2', 'prod_carpet_abstract', 'HC-CRPT-ABS-3020', 980000.00, 25, 18.0, 0.15),
('var_carpet_abstract_4x3', 'prod_carpet_abstract', 'HC-CRPT-ABS-4030', 1850000.00, 14, 35.0, 0.30),
('var_carpet_heriz_4x3', 'prod_carpet_heriz', 'HC-CRPT-HRZ-4030', 2650000.00, 9, 52.0, 0.42),
('var_carpet_oushak_3x2', 'prod_carpet_oushak', 'HC-CRPT-OSH-3024', 1250000.00, 18, 26.0, 0.22),
('var_carpet_qom_2x15', 'prod_carpet_qom', 'HC-CRPT-QOM-2516', 3850000.00, 6, 14.0, 0.12),
('var_carpet_nain_3x2', 'prod_carpet_nain', 'HC-CRPT-NAI-3020', 2100000.00, 11, 21.0, 0.17),
('var_carpet_runner_6x1', 'prod_carpet_runner', 'HC-CRPT-RUN-6010', 1750000.00, 8, 28.0, 0.24),
('var_carpet_sapphire_35x25', 'prod_carpet_sapphire', 'HC-CRPT-SAP-3525', 2900000.00, 7, 36.0, 0.31),

-- Luxury Seating & Bespoke Furniture (21)
('var_chair_01_pair', 'prod_chair_01', 'HC-FURN-CEL-01', 2850000.00, 6, 95.0, 1.8),
('var_chair_02_single', 'prod_chair_02', 'HC-FURN-CEL-02', 1550000.00, 10, 48.0, 0.95),
('var_chair_03_sofa', 'prod_chair_03', 'HC-FURN-CEL-03', 4600000.00, 4, 145.0, 3.2),
('var_chair_04_set', 'prod_chair_04', 'HC-FURN-CEL-04', 3350000.00, 5, 118.0, 2.3),
('var_chair_05_suite', 'prod_chair_05', 'HC-FURN-MNK-05', 8900000.00, 3, 340.0, 7.5),
('var_chair_06_set', 'prod_chair_06', 'HC-FURN-MNK-06', 3150000.00, 6, 125.0, 2.4),
('var_chair_07_sofa', 'prod_chair_07', 'HC-FURN-MNK-07', 3950000.00, 5, 130.0, 2.8),
('var_chair_08_sofa', 'prod_chair_08', 'HC-FURN-VRS-08', 4250000.00, 5, 138.0, 3.0),
('var_chair_09_suite', 'prod_chair_09', 'HC-FURN-VRS-09', 10800000.00, 2, 460.0, 9.2),
('var_chair_10_settee', 'prod_chair_10', 'HC-FURN-VRS-10', 3750000.00, 6, 115.0, 2.5),
('var_chair_11_suite', 'prod_chair_11', 'HC-FURN-VRS-11', 9400000.00, 3, 410.0, 8.4),
('var_chair_12_suite', 'prod_chair_12', 'HC-FURN-PLT-12', 11200000.00, 2, 430.0, 8.8),
('var_chair_13_set', 'prod_chair_13', 'HC-FURN-PLT-13', 4100000.00, 4, 140.0, 2.6),
('var_chair_14_set', 'prod_chair_14', 'HC-FURN-PLT-14', 3450000.00, 5, 110.0, 2.1),
('var_chair_15_pair', 'prod_chair_15', 'HC-FURN-PLT-15', 2750000.00, 7, 92.0, 1.75),
('var_chair_16_sofa', 'prod_chair_16', 'HC-FURN-PLT-16', 4400000.00, 4, 142.0, 3.1),
('var_chair_17_suite', 'prod_chair_17', 'HC-FURN-BSP-17', 9850000.00, 3, 395.0, 8.2),
('var_chair_18_set', 'prod_chair_18', 'HC-FURN-BSP-18', 3600000.00, 5, 135.0, 2.5),
('var_chair_19_single', 'prod_chair_19', 'HC-FURN-BSP-19', 1680000.00, 8, 54.0, 1.05),
('var_chair_20_suite', 'prod_chair_20', 'HC-FURN-SLT-20', 9600000.00, 3, 380.0, 7.9),
('var_chair_21_suite', 'prod_chair_21', 'HC-FURN-IMP-21', 10500000.00, 2, 420.0, 8.6),

-- Joinery & Kitchen (3)
('var_wardrobe_eucalyptus_std', 'prod_wardrobe_eucalyptus', 'WH-WARD-ITA-36', 5200000.00, 12, 320.0, 5.8),
('var_wardrobe_walnut_std', 'prod_wardrobe_walnut', 'WH-WARD-WAL-32', 4200000.00, 16, 260.0, 4.8),
('var_kitchen_island_std', 'prod_kitchen_island', 'WH-KTCH-ISL-34', 6800000.00, 6, 450.0, 6.2),

-- Marble & Stone (4 — Carrara Scaled Properly to ₦110,000.00)
('var_marble_slab_60', 'prod_marble_floor', 'FS-MARB-SLB60', 110000.00, 800, 30.0, 0.08),
('var_marble_calacatta_m2', 'prod_marble_calacatta', 'FS-MARB-CAL-M2', 145000.00, 1200, 32.0, 0.08),
('var_marble_nero_m2', 'prod_marble_nero', 'FS-MARB-NERO-M2', 125000.00, 950, 32.0, 0.08),
('var_marble_verde_m2', 'prod_marble_verde', 'FS-MARB-VERDE-M2', 165000.00, 750, 34.0, 0.09),

-- Sanitary (3)
('var_bath_monolith_std', 'prod_bath_monolith', 'SW-BTHT-RES-18', 1850000.00, 10, 160.0, 1.4),
('var_basin_fluted_std', 'prod_basin_fluted', 'SW-BASN-PED-85', 680000.00, 14, 55.0, 0.4),
('var_shower_brass_std', 'prod_shower_brass', 'SW-SHWR-BRS-40', 850000.00, 20, 12.0, 0.15),

-- Acoustic Panels (2 — Single Panel Scaled Properly to ₦65,000.00)
('var_panel_walnut', 'prod_lounge_panel', 'WH-WOOD-WAL', 65000.00, 1200, 12.0, 0.04),
('var_panel_acoustic_pack4', 'prod_panel_acoustic', 'WH-WOOD-WAL-PK4', 260000.00, 800, 38.0, 0.18);

-- Guarantee any legacy unscaled variants in persistent volumes are properly scaled
UPDATE product_variants SET price_markup = 110000.00 WHERE id = 'var_marble_slab_60' OR sku = 'FS-MARB-SLB60';
UPDATE product_variants SET price_markup = 65000.00 WHERE id = 'var_panel_walnut' OR sku = 'WH-WOOD-WAL';
UPDATE product_variants SET price_markup = price_markup * 1000 WHERE price_markup > 0 AND price_markup < 10000;

-- -------------------------------------------------------------------------------------
-- 5. TECHNICAL EAV SPECIFICATIONS
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO product_attributes (variant_id, attribute_id, value) VALUES
-- Doors
('var_door_pivot_std', 'attr_material', 'Solid American Walnut Core & Hand-Hammered Textured Copper'),
('var_door_pivot_std', 'attr_dimensions', '2800mm (H) x 1500mm (W) x 100mm (D)'),
('var_door_pivot_std', 'attr_load', 'Max Pivot Weight Capacity: 350kg (Heavy-Duty German Floor Closer)'),
('var_door_pivot_std', 'attr_finish', 'Patinated Matte Copper & Natural Oil Rubbed Walnut'),
('var_door_pivot_std', 'attr_flammability', 'Class B1 (S1-d0)'),

('var_door_french_std', 'attr_material', 'Precision Carbon Steel & Double Tempered Low-E Glass'),
('var_door_french_std', 'attr_dimensions', '2600mm (H) x 1800mm (W) x 50mm (D)'),
('var_door_french_std', 'attr_load', 'Wind Load Resistance: Class 4 (EN 12210)'),
('var_door_french_std', 'attr_finish', 'Architectural Matte Black Powder Coat'),
('var_door_french_std', 'attr_flammability', 'Class A1 Non-Combustible'),

('var_door_sliding_std', 'attr_material', 'Thermally Broken Architectural Aluminum & Triple Glazed Glass'),
('var_door_sliding_std', 'attr_dimensions', '2400mm (H) x 2400mm (W) x 65mm (D)'),
('var_door_sliding_std', 'attr_load', 'Acoustic Damping: 42 dB Noise Attenuation'),
('var_door_sliding_std', 'attr_finish', 'Anodized Charcoal Gray'),
('var_door_sliding_std', 'attr_flammability', 'Class B1 Fire Safe'),

('var_door_classic_std', 'attr_material', 'Solid Slavonian White Oak & Solid Cast Brass Hardware'),
('var_door_classic_std', 'attr_dimensions', '2400mm (H) x 1200mm (W) x 80mm (D)'),
('var_door_classic_std', 'attr_load', '150kg Leaf Weight with Heavy Quad-Ball Bearing Hinges'),
('var_door_classic_std', 'attr_finish', 'Hand-Rubbed Antique Walnut Stain & 24K Gold Leaf Accents'),
('var_door_classic_std', 'attr_flammability', 'Class B2'),

('var_door_flush_std', 'attr_material', 'Honeycomb Wood Core & Concealed Extruded Aluminum Jamb'),
('var_door_flush_std', 'attr_dimensions', '2400mm (H) x 900mm (W) x 45mm (D)'),
('var_door_flush_std', 'attr_load', 'Tested to 200,000 Continuous Operating Cycles'),
('var_door_flush_std', 'attr_finish', 'Pre-Primed for Direct Wall Plaster or Paint Matching'),
('var_door_flush_std', 'attr_flammability', 'Class B1'),

('var_door_glass_std', 'attr_material', '12mm Acid-Etched Reeded Tempered Safety Glass & Brass Stiles'),
('var_door_glass_std', 'attr_dimensions', '2200mm (H) x 900mm (W) x 42mm (D)'),
('var_door_glass_std', 'attr_load', 'Heavy-Duty Hydraulic Patch Fittings (120kg Rated)'),
('var_door_glass_std', 'attr_finish', 'Translucent Reeded Satin & Brushed Champagne Gold'),
('var_door_glass_std', 'attr_flammability', 'Class A1 Non-Combustible Glass'),

('var_door_bronze_std', 'attr_material', 'Aircraft-Grade Steel Security Core & Patinated Bronze Cladding'),
('var_door_bronze_std', 'attr_dimensions', '3000mm (H) x 1600mm (W) x 110mm (D)'),
('var_door_bronze_std', 'attr_load', 'EN 1627 RC4 Burglar-Resistant Structural Rating'),
('var_door_bronze_std', 'attr_finish', 'Hand-Burnished Smoked Architectural Bronze'),
('var_door_bronze_std', 'attr_flammability', '60-Minute Fire Integrity Rated'),

('var_door_armored_std', 'attr_material', 'Ballistic Steel Internal Lattice & Acoustic Timber Exterior'),
('var_door_armored_std', 'attr_dimensions', '2800mm (H) x 1400mm (W) x 120mm (D)'),
('var_door_armored_std', 'attr_load', '14-Point Motorized Deadbolt Vault Locking'),
('var_door_armored_std', 'attr_finish', 'Matte Obsidian Steel & Dark Walnut Veneer'),
('var_door_armored_std', 'attr_flammability', '90-Minute Fire Rated (EI90)'),

('var_door_walnut_pivot_std', 'attr_material', 'Kiln-Dried Solid American Walnut Ribs & Steel Subframe'),
('var_door_walnut_pivot_std', 'attr_dimensions', '2800mm (H) x 1350mm (W) x 90mm (D)'),
('var_door_walnut_pivot_std', 'attr_load', 'Concealed 360° Hydraulic Pivot (300kg Capacity)'),
('var_door_walnut_pivot_std', 'attr_finish', 'UV-Stabilized Natural Satin Walnut Oil'),
('var_door_walnut_pivot_std', 'attr_flammability', 'Class B1'),

('var_door_teak_std', 'attr_material', 'Aged Burmese Plantation Teak & Marine Bronze Mesh'),
('var_door_teak_std', 'attr_dimensions', '2400mm (H) x 1100mm (W) x 70mm (D)'),
('var_door_teak_std', 'attr_load', 'Tropical Monsoon & Harmattan Weather-Sealed'),
('var_door_teak_std', 'attr_finish', 'Hand-Rubbed Marine Teak Oil'),
('var_door_teak_std', 'attr_flammability', 'Class B2'),

-- Carpets
('var_carpet_isfahan_3x2', 'attr_material', '80% New Zealand Highland Wool & 20% Pure Mulberry Silk'),
('var_carpet_isfahan_3x2', 'attr_dimensions', '3000mm (L) x 2000mm (W) x 12mm (Pile Depth)'),
('var_carpet_isfahan_3x2', 'attr_load', 'Ultra-High Traffic (1,200,000 Knots/m²)'),
('var_carpet_isfahan_3x2', 'attr_finish', 'Lustrous Silk Sheen with Hand-Bound Edge Fringe'),
('var_carpet_isfahan_3x2', 'attr_flammability', 'Class 1 (Naturally Flame Retardant Wool Core)'),

('var_carpet_isfahan_4x3', 'attr_material', '80% New Zealand Highland Wool & 20% Pure Mulberry Silk'),
('var_carpet_isfahan_4x3', 'attr_dimensions', '4000mm (L) x 3000mm (W) x 12mm (Pile Depth)'),
('var_carpet_isfahan_4x3', 'attr_load', 'Ultra-High Traffic (1,200,000 Knots/m²)'),
('var_carpet_isfahan_4x3', 'attr_finish', 'Lustrous Silk Sheen with Hand-Bound Edge Fringe'),
('var_carpet_isfahan_4x3', 'attr_flammability', 'Class 1 (Naturally Flame Retardant Wool Core)'),

('var_carpet_kashan_3x2', 'attr_material', '100% Hand-Spun Ghazni Wool with Cotton Warp'),
('var_carpet_kashan_3x2', 'attr_dimensions', '3000mm (L) x 2000mm (W) x 14mm (Pile Depth)'),
('var_carpet_kashan_3x2', 'attr_load', 'Heavy Contract Traffic (950,000 Knots/m²)'),
('var_carpet_kashan_3x2', 'attr_finish', 'Antique Patina Herbal Wash'),
('var_carpet_kashan_3x2', 'attr_flammability', 'Class B1 Fire Safe'),

('var_carpet_tabriz_3x2', 'attr_material', 'Hand-Knotted Pure Silk on Fine Cotton Foundation'),
('var_carpet_tabriz_3x2', 'attr_dimensions', '3200mm (L) x 2200mm (W) x 10mm (Pile Depth)'),
('var_carpet_tabriz_3x2', 'attr_load', '1,400,000 Knots/m² Master Knotter Quality'),
('var_carpet_tabriz_3x2', 'attr_finish', 'Reflective Silk Glaze & Gold-Lurex Selvedge'),
('var_carpet_tabriz_3x2', 'attr_flammability', 'Class 1 Non-Flammable'),

('var_carpet_abstract_3x2', 'attr_material', '70% Botanical Bamboo Silk, 30% Matte Highland Wool'),
('var_carpet_abstract_3x2', 'attr_dimensions', '3000mm (L) x 2000mm (W) x 11mm (Variable Relief)'),
('var_carpet_abstract_3x2', 'attr_load', 'Medium-High Residential & Executive Lounge Traffic'),
('var_carpet_abstract_3x2', 'attr_finish', 'Hand-Carved Multi-Level High-Low Pile'),
('var_carpet_abstract_3x2', 'attr_flammability', 'Class B1 Commercial Fire Grade'),

('var_carpet_heriz_4x3', 'attr_material', 'High-Lanolin Mountain Wool on Heavy Cotton Warp'),
('var_carpet_heriz_4x3', 'attr_dimensions', '4000mm (L) x 3000mm (W) x 15mm (Pile Depth)'),
('var_carpet_heriz_4x3', 'attr_load', 'Extreme Palace Salon & Banquet Footfall'),
('var_carpet_heriz_4x3', 'attr_finish', 'Sun-Aged Natural Mineral Dye Luster'),
('var_carpet_heriz_4x3', 'attr_flammability', 'Class 1 Natural Self-Extinguishing'),

('var_carpet_oushak_3x2', 'attr_material', 'Carded Anatolian Wool with Hand-Spun Luster'),
('var_carpet_oushak_3x2', 'attr_dimensions', '3000mm (L) x 2400mm (W) x 16mm (Plush Velvet Pile)'),
('var_carpet_oushak_3x2', 'attr_load', 'Master Bedroom & Private Lounge Luxury Grade'),
('var_carpet_oushak_3x2', 'attr_finish', 'Stonewashed Matte Velvet Finish'),
('var_carpet_oushak_3x2', 'attr_flammability', 'Class B1'),

('var_carpet_qom_2x15', 'attr_material', '100% Pure Mulberry Silk (Warp, Weft & Pile)'),
('var_carpet_qom_2x15', 'attr_dimensions', '2500mm (L) x 1600mm (W) x 7mm (Ultra-Dense Fine Pile)'),
('var_carpet_qom_2x15', 'attr_load', '1,600,000 Knots/m² Ultra-Fine Master Weave'),
('var_carpet_qom_2x15', 'attr_finish', 'Dual-Direction Chromatic Silk Reflection'),
('var_carpet_qom_2x15', 'attr_flammability', 'Class A Fire Retardant'),

('var_carpet_nain_3x2', 'attr_material', 'Fine Kork Wool & Mulberry Silk Blossom Outlining'),
('var_carpet_nain_3x2', 'attr_dimensions', '3000mm (L) x 2000mm (W) x 10mm (Pile Depth)'),
('var_carpet_nain_3x2', 'attr_load', '1,100,000 Knots/m² (6-La Habibian Precision)'),
('var_carpet_nain_3x2', 'attr_finish', 'Embossed Silk Relief with Ivory Fringe'),
('var_carpet_nain_3x2', 'attr_flammability', 'Class 1 Natural Wool Rating'),

('var_carpet_runner_6x1', 'attr_material', '85% Worsted Highland Wool & 15% Mulberry Silk'),
('var_carpet_runner_6x1', 'attr_dimensions', '6000mm (L) x 1000mm (W) x 12mm (Pile Depth)'),
('var_carpet_runner_6x1', 'attr_load', 'Heavy Corridor & Grand Staircase Traffic'),
('var_carpet_runner_6x1', 'attr_finish', 'Reinforced Non-Curl Gallery Border'),
('var_carpet_runner_6x1', 'attr_flammability', 'Class B1 Commercial Grade'),

('var_carpet_sapphire_35x25', 'attr_material', 'Pure Mulberry Silk & Combed Merino Wool'),
('var_carpet_sapphire_35x25', 'attr_dimensions', '3500mm (L) x 2500mm (W) x 11mm (Pile Depth)'),
('var_carpet_sapphire_35x25', 'attr_load', '1,300,000 Knots/m² VIP Salon Grade'),
('var_carpet_sapphire_35x25', 'attr_finish', 'Hand-Carved Sapphire & Raised Gold Silk Relief'),
('var_carpet_sapphire_35x25', 'attr_flammability', 'Class 1 Fire Safe'),

-- Luxury Seating & Bespoke Furniture (21)
('var_chair_01_pair', 'attr_material', 'Kiln-Dried Carved Beechwood, Celadon Velvet & Silver Brocade'),
('var_chair_01_pair', 'attr_dimensions', '960mm (W) x 920mm (D) x 1280mm (H) per Throne (Pair)'),
('var_chair_01_pair', 'attr_load', '220kg Static Load per Armchair (38 DNS High-Resilience Foam)'),
('var_chair_01_pair', 'attr_finish', 'Hand-Applied 24K Mirror Gold Leaf'),
('var_chair_01_pair', 'attr_flammability', 'BS 5852 Crib 5 Flame-Retardant Upholstery'),

('var_chair_02_single', 'attr_material', 'Hand-Carved Solid European Beechwood & Silk-Velvet'),
('var_chair_02_single', 'attr_dimensions', '960mm (W) x 920mm (D) x 1280mm (H)'),
('var_chair_02_single', 'attr_load', '220kg Static Load (Webbed Coil Spring Deck)'),
('var_chair_02_single', 'attr_finish', '24K Gold Leaf & Celadon Piping'),
('var_chair_02_single', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_03_sofa', 'attr_material', 'Solid Carved Beechwood, Jacquard Silk Damask & Plush Velvet'),
('var_chair_03_sofa', 'attr_dimensions', '2650mm (L) x 1020mm (D) x 1340mm (H)'),
('var_chair_03_sofa', 'attr_load', '650kg 4-Seater Structural Hardwood Frame'),
('var_chair_03_sofa', 'attr_finish', '24K Gold-Leaf Rococo Medallion Crest'),
('var_chair_03_sofa', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_04_set', 'attr_material', 'Carved Beechwood Frames, Celadon Velvet & Marble Inlay Table'),
('var_chair_04_set', 'attr_dimensions', '2x Thrones (960x920x1280mm) + Side Table (600x720mm)'),
('var_chair_04_set', 'attr_load', 'Commercial VIP Reception Grade'),
('var_chair_04_set', 'attr_finish', '24K Gold Leaf & Polished Cream Marble'),
('var_chair_04_set', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_05_suite', 'attr_material', 'Solid Beechwood, Deep-Tufted Mink Velvet & Smoked Tempered Glass'),
('var_chair_05_suite', 'attr_dimensions', '2x 3-Seater Sofas (2400mm) + 3x Wing Chairs + Center Table'),
('var_chair_05_suite', 'attr_load', 'Full 7-Seater Presidential Salon Rating'),
('var_chair_05_suite', 'attr_finish', 'Hand-Rubbed Antique Pewter-Bronze Patina'),
('var_chair_05_suite', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_06_set', 'attr_material', 'Carved Beechwood, Mink Velvet & 12mm Smoked Obsidian Glass'),
('var_chair_06_set', 'attr_dimensions', '2x Chairs (880x860x1180mm) + Cocktail Table (1250x750x500mm)'),
('var_chair_06_set', 'attr_load', '200kg per Chair • Tempered Safety Tabletop'),
('var_chair_06_set', 'attr_finish', 'Antique Bronze Metallic Leaf'),
('var_chair_06_set', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_07_sofa', 'attr_material', 'Pierced Lattice Beechwood, Mink Velvet & Floral Silk Jacquard'),
('var_chair_07_sofa', 'attr_dimensions', '2450mm (L) x 980mm (D) x 1190mm (H)'),
('var_chair_07_sofa', 'attr_load', '550kg Reinforced Mortise-and-Tenon Frame'),
('var_chair_07_sofa', 'attr_finish', 'Burnished Antique Bronze & Passementerie Cord'),
('var_chair_07_sofa', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_08_sofa', 'attr_material', 'Kiln-Dried Beechwood, Pearl-Ivory Velvet & Champagne Brocade'),
('var_chair_08_sofa', 'attr_dimensions', '2550mm (L) x 960mm (D) x 1160mm (H)'),
('var_chair_08_sofa', 'attr_load', '600kg 4-Seater Salon Capacity'),
('var_chair_08_sofa', 'attr_finish', 'Satin Champagne Gold Fluted Frame'),
('var_chair_08_sofa', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_09_suite', 'attr_material', 'Carved Beechwood, Ivory Velvet & Natural Brown Emperador Marble'),
('var_chair_09_suite', 'attr_dimensions', '2x 4-Seaters (2550mm) + 4x Armchairs + 3x Marble Tables'),
('var_chair_09_suite', 'attr_load', '12-Person Grand Majlis Seating Capacity'),
('var_chair_09_suite', 'attr_finish', 'Satin Champagne Gold & Mirror-Polished Marble'),
('var_chair_09_suite', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_10_settee', 'attr_material', 'Fluted Beechwood, Pleated Ivory Velvet & Silk Damask Deck'),
('var_chair_10_settee', 'attr_dimensions', '2200mm (L) x 940mm (D) x 1140mm (H)'),
('var_chair_10_settee', 'attr_load', '480kg 3-Seater Load Rating'),
('var_chair_10_settee', 'attr_finish', 'Brushed Champagne Gold Lacquer'),
('var_chair_10_settee', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_11_suite', 'attr_material', 'Solid Beechwood, Tufted Ivory Velvet & Emperador Marble Slabs'),
('var_chair_11_suite', 'attr_dimensions', '2x Sofas (2500mm) + 2x Wing Chairs + Center & Side Marble Tables'),
('var_chair_11_suite', 'attr_load', 'Heavy Residential & Diplomatic Villa Grade'),
('var_chair_11_suite', 'attr_finish', 'Champagne Gold & Bevelled Natural Marble'),
('var_chair_11_suite', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_12_suite', 'attr_material', 'Pierced Rose-Carved Beechwood, Dove-Grey Velvet & Bevelled Glass'),
('var_chair_12_suite', 'attr_dimensions', '2x 3-Seater Sofas (2480mm) + 4x Filigree Armchairs + Hex Table'),
('var_chair_12_suite', 'attr_load', '10-Seater Flagship Reception Suite'),
('var_chair_12_suite', 'attr_finish', 'Metallic Platinum Champagne-Silver Leaf'),
('var_chair_12_suite', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_13_set', 'attr_material', 'Open-Lattice Rose-Relief Hardwood, Velvet & Tempered Glass'),
('var_chair_13_set', 'attr_dimensions', 'Hexagonal Table (1100x1100x520mm) + 2x Armchairs (860x880x1120mm)'),
('var_chair_13_set', 'attr_load', 'Artisanal Hand-Pierced Structural Relief'),
('var_chair_13_set', 'attr_finish', 'Antiqued Platinum Silver Leaf'),
('var_chair_13_set', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_14_set', 'attr_material', 'Carved Beechwood, Mirrored Glass Shelf & Dove-Grey Velvet'),
('var_chair_14_set', 'attr_dimensions', 'Gueridon (680mm Dia x 740mm H) + Lounge Pairing'),
('var_chair_14_set', 'attr_load', 'Commercial Boutique & Salon Grade'),
('var_chair_14_set', 'attr_finish', 'Champagne Silver Patina'),
('var_chair_14_set', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_15_pair', 'attr_material', 'Curved-Wing Beechwood, Rose Filigree Panels & Plush Velvet'),
('var_chair_15_pair', 'attr_dimensions', '870mm (W) x 890mm (D) x 1150mm (H) per Chair (Pair)'),
('var_chair_15_pair', 'attr_load', '210kg Static Load per Wingback Chair'),
('var_chair_15_pair', 'attr_finish', 'Metallic Silver-Champagne & Braided Cord Trim'),
('var_chair_15_pair', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_16_sofa', 'attr_material', 'Curved Beechwood, Dove-Grey Velvet & Burgundy Silk Cushions'),
('var_chair_16_sofa', 'attr_dimensions', '2520mm (L) x 980mm (D) x 1160mm (H)'),
('var_chair_16_sofa', 'attr_load', '580kg 4-Seater Load Capacity'),
('var_chair_16_sofa', 'attr_finish', 'Platinum Silver Leaf & Gold Bullion Tassels'),
('var_chair_16_sofa', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_17_suite', 'attr_material', 'Carved Beechwood, Taupe Silk Damask, Chenille & Veined Marble'),
('var_chair_17_suite', 'attr_dimensions', '4-Seater (2550mm) + Loveseat (1850mm) + 2x Armchairs + Oval Table'),
('var_chair_17_suite', 'attr_load', '9-Seater Complete Turkish Palace Suite'),
('var_chair_17_suite', 'attr_finish', 'Antique Champagne Gold Leaf & Polished Marble'),
('var_chair_17_suite', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_18_set', 'attr_material', 'Medallion Beechwood Frames, Jacquard Damask & Oval Marble Top'),
('var_chair_18_set', 'attr_dimensions', '2x Chairs (850x840x1160mm) + Oval Table (1300x800x500mm)'),
('var_chair_18_set', 'attr_load', '200kg per Chair • Natural Stone Top'),
('var_chair_18_set', 'attr_finish', 'Champagne Gilt & Silver-Taupe Damask'),
('var_chair_18_set', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_19_single', 'attr_material', 'Scroll-Carved Beechwood, Heavy Chenille & Jacquard Back'),
('var_chair_19_single', 'attr_dimensions', '980mm (W) x 940mm (D) x 1180mm (H)'),
('var_chair_19_single', 'attr_load', '230kg Oversized Barrel Throne'),
('var_chair_19_single', 'attr_finish', 'Antique Champagne Gold & Bullion Fringe'),
('var_chair_19_single', 'attr_flammability', 'BS 5852 Fire Safe'),

('var_chair_20_suite', 'attr_material', '24K Gold-Leaf Carved Beechwood, Blush Velvet & Breccia Marble'),
('var_chair_20_suite', 'attr_dimensions', '3-Seater (2420mm) + Loveseat (1800mm) + 2x Chairs + Nesting Tables'),
('var_chair_20_suite', 'attr_load', '7-Seater VIP & Bridal Salon Suite'),
('var_chair_20_suite', 'attr_finish', '24K Gold Leaf & Rose-Blush Silk Velvet'),
('var_chair_20_suite', 'attr_flammability', 'BS 5852 Crib 5'),

('var_chair_21_suite', 'attr_material', 'Solid Beechwood, Taupe Velvet, Brocade Back & Marble Center Table'),
('var_chair_21_suite', 'attr_dimensions', '2x Sofas (2500mm) + 4x Armchairs + Round Marble Table (1150mm)'),
('var_chair_21_suite', 'attr_load', '10-Seater Presidential Majlis Rating'),
('var_chair_21_suite', 'attr_finish', 'Burnished 24K Gold Leaf'),
('var_chair_21_suite', 'attr_flammability', 'BS 5852 Crib 5'),

-- Joinery & Kitchen
('var_wardrobe_eucalyptus_std', 'attr_material', 'Smoked Eucalyptus Veneers, Dark Bronze Stiles & Tempered Glass'),
('var_wardrobe_eucalyptus_std', 'attr_dimensions', '3600mm (W) x 2800mm (H) x 650mm (D)'),
('var_wardrobe_eucalyptus_std', 'attr_load', '650kg Total Shelving and Drawer Load Capacity'),
('var_wardrobe_eucalyptus_std', 'attr_finish', 'Low-Sheen Natural Oil Polyurethane & Bronze Anodizing'),
('var_wardrobe_eucalyptus_std', 'attr_flammability', 'Class B1 (S1-d0)'),

('var_wardrobe_walnut_std', 'attr_material', 'Solid American Walnut Edge Banding & Moisture-Proof MDF Core'),
('var_wardrobe_walnut_std', 'attr_dimensions', '3200mm (W) x 2600mm (H) x 650mm (D)'),
('var_wardrobe_walnut_std', 'attr_load', '520kg Total Shelving Capacity (Blum Soft-Close)'),
('var_wardrobe_walnut_std', 'attr_finish', 'Matte Lacquered American Walnut Veneer'),
('var_wardrobe_walnut_std', 'attr_flammability', 'Class B1 (S1-d0)'),

('var_kitchen_island_std', 'attr_material', 'Engineered Calacatta Quartz Waterfall & Fluted Marine Ply Core'),
('var_kitchen_island_std', 'attr_dimensions', '3400mm (L) x 1100mm (W) x 900mm (H)'),
('var_kitchen_island_std', 'attr_load', 'Scratch, Stain & 280°C Heat Thermal Resistance'),
('var_kitchen_island_std', 'attr_finish', 'Honed Matte Quartz Surface & Smoked Oak Cabinets'),
('var_kitchen_island_std', 'attr_flammability', 'Class A1 Fireproof Quartz Countertop'),

-- Marble & Stone
('var_marble_slab_60', 'attr_material', '100% Authentic Italian Carrara White Marble'),
('var_marble_slab_60', 'attr_dimensions', '600mm x 600mm x 20mm Thickness (per m² batch)'),
('var_marble_slab_60', 'attr_load', 'Compressive Strength: 115 MPa'),
('var_marble_slab_60', 'attr_finish', 'Polished Mirror Gloss'),
('var_marble_slab_60', 'attr_flammability', 'Class A1 Non-Combustible Stone'),

('var_marble_calacatta_m2', 'attr_material', '100% Authentic Italian Calacatta Oro Natural Marble'),
('var_marble_calacatta_m2', 'attr_dimensions', '2800mm x 1800mm x 20mm Thickness (Slab Form)'),
('var_marble_calacatta_m2', 'attr_load', 'Compressive Strength: 125 MPa (ASTM C170)'),
('var_marble_calacatta_m2', 'attr_finish', '95-Gloss Diamond Liquid Mirror Polish (Bookmatched Pair)'),
('var_marble_calacatta_m2', 'attr_flammability', 'Class A1 Non-Combustible Stone'),

('var_marble_nero_m2', 'attr_material', 'Natural Spanish Nero Marquina Calcite-Veined Marble'),
('var_marble_nero_m2', 'attr_dimensions', '2600mm x 1650mm x 20mm Thickness (per m²)'),
('var_marble_nero_m2', 'attr_load', 'Compressive Strength: 120 MPa'),
('var_marble_nero_m2', 'attr_finish', 'Oleophobic Sealed High-Mirror Polish'),
('var_marble_nero_m2', 'attr_flammability', 'Class A1 Non-Combustible Stone'),

('var_marble_verde_m2', 'attr_material', 'Quarried Italian Verde Alpi Brecciated Serpentine Marble'),
('var_marble_verde_m2', 'attr_dimensions', '2700mm x 1700mm x 20mm Thickness (per m²)'),
('var_marble_verde_m2', 'attr_load', 'Compressive Strength: 130 MPa'),
('var_marble_verde_m2', 'attr_finish', 'Diamond Liquid Mirror Polish'),
('var_marble_verde_m2', 'attr_flammability', 'Class A1 Non-Combustible Stone'),

-- Sanitary
('var_bath_monolith_std', 'attr_material', 'Cast Mineral Resin Composite Solid Stone (210kg Dry Weight)'),
('var_bath_monolith_std', 'attr_dimensions', '1800mm (L) x 850mm (W) x 580mm (H)'),
('var_bath_monolith_std', 'attr_load', '550kg Water & Bather Capacity Load Limit'),
('var_bath_monolith_std', 'attr_finish', 'Velvet Tactile Honed Matte White'),
('var_bath_monolith_std', 'attr_flammability', 'Class 1 Fire Retardant'),

('var_basin_fluted_std', 'attr_material', 'Monolithic Carved Natural Volcanic Basalt Stone'),
('var_basin_fluted_std', 'attr_dimensions', '450mm (Dia) x 850mm (H)'),
('var_basin_fluted_std', 'attr_load', 'Non-Porous Sealed Interior Bowl'),
('var_basin_fluted_std', 'attr_finish', 'Chiseled Fluted Exterior & Honed Basin'),
('var_basin_fluted_std', 'attr_flammability', 'Class A1 Non-Combustible'),

('var_shower_brass_std', 'attr_material', 'DZR Solid Forged Brass & Ceramic Thermostatic Cartridge'),
('var_shower_brass_std', 'attr_dimensions', '400mm x 400mm Ceiling Rain Head + Concealed Mixer'),
('var_shower_brass_std', 'attr_load', 'Tested to 10 Bar Hydrostatic Pressure'),
('var_shower_brass_std', 'attr_finish', 'PVD Brushed Champagne Brass'),
('var_shower_brass_std', 'attr_flammability', 'Class A1 Metal'),

-- Acoustic Panels
('var_panel_walnut', 'attr_material', 'Natural American Walnut Slats & High-Density Acoustic Felt'),
('var_panel_walnut', 'attr_dimensions', '2400mm (H) x 600mm (W) x 21mm (D) (Single Panel)'),
('var_panel_walnut', 'attr_load', 'Noise Reduction Coefficient (NRC): 0.85'),
('var_panel_walnut', 'attr_finish', 'Matte Satin Protective Varnish'),
('var_panel_walnut', 'attr_flammability', 'Class B1 Flame Retardant'),

('var_panel_acoustic_pack4', 'attr_material', 'Natural Smoked Walnut Slats & Recycled PET Acoustic Felt'),
('var_panel_acoustic_pack4', 'attr_dimensions', '2400mm (H) x 600mm (W) x 21mm (D) per panel (Pack of 4)'),
('var_panel_acoustic_pack4', 'attr_load', 'Noise Reduction Coefficient (NRC): 0.85 (5.76 m² Coverage)'),
('var_panel_acoustic_pack4', 'attr_finish', 'Matte Satin Protective Oil'),
('var_panel_acoustic_pack4', 'attr_flammability', 'Class B1 Flame Retardant');

-- -------------------------------------------------------------------------------------
-- 6. BULK PRICING DISCOUNTS (Naira ₦)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO bulk_pricing_rules (id, variant_id, min_quantity, unit_price) VALUES
('bulk_door_pivot_3', 'var_door_pivot_std', 3, 3500000.00),
('bulk_door_pivot_5', 'var_door_pivot_std', 5, 3200000.00),
('bulk_door_flush_10', 'var_door_flush_std', 10, 1100000.00),
('bulk_door_flush_20', 'var_door_flush_std', 20, 950000.00),
('bulk_carpet_isfahan_3', 'var_carpet_isfahan_3x2', 3, 1650000.00),
('bulk_carpet_isfahan_5', 'var_carpet_isfahan_3x2', 5, 1500000.00),
('bulk_chair_01_3', 'var_chair_01_pair', 3, 2600000.00),
('bulk_chair_05_2', 'var_chair_05_suite', 2, 8250000.00),
('bulk_marble_100', 'var_marble_slab_60', 100, 95000.00),
('bulk_marble_300', 'var_marble_slab_60', 300, 85000.00),
('bulk_marble_calacatta_100', 'var_marble_calacatta_m2', 100, 130000.00),
('bulk_marble_calacatta_300', 'var_marble_calacatta_m2', 300, 115000.00),
('bulk_panel_200', 'var_panel_walnut', 200, 58000.00),
('bulk_panel_acoustic_20', 'var_panel_acoustic_pack4', 20, 230000.00);

-- -------------------------------------------------------------------------------------
-- 7. NIGERIAN REGIONAL SHIPPING RATES (Maiduguri HQ & National Depots)
-- -------------------------------------------------------------------------------------
INSERT OR REPLACE INTO shipping_zones (id, state, city, base_rate, per_kg_rate, transport_type) VALUES
('sz_borno_gra_p', 'Borno', 'Maiduguri (GRA)', 12000.00, 120.00, 'parcel'),
('sz_borno_gra_f', 'Borno', 'Maiduguri (GRA)', 80000.00, 300.00, 'flatbed'),
('sz_borno_gra_c', 'Borno', 'Maiduguri (GRA)', 220000.00, 550.00, 'crane_lift'),
('sz_borno_central_p', 'Borno', 'Maiduguri Central (Sir Kashim Ibrahim Way)', 12000.00, 120.00, 'parcel'),
('sz_borno_central_f', 'Borno', 'Maiduguri Central (Sir Kashim Ibrahim Way)', 80000.00, 300.00, 'flatbed'),
('sz_borno_central_c', 'Borno', 'Maiduguri Central (Sir Kashim Ibrahim Way)', 220000.00, 550.00, 'crane_lift'),
('sz_abuja_maitama_p', 'Abuja', 'Maitama', 25000.00, 250.00, 'parcel'),
('sz_abuja_maitama_f', 'Abuja', 'Maitama', 180000.00, 500.00, 'flatbed'),
('sz_abuja_maitama_c', 'Abuja', 'Maitama', 380000.00, 850.00, 'crane_lift'),
('sz_abuja_asokoro_p', 'Abuja', 'Asokoro', 25000.00, 250.00, 'parcel'),
('sz_abuja_asokoro_f', 'Abuja', 'Asokoro', 180000.00, 500.00, 'flatbed'),
('sz_abuja_asokoro_c', 'Abuja', 'Asokoro', 380000.00, 850.00, 'crane_lift'),
('sz_abuja_guzape_p', 'Abuja', 'Guzape', 25000.00, 250.00, 'parcel'),
('sz_abuja_guzape_f', 'Abuja', 'Guzape', 180000.00, 500.00, 'flatbed'),
('sz_abuja_guzape_c', 'Abuja', 'Guzape', 380000.00, 850.00, 'crane_lift'),
('sz_lagos_lekki_p', 'Lagos', 'Lekki Phase 1', 15000.00, 150.00, 'parcel'),
('sz_lagos_lekki_f', 'Lagos', 'Lekki Phase 1', 95000.00, 350.00, 'flatbed'),
('sz_lagos_lekki_c', 'Lagos', 'Lekki Phase 1', 250000.00, 600.00, 'crane_lift'),
('sz_lagos_ikoyi_p', 'Lagos', 'Ikoyi / Banana Island', 18000.00, 150.00, 'parcel'),
('sz_lagos_ikoyi_f', 'Lagos', 'Ikoyi / Banana Island', 110000.00, 350.00, 'flatbed'),
('sz_lagos_ikoyi_c', 'Lagos', 'Ikoyi / Banana Island', 280000.00, 650.00, 'crane_lift'),
('sz_rivers_ph_p', 'Rivers', 'Port Harcourt', 35000.00, 300.00, 'parcel'),
('sz_rivers_ph_f', 'Rivers', 'Port Harcourt', 250000.00, 650.00, 'flatbed'),
('sz_rivers_ph_c', 'Rivers', 'Port Harcourt', 480000.00, 1100.00, 'crane_lift'),
('sz_kano_central_p', 'Kano', 'Kano Central / Nassarawa GRA', 40000.00, 350.00, 'parcel'),
('sz_kano_central_f', 'Kano', 'Kano Central / Nassarawa GRA', 280000.00, 700.00, 'flatbed'),
('sz_kano_central_c', 'Kano', 'Kano Central / Nassarawa GRA', 520000.00, 1200.00, 'crane_lift');
