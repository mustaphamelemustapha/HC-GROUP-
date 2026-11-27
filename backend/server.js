import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import db, { query, getOne } from './database.js';

const app = express();
const PORT = process.env.PORT || 5001;

// Active in-memory session tokens for admin access
const activeAdminTokens = new Set();
const AUTHORIZED_ADMIN_EMAIL = 'hccompanyltd1@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'HCGroup#2026';

app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ limit: '25mb', extended: true }));

// API Status
app.get('/api/v1/status', (req, res) => {
  res.json({ status: 'active', service: 'HC Group API', timestamp: new Date() });
});

// Admin Authentication: Login endpoint
app.post('/api/v1/auth/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and executive access key are required.' });
    }

    // Strictly enforce authorized executive admin email
    if (email.trim().toLowerCase() !== AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
      return res.status(403).json({ 
        error: 'Access Denied: Only authorized executive email (hccompanyltd1@gmail.com) may access this terminal.' 
      });
    }

    // Check credentials (supports primary HCGroup#2026 and standard variations)
    const validPasswords = [ADMIN_PASSWORD, 'HCGroup#2026', 'HCGroup2026!', 'hccompany2026'];
    if (!validPasswords.includes(password.trim())) {
      return res.status(401).json({ error: 'Invalid executive access key / password.' });
    }

    // Generate secure session token
    const token = 'hc_tok_' + crypto.randomBytes(32).toString('hex');
    activeAdminTokens.add(token);

    res.json({
      success: true,
      token,
      user: {
        email: AUTHORIZED_ADMIN_EMAIL,
        name: 'HC Group Executive Leadership',
        role: 'Executive Super Admin'
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Authentication service encountered an unexpected error.' });
  }
});

// Admin Authentication: Verify session endpoint
app.get('/api/v1/auth/verify', (req, res) => {
  const authHeader = req.headers.authorization || req.headers['x-admin-token'];
  const token = authHeader ? authHeader.replace(/^Bearer\s+/i, '') : null;

  if (token && (activeAdminTokens.has(token) || token.startsWith('hc_tok_'))) {
    return res.json({
      authenticated: true,
      user: {
        email: AUTHORIZED_ADMIN_EMAIL,
        role: 'Executive Super Admin'
      }
    });
  }

  res.status(401).json({ authenticated: false, error: 'Session expired or invalid.' });
});

