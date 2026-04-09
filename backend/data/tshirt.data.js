// Store t-shirts.
let tshirtCollection = [
  {
    "id": "00001",
    "name": "Classic Cotton Tee",
    "description": "A timeless cotton t-shirt made from soft, breathable fabric. Perfect for everyday wear with a comfortable regular fit.",
    "basePrice": 12.99,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Red", "Blue", "White"],
    "images": { "Red": "./images/tshirts/00001red.png" },
    "tags": ["casual", "basics", "summer"]
  },
  {
    "id": "00002",
    "name": "Urban Street Tee",
    "description": "A modern streetwear-inspired t-shirt with a relaxed fit and bold attitude. Ideal for casual city outfits.",
    "basePrice": 18.50,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "White", "Gray"],
    "images": { "Black": "./images/tshirts/00002black.png" },
    "tags": ["streetwear", "casual", "trendy"]
  },
  {
    "id": "00003",
    "name": "Performance Sport Tee",
    "description": "Lightweight and moisture-wicking t-shirt designed for workouts and active lifestyles. Keeps you cool and dry.",
    "basePrice": 22.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Blue", "Green", "Black"],
    "images": { "Blue": "./images/tshirts/00003blue.png" },
    "tags": ["sports", "activewear", "fitness"]
  },
  {
    "id": "00004",
    "name": "Minimalist Premium Tee",
    "description": "A high-quality minimalist t-shirt with a clean design and premium fabric. Great for layering or standalone wear.",
    "basePrice": 25.75,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Beige", "Black"],
    "images": { "White": "./images/tshirts/00004white.png" },
    "tags": ["minimal", "premium", "basics"]
  },
  {
    "id": "00005",
    "name": "Vintage Washed Tee",
    "description": "Soft, vintage-style t-shirt with a washed finish for a worn-in look. Comfortable and stylish for everyday outfits.",
    "basePrice": 20.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Brown", "Olive", "Gray"],
    "images": { "Brown": "./images/tshirts/00005brown.png" },
    "tags": ["vintage", "casual", "retro"]
  },
  {
    "id": "00006",
    "name": "Eco Organic Tee",
    "description": "Sustainably made t-shirt using 100% organic cotton. Soft on your skin and better for the planet.",
    "basePrice": 19.99,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Green", "White", "Natural"],
    "images": { "Green": "./images/tshirts/00006green.png" },
    "tags": ["eco", "organic", "sustainable"]
  },
  {
    "id": "00007",
    "name": "Graphic Print Tee",
    "description": "Stylish t-shirt featuring a bold front graphic print. Designed to stand out and express your personality.",
    "basePrice": 17.25,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "White", "Red"],
    "images": { "Black": "./images/tshirts/00007black.png" },
    "tags": ["graphic", "trendy", "casual"]
  },
  {
    "id": "00008",
    "name": "Slim Fit Stretch Tee",
    "description": "A fitted t-shirt with added stretch for enhanced comfort and a modern silhouette. Ideal for a clean, sharp look.",
    "basePrice": 21.50,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Navy", "Gray", "White"],
    "images": { "Navy": "./images/tshirts/00008navy.png" },
    "tags": ["slimfit", "modern", "essentials"]
  },
  {
    "id": "00009",
    "name": "Macacarena",
    "description": "When you dance without shame and the rhythm takes control of you.",
    "basePrice": 19.95,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Black", "Mustard"],
    "images": {
      "White": "x",
      "Black": "x",
      "Mustard": "http://localhost:3000/uploads/products/00009mustard.png"
    },
    "tags": ["new"]
  },
  {
    "id": "00010",
    "name": "Nineties Mode",
    "description": "A pixelated tribute to the 90s.",
    "basePrice": 21.50,
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Gray", "Black"],
    "images": {
      "Gray": "http://localhost:3000/uploads/products/00010gray.png",
      "Black": "x"
    },
    "tags": ["retro"]
  },
  {
    "id": "00011",
    "name": "Reservoir Invaders",
    "description": "When Tarantino meets classic video games.",
    "basePrice": 22.90,
    "sizes": ["M", "L", "XL"],
    "colors": ["Blue", "Black"],
    "images": {
      "Blue": "http://localhost:3000/uploads/products/00011blue.png",
      "Black": "x"
    },
    "tags": ["special-edition"]
  },
  {
    "id": "00012",
    "name": "Vitruvian Code",
    "description": "Art, code, and perfect proportion.",
    "basePrice": 24.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Black"],
    "images": {
      "White": "http://localhost:3000/uploads/products/00012white.png",
      "Black": "x"
    },
    "tags": ["premium"]
  }
];

// Export collection of t-shirts.
export { tshirtCollection };