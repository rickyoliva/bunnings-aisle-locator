const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock Data
const STORES = [
  { id: 1, name: 'Bunnings Fyshwick', postcode: '2600', distance: 2.1, lat: -35.3267, lng: 149.1764 },
  { id: 2, name: 'Bunnings Belconnen', postcode: '2600', distance: 8.5, lat: -35.2384, lng: 149.0645 },
  { id: 3, name: 'Bunnings Tuggeranong', postcode: '2600', distance: 15.2, lat: -35.4190, lng: 149.0664 },
  { id: 4, name: 'Bunnings Gungahlin', postcode: '2600', distance: 16.8, lat: -35.1843, lng: 149.1362 },
  { id: 5, name: 'Bunnings Queanbeyan', postcode: '2600', distance: 12.4, lat: -35.3512, lng: 149.2335 },
];

const PRODUCTS = [
  { sku: '10001', name: 'Rhino 1.8m Step Ladder', price: 149.00, image: 'https://images.unsplash.com/photo-1596700078044-8461b209e99a?q=80&w=400&auto=format&fit=crop' },
  { sku: '10002', name: 'Bailey 3.8m Extension Ladder', price: 299.00, image: 'https://images.unsplash.com/photo-1596700078044-8461b209e99a?q=80&w=400&auto=format&fit=crop' },
  { sku: '10003', name: 'Ryobi 18V ONE+ Drill Driver Kit', price: 99.00, image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=400&auto=format&fit=crop' },
  { sku: '10004', name: 'Makita 18V LXT Brushless Impact Driver', price: 219.00, image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=400&auto=format&fit=crop' },
  { sku: '10005', name: 'Dulux Wash&Wear Low Sheen White 4L', price: 84.90, image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=400&auto=format&fit=crop' },
  { sku: '10006', name: 'Selleys No More Gaps 475g', price: 4.50, image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=400&auto=format&fit=crop' },
  { sku: '10007', name: 'WD-40 Multi-Use Product 425g', price: 12.98, image: 'https://images.unsplash.com/photo-1610555356070-d0efb6505f81?q=80&w=400&auto=format&fit=crop' },
  { sku: '10008', name: 'Gorilla Tape 32m Black', price: 19.98, image: 'https://images.unsplash.com/photo-1610555356070-d0efb6505f81?q=80&w=400&auto=format&fit=crop' },
  { sku: '10009', name: 'Holman 12mm x 15m Garden Hose', price: 25.00, image: 'https://images.unsplash.com/photo-1416879598555-227096316fa9?q=80&w=400&auto=format&fit=crop' },
  { sku: '10010', name: 'Cyclone Bypass Pruner', price: 34.90, image: 'https://images.unsplash.com/photo-1416879598555-227096316fa9?q=80&w=400&auto=format&fit=crop' },
];

const INVENTORY = {}; // Map of sku -> { storeId: { inStock: boolean, aisle: string, bay: string } }

// Seed Inventory
PRODUCTS.forEach((product, pIndex) => {
  INVENTORY[product.sku] = {};
  STORES.forEach((store, sIndex) => {
    // Make some out of stock randomly, but mostly in stock
    const inStock = (pIndex + sIndex) % 7 !== 0;
    // Mix up aisles a bit based on store and product
    const aisleNum = (pIndex % 15) + (sIndex % 3) + 1;
    const bayNum = (pIndex % 8) + 1;

    INVENTORY[product.sku][store.id] = {
      inStock,
      aisle: `Aisle ${aisleNum}`,
      bay: `Bay ${bayNum}`
    };
  });
});

// API Routes

// Get stores by postcode or search term
app.get('/api/stores', (req, res) => {
  const { q } = req.query;
  let results = [...STORES];

  if (q) {
    const term = q.toLowerCase();
    results = STORES.filter(s =>
      s.postcode.includes(term) || s.name.toLowerCase().includes(term)
    );
  }

  res.json(results);
});

// Search products
app.get('/api/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);

  const term = q.toLowerCase();
  const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(term));

  res.json(results);
});

// Get inventory for a specific sku
app.get('/api/inventory/:sku', (req, res) => {
  const { sku } = req.params;
  const storeId = parseInt(req.query.storeId, 10);

  const product = PRODUCTS.find(p => p.sku === sku);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const inventoryData = INVENTORY[sku];
  if (!inventoryData) return res.status(404).json({ error: 'Inventory data not found' });

  // Map inventory data with store info
  const stockList = STORES.map(store => {
    const stockInfo = inventoryData[store.id] || { inStock: false, aisle: 'N/A', bay: 'N/A' };
    return {
      store: store,
      inStock: stockInfo.inStock,
      aisle: stockInfo.aisle,
      bay: stockInfo.bay
    };
  });

  // Sort by distance from selected store (if provided) or just raw distance
  // In a real app we'd calculate distance from the provided store to others.
  // Here we just use the static distance property.
  stockList.sort((a, b) => a.store.distance - b.store.distance);

  res.json({
    product,
    inventory: stockList
  });
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