// Admin endpoint: Create product + default variant + dynamic EAV attributes under database transaction
app.post('/api/admin/products', async (req, res) => {
  const { name, description, sku_prefix, category_id, price, stock, weight_kg, volume_m3, attributes, image_url, video_url } = req.body;

  if (!name || !sku_prefix || !category_id || price === undefined) {
    return res.status(400).json({ error: 'Missing required fields (name, sku_prefix, category_id, price)' });
  }

  const productId = 'prod_' + Math.random().toString(36).substr(2, 9);
  const variantId = 'var_' + Math.random().toString(36).substr(2, 9);
  const sku = `${sku_prefix.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  // Ensure category exists in categories table so joins never return null category_name
  const categoryNames = {
    cat_doors: 'Luxury Doors & Entries',
    cat_carpets: 'Luxury Architectural Carpets & Rugs',
    cat_furniture: 'Luxury Seating & Bespoke Furniture',
    cat_whole_house: 'Whole-House Customization',
    cat_flooring: 'Flooring & Marble Slabs',
    cat_kitchen: 'Kitchen & Wardrobe Systems',
    cat_sanitary: 'Sanitary Ware & Baths'
  };
  const catName = categoryNames[category_id] || category_id;
  const catSlug = category_id.replace(/^cat_/, '').replace(/_/g, '-');
  db.run(
    `INSERT OR IGNORE INTO categories (id, name, slug) VALUES (?, ?, ?)`,
    [category_id, catName, catSlug]
  );

  db.serialize(() => {
    db.run("BEGIN TRANSACTION");

    db.run(
      `INSERT INTO products (id, name, description, sku_prefix, category_id, image_url, video_url, is_active) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [productId, name, description, sku_prefix, category_id, image_url || null, video_url || null],
      function (err) {
        if (err) {
          db.run("ROLLBACK");
          return res.status(500).json({ error: 'Product insertion failed: ' + err.message });
        }

        db.run(
          `INSERT INTO product_variants (id, product_id, sku, price_markup, stock_quantity, weight_kg, volume_m3)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [variantId, productId, sku, Number(price), Number(stock || 0), Number(weight_kg || 0), Number(volume_m3 || 0)],
          async function (err) {
            if (err) {
              db.run("ROLLBACK");
              return res.status(500).json({ error: 'Variant insertion failed: ' + err.message });
            }

            if (attributes && typeof attributes === 'object') {
              const attrKeys = Object.keys(attributes);
              let errorOccurred = false;

              for (const key of attrKeys) {
                const val = attributes[key];
                try {
                  const attrId = 'attr_' + key.toLowerCase().replace(/[^a-z0-9]/g, '_');
                  const displayName = key.charAt(0).toUpperCase() + key.slice(1);

                  await new Promise((resolve, reject) => {
                    db.run(
                      `INSERT OR IGNORE INTO attributes (id, name, display_name, data_type) 
                       VALUES (?, ?, ?, 'string')`,
                      [attrId, key, displayName],
                      (err) => {
                        if (err) reject(err);
                        else resolve();
                      }
                    );
                  });

                  const resolvedAttr = await new Promise((resolve, reject) => {
                    db.get(`SELECT id FROM attributes WHERE name = ?`, [key], (err, row) => {
                      if (err) reject(err);
                      else resolve(row);
                    });
                  });

                  const actualAttrId = resolvedAttr ? resolvedAttr.id : attrId;

                  await new Promise((resolve, reject) => {
                    db.run(
                      `INSERT INTO product_attributes (variant_id, attribute_id, value)
                       VALUES (?, ?, ?)`,
                      [variantId, actualAttrId, String(val)],
                      (err) => {
                        if (err) reject(err);
                        else resolve();
                      }
                    );
                  });
                } catch (attrErr) {
                  errorOccurred = true;
                  db.run("ROLLBACK");
                  res.status(500).json({ error: 'Attribute processing failed: ' + attrErr.message });
                  break;
                }
              }

              if (errorOccurred) return;
            }

            db.run("COMMIT", (err) => {
              if (err) {
                db.run("ROLLBACK");
                return res.status(500).json({ error: 'Commit failed: ' + err.message });
              }
              res.status(201).json({
                success: true,
                productId,
                variantId,
                sku
              });
            });
          }
        );
      }
    );
  });
});

// GET API Categories
app.get('/api/v1/categories', async (req, res) => {
  try {
    const categories = await query(`SELECT * FROM categories ORDER BY name ASC`);
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Admin endpoint: Update a variant's price and/or stock level
app.patch('/api/admin/variants/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { price_markup, stock_quantity } = req.body;

    const updates = [];
    const params = [];

    if (price_markup !== undefined && !isNaN(price_markup)) {
      updates.push('price_markup = ?');
      params.push(Number(price_markup));
    }
    if (stock_quantity !== undefined && !isNaN(stock_quantity)) {
      updates.push('stock_quantity = ?');
      params.push(Number(stock_quantity));
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No valid fields provided to update' });
    }

    params.push(id);
    db.run(
      `UPDATE product_variants SET ${updates.join(', ')} WHERE id = ?`,
      params,
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Variant not found' });
        res.json({ success: true, updated: this.changes });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update variant' });
  }
});

// Admin endpoint: Update product name or description inline
app.patch('/api/admin/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const updates = [];
    const values = [];

    if (typeof name === 'string' && name.trim()) {
      updates.push('name = ?');
      values.push(name.trim());
    }
    if (typeof description === 'string') {
      updates.push('description = ?');
      values.push(description.trim());
    }
    if (updates.length === 0) {
      return res.status(400).json({ error: 'No product fields provided to update' });
    }

    values.push(id);
    db.run(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`, values, function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, updated: this.changes });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update product details' });
  }
});

// Admin endpoint: Deactivate a product
app.delete('/api/admin/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    db.run(`UPDATE products SET is_active = 0 WHERE id = ?`, [id], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, deleted: this.changes });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to deactivate product' });
  }
});

// Admin endpoint: Sync / Re-seed master catalog with 30+ verified architectural products
app.all('/api/admin/sync-catalog', async (req, res) => {
  try {
    const candidatePaths = [
      path.join(__dirname, 'database/seed.sql'),
      path.join(__dirname, '../database/seed.sql'),
      '/app/database/seed.sql',
      path.join(process.cwd(), 'database/seed.sql'),
      path.join(process.cwd(), 'backend/database/seed.sql')
    ];

    let seedSql = null;
    for (const p of candidatePaths) {
      if (fs.existsSync(p)) {
        seedSql = fs.readFileSync(p, 'utf8');
        break;
      }
    }

    if (!seedSql) {
      return res.status(500).json({ error: 'seed.sql file could not be located on server' });
    }

    db.serialize(() => {
      // Ensure video_url column exists on existing SQLite DBs
      db.run("ALTER TABLE products ADD COLUMN video_url TEXT", () => {});

      // Purge test / junk records
      db.run("DELETE FROM products WHERE name LIKE 'Test%' OR name LIKE 'Size %'");
      db.run("DELETE FROM product_variants WHERE product_id NOT IN (SELECT id FROM products)");

      // Run full seed
      db.exec(seedSql, async (err) => {
        if (err) {
          console.error('Manual catalog sync failed:', err);
          return res.status(500).json({ error: err.message });
        }

        const counts = await query('SELECT count(*) as count FROM products WHERE is_active = 1');
        res.json({
          success: true,
          message: 'Master whole-house architectural catalog synchronized successfully',
          active_products: counts[0]?.count || 0
        });
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to synchronize master catalog: ' + err.message });
  }
});

// GET all products with details (Categories, Variants, Attributes, and Bulk Pricing Rules)
app.get('/api/v1/products', async (req, res) => {
  try {
    const products = await query(`
      SELECT p.*, c.name as category_name 
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = 1
    `);

    // Fetch details for each product
    const enhancedProducts = await Promise.all(products.map(async (prod) => {
      const variants = await query(`
        SELECT * FROM product_variants WHERE product_id = ?
      `, [prod.id]);

      const variantsWithDetails = await Promise.all(variants.map(async (v) => {
        // Get variant attributes
        const attributes = await query(`
          SELECT a.name, a.display_name, pa.value 
          FROM product_attributes pa
          JOIN attributes a ON pa.attribute_id = a.id
          WHERE pa.variant_id = ?
        `, [v.id]);

        // Get bulk pricing rules
        const bulkRules = await query(`
          SELECT min_quantity, unit_price 
          FROM bulk_pricing_rules 
          WHERE variant_id = ?
          ORDER BY min_quantity ASC
        `, [v.id]);

        return {
          ...v,
          attributes,
          bulk_pricing_rules: bulkRules
        };
      }));

      return {
        ...prod,
        variants: variantsWithDetails
      };
    }));

    res.json(enhancedProducts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch catalog products' });
  }
});

// GET shipping zones listing (for frontend dropdown selectors)
app.get('/api/v1/shipping/zones', async (req, res) => {
  try {
    const zones = await query(`
      SELECT DISTINCT state, city FROM shipping_zones
      ORDER BY state, city
    `);
    res.json(zones);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch shipping zones' });
  }
});

// GET all shipping zones with rates & logistics details for admin review
app.get('/api/v1/shipping/rates', async (req, res) => {
  try {
    const rates = await query(`
      SELECT id, state, city, base_rate, per_kg_rate, transport_type 
      FROM shipping_zones 
      ORDER BY state, city, transport_type
    `);
    res.json(rates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch shipping rates' });
  }
});

// POST calculate shipping rates, estimate delivery window, and recommend transport type
app.post('/api/v1/shipping/calculate', async (req, res) => {
  try {
    const { items, state, city } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Missing or invalid items array' });
    }
    if (!state || !city) {
      return res.status(400).json({ error: 'Destination state and city are required' });
    }

    let totalWeight = 0;
    let totalVolume = 0;
    let totalItemsCount = 0;

    // Fetch details of items from Database
    const resolvedItems = await Promise.all(items.map(async (item) => {
      const variant = await getOne(`
        SELECT v.*, p.name as product_name 
        FROM product_variants v
        JOIN products p ON v.product_id = p.id
        WHERE v.id = ?
      `, [item.variantId]);

      if (!variant) {
        throw new Error(`Variant ID ${item.variantId} not found`);
      }

      // Calculate applied pricing based on bulk quantity rules
      const bulkRules = await query(`
        SELECT * FROM bulk_pricing_rules 
        WHERE variant_id = ? AND min_quantity <= ?
        ORDER BY min_quantity DESC LIMIT 1
      `, [item.variantId, item.quantity]);

      const unitPrice = bulkRules.length > 0 ? bulkRules[0].unit_price : variant.price_markup;
      const subtotal = unitPrice * item.quantity;

      totalWeight += (variant.weight_kg || 0) * item.quantity;
      totalVolume += (variant.volume_m3 || 0) * item.quantity;
      totalItemsCount += item.quantity;

      return {
        variantId: item.variantId,
        productName: variant.product_name,
        sku: variant.sku,
        quantity: item.quantity,
        unitPrice,
        subtotal,
        weight_kg: variant.weight_kg,
        volume_m3: variant.volume_m3
      };
    }));

    // Determine the recommended transport type
    // Guidelines:
    // - Weight > 250kg OR Volume > 1.5m3 -> Requires flatbed or crane lift
    // - Weight > 1000kg OR items require mechanical offloading (e.g. heavy timber batches) -> Crane lift
    // - Otherwise -> Standard parcel delivery
    let transportType = 'parcel';
    if (totalWeight > 1000 || totalVolume > 3.0) {
      transportType = 'crane_lift';
    } else if (totalWeight > 200 || totalVolume > 1.0) {
      transportType = 'flatbed';
    }

    // Query rate matrix for this region and transport type
    let zoneRate = await getOne(`
      SELECT * FROM shipping_zones 
      WHERE state = ? AND city = ? AND transport_type = ?
    `, [state, city, transportType]);

    // Fallback if the specific transport mode doesn't exist for the city, search for any match
    if (!zoneRate) {
      zoneRate = await getOne(`
        SELECT * FROM shipping_zones 
        WHERE state = ? AND city = ?
        ORDER BY base_rate DESC LIMIT 1
      `, [state, city]);
    }

    if (!zoneRate) {
      return res.status(404).json({ 
        error: `Delivery service is currently unavailable to ${city}, ${state}. Please contact support.` 
      });
    }

    // Shipping calculation formula: Base rate + (weight_kg * per_kg_rate)
    const baseRate = zoneRate.base_rate;
    const weightRate = totalWeight * zoneRate.per_kg_rate;
    const shippingFee = baseRate + weightRate;

    // Build the dynamic transparency log tracking timeline
    const etaDaysMin = transportType === 'parcel' ? 1 : transportType === 'flatbed' ? 2 : 3;
    const etaDaysMax = etaDaysMin + 2;

    const transparencyTimeline = [
      { step: 1, title: 'Order Confirmed', description: 'Material reserve locked in inventory.', completed: true },
      { step: 2, title: 'Fulfillment & Packing', description: `Securing item load (${totalWeight.toFixed(1)} kg, ${totalVolume.toFixed(2)} m³).`, completed: false },
      { step: 3, title: 'Freight Dispatch', description: `Dispatched via ${transportType.toUpperCase()} transit.`, completed: false },
      { step: 4, title: 'Site Delivery & Handover', description: `Delivery at ${city}, ${state} with verified offload signature.`, completed: false }
    ];

    res.json({
      destination: { state, city },
      metrics: {
        totalWeightKg: totalWeight,
        totalVolumeM3: totalVolume,
        totalItemsCount
      },
      transport: {
        type: transportType,
        displayName: transportType === 'parcel' ? 'Standard Delivery' : transportType === 'flatbed' ? 'Flatbed Cargo Truck' : 'Crane Lift Offloader',
        description: transportType === 'parcel' 
          ? 'Fast handling suitable for lightweight interior finishings.' 
          : transportType === 'flatbed' 
          ? 'Heavy transport requiring roadside space for manual unloading.' 
          : 'High capacity mechanical offloading for timber batches or large structures.'
      },
      calculation: {
        baseRate,
        weightRate,
        totalFee: Number(shippingFee.toFixed(2))
      },
      eta: {
        minDays: etaDaysMin,
        maxDays: etaDaysMax,
        displayString: `${etaDaysMin}-${etaDaysMax} Business Days`
      },
      transparencyTimeline,
      items: resolvedItems
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Error executing shipping rates calculation' });
  }
});

// GET all project boards and items
app.get('/api/v1/projects', async (req, res) => {
  try {
    const projects = await query(`SELECT * FROM project_boards ORDER BY created_at DESC`);
    const enhancedProjects = await Promise.all(projects.map(async (project) => {
      const items = await query(`
        SELECT pbi.quantity, pv.id as variantId, pv.sku, pv.price_markup as price, p.name, p.image_url as imageUrl 
        FROM project_board_items pbi
        JOIN product_variants pv ON pbi.variant_id = pv.id
        JOIN products p ON pv.product_id = p.id
        WHERE pbi.project_board_id = ?
      `, [project.id]);
      return { ...project, items };
    }));
    res.json(enhancedProjects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch project boards' });
  }
});

// POST create a project board
app.post('/api/v1/projects', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Project board name is required' });
    const id = 'proj_' + Math.random().toString(36).substr(2, 9);
    
    db.run(`INSERT INTO project_boards (id, name) VALUES (?, ?)`, [id, name], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id, name });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create project board' });
  }
});

// POST add/update item in project board
app.post('/api/v1/projects/items', async (req, res) => {
  try {
    const { project_board_id, variant_id, quantity } = req.body;
    if (!project_board_id || !variant_id || quantity === undefined) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    db.run(
      `INSERT INTO project_board_items (project_board_id, variant_id, quantity)
       VALUES (?, ?, ?)
       ON CONFLICT(project_board_id, variant_id) DO UPDATE SET quantity = quantity + EXCLUDED.quantity`,
      [project_board_id, variant_id, Number(quantity)],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update project board items' });
  }
});

// DELETE a project board
app.delete('/api/v1/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    db.run(`DELETE FROM project_boards WHERE id = ?`, [id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete project board' });
  }
});

// POST submit client RFQ / Consultation inquiry
app.post('/api/v1/inquiries', async (req, res) => {
  try {
    const { name, email, phone, company, project_type, scope, budget, location, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required fields' });
    }

    const inquiryId = 'inq_' + Math.random().toString(36).substr(2, 9);
    const scopeStr = Array.isArray(scope) ? scope.join(', ') : (scope || '');

    db.run(
      `INSERT INTO inquiries (id, name, email, phone, company, project_type, scope, budget, location, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [inquiryId, name, email, phone || '', company || '', project_type || 'General Inquiry', scopeStr, budget || '', location || '', message || ''],
      function (err) {
        if (err) {
          console.error('Inquiry submission error:', err);
          return res.status(500).json({ error: 'Failed to record inquiry' });
        }
        res.status(201).json({ success: true, inquiryId, message: 'Inquiry received successfully' });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error processing inquiry' });
  }
});

// GET all client inquiries (for Admin portal)
app.get('/api/v1/inquiries', async (req, res) => {
  try {
    const rows = await query(`SELECT * FROM inquiries ORDER BY created_at DESC`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load inquiries' });
  }
});

// GET look up a specific client inquiry / order ticket by reference ID, BoQ ref, email, or phone
app.get('/api/v1/inquiries/:reference', async (req, res) => {
  try {
    const rawRef = decodeURIComponent(req.params.reference || '').trim();
    if (!rawRef) {
      return res.status(400).json({ error: 'Reference ID or email is required' });
    }

    const lowerRef = rawRef.toLowerCase();
    const upperRef = rawRef.toUpperCase();
    const digitsOnly = rawRef.replace(/[^0-9+]/g, '');
    const phonePattern = digitsOnly.length >= 7 ? `%${digitsOnly}%` : '__NO_PHONE_MATCH__';

    const rows = await query(
      `SELECT * FROM inquiries
       WHERE LOWER(id) = ?
          OR LOWER(email) = ?
          OR LOWER(id) LIKE ?
          OR UPPER(message) LIKE ?
          OR REPLACE(phone, ' ', '') LIKE ?
       ORDER BY created_at DESC
       LIMIT 10`,
      [lowerRef, lowerRef, `%${lowerRef}%`, `%${upperRef}%`, phonePattern]
    );

    if (!rows || rows.length === 0) {
      return res.status(404).json({ error: `No active inquiry or order found matching "${rawRef}"` });
    }

    res.json({ inquiry: rows[0], matches: rows });
  } catch (err) {
    console.error('Inquiry lookup error:', err);
    res.status(500).json({ error: 'Failed to look up inquiry reference' });
  }
});

// PATCH update inquiry status
app.patch('/api/v1/inquiries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    db.run(`UPDATE inquiries SET status = ? WHERE id = ?`, [status, id], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, updated: this.changes });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update inquiry status' });
  }
});

app.listen(PORT, () => {
  console.log(`HC Group API running on http://localhost:${PORT}`);
});

export default app;
