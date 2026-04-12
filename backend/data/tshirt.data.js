let tshirtCollection = [
  {
    "id": "00001",
    "name": "Line Art Portrait",
    "description": "Minimalist cotton t-shirt with a flowing line-art portrait.",
    "basePrice": 24.99,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Pink", "Blue", "White", "Beige"],
    "images": { 
      "Beige": "http://localhost:3000/uploads/products/00001beige.jpg",
      "Blue": "http://localhost:3000/uploads/products/00001blue.jpg",
      "White": "http://localhost:3000/uploads/products/00001white.jpg",
      "Pink": "http://localhost:3000/uploads/products/00001pink.jpg"
    },
    "tags": ["art", "minimalist"]
  },
  {
    "id": "00002",
    "name": "Color Wave",
    "description": "Vibrant abstract wave design on premium fabric.",
    "basePrice": 22.50,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Orange", "Pink"],
    "images": { 
      "White": "http://localhost:3000/uploads/products/00002white.jpg",
      "Orange": "http://localhost:3000/uploads/products/00002orange.jpg",
      "Pink": "http://localhost:3000/uploads/products/00002pink.jpg"
    },
    "tags": ["abstract", "colorful"]
  },
  {
    "id": "00009",
    "name": "Macarena",
    "description": "When you dance without shame. Iconic dancing monkey.",
    "basePrice": 19.95,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Mustard"],
    "images": { "Mustard": "http://localhost:3000/uploads/products/00009mustard.jpg" },
    "tags": ["fun", "graphic"]
  },
  {
    "id": "00010",
    "name": "Pulp Pixels",
    "description": "A 16-bit tribute to alllll time cinema classics.",
    "basePrice": 21.50,
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Gray"],
    "images": { "Gray": "http://localhost:3000/uploads/products/00010gray.jpg" },
    "tags": ["retro", "pixel"]
  },
  {
    "id": "00011",
    "name": "Reservoir Invaders",
    "description": "Tarantino meets classic arcade gaming.",
    "basePrice": 22.90,
    "sizes": ["M", "L", "XL"],
    "colors": ["Blue"],
    "images": { "Blue": "http://localhost:3000/uploads/products/00011blue.jpg" },
    "tags": ["mashup", "special-edition"]
  },
  {
    "id": "00012",
    "name": "Vitruvian Code",
    "description": "Perfect proportions for the modern developer.",
    "basePrice": 24.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White"],
    "images": { "White": "http://localhost:3000/uploads/products/00012white.jpg" },
    "tags": ["premium", "art"]
  },
  // Reusing assets to fill to 30
  {
    "id": "00013",
    "name": "Pink Portrait",
    "description": "Line art aesthetic on a soft pink base.",
    "basePrice": 23.00,
    "sizes": ["S", "M", "L"],
    "colors": ["Pink"],
    "images": { "Pink": "http://localhost:3000/uploads/products/00001pink.jpg" },
    "tags": ["pastel", "art"]
  },
  {
    "id": "00014",
    "name": "Red Rhythm",
    "description": "A second serving of the Macarena mascot.",
    "basePrice": 18.00,
    "sizes": ["S", "M", "L"],
    "colors": ["Red"],
    "images": { "Red": "http://localhost:3000/uploads/products/000014red.jpg" },
    "tags": ["fun"]
  },
  {
    "id": "00015",
    "name": "Orange Abstract",
    "description": "High energy wave design on bright orange.",
    "basePrice": 20.50,
    "sizes": ["L", "XL"],
    "colors": ["Black"],
    "images": { "Black": "http://localhost:3000/uploads/products/00015black.jpg" },
    "tags": ["bold", "colorful"]
  },
  {
    "id": "00016",
    "name": "Grey Pixel Duo",
    "description": "Classic movie characters in pixel form.",
    "basePrice": 21.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Gray"],
    "images": { "Gray": "http://localhost:3000/uploads/products/00010gray.jpg" },
    "tags": ["retro"]
  },
  {
    "id": "00017",
    "name": "Navy Invaders",
    "description": "Dark blue version of the Invaders mashup.",
    "basePrice": 22.00,
    "sizes": ["M", "L", "XL"],
    "colors": ["Blue"],
    "images": { "Blue": "http://localhost:3000/uploads/products/00011blue.jpg" },
    "tags": ["special-edition"]
  },
  {
    "id": "00018",
    "name": "Minimalist Beige",
    "description": "Earthy tones with minimalist portrait lines.",
    "basePrice": 25.00,
    "sizes": ["S", "M", "L"],
    "colors": ["Black"],
    "images": { "Black": "http://localhost:3000/uploads/products/00018black.jpg" },
    "tags": ["minimal", "basics"]
  },
  {
    "id": "00019",
    "name": "Summer White Wave",
    "description": "Clean white summer tee with wave graphics.",
    "basePrice": 19.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White"],
    "images": { "White": "http://localhost:3000/uploads/products/00019white.jpg" },
    "tags": ["summer"]
  },
  {
    "id": "00020",
    "name": "Blue Portrait",
    "description": "Classic blue edition of the line art collection.",
    "basePrice": 21.50,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Blue"],
    "images": { "Blue": "http://localhost:3000/uploads/products/00001blue.jpg" },
    "tags": ["art", "basics"]
  },
  {
    "id": "00021",
    "name": "Mustard Grooves",
    "description": "Feel the rhythm in mustard yellow.",
    "basePrice": 19.99,
    "sizes": ["S", "M", "L"],
    "colors": ["Mustard"],
    "images": { "Mustard": "http://localhost:3000/uploads/products/00009mustard.jpg" },
    "tags": ["graphic"]
  },
  {
    "id": "00022",
    "name": "Pixelated Grey",
    "description": "Retro gaming aesthetic in versatile gray.",
    "basePrice": 20.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Gray"],
    "images": { "Gray": "http://localhost:3000/uploads/products/00010gray.jpg" },
    "tags": ["retro"]
  },
  {
    "id": "00023",
    "name": "Space Blue Invaders",
    "description": "Intergalactic cinema mashup design.",
    "basePrice": 22.50,
    "sizes": ["M", "L", "XL"],
    "colors": ["Blue"],
    "images": { "Blue": "http://localhost:3000/uploads/products/00011blue.jpg" },
    "tags": ["special-edition"]
  },
  {
    "id": "00024",
    "name": "White Canvas Code",
    "description": "Vitruvian proportions on a bright white base.",
    "basePrice": 24.95,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White"],
    "images": { "White": "http://localhost:3000/uploads/products/00012white.jpg" },
    "tags": ["premium"]
  },
  {
    "id": "00025",
    "name": "Soft Pink Wave",
    "description": "Gentle pink fabric with abstract wave graphics.",
    "basePrice": 21.00,
    "sizes": ["S", "M", "L"],
    "colors": ["Pink"],
    "images": { "Pink": "http://localhost:3000/uploads/products/00002pink.jpg" },
    "tags": ["pastel", "colorful"]
  },
  {
    "id": "00026",
    "name": "Beige Portrait Art",
    "description": "Portrait art on natural beige cotton.",
    "basePrice": 23.50,
    "sizes": ["S", "M", "L"],
    "colors": ["Beige"],
    "images": { "Beige": "http://localhost:3000/uploads/products/00026beige.jpg" },
    "tags": ["art", "natural"]
  },
  {
    "id": "00027",
    "name": "Orange Flow",
    "description": "Abstract flow design on high-visibility orange.",
    "basePrice": 18.50,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Orange"],
    "images": { "Orange": "http://localhost:3000/uploads/products/00002orange.jpg" },
    "tags": ["bold"]
  },
  {
    "id": "00028",
    "name": "Classic Green Portrait",
    "description": "The original line art portrait on white.",
    "basePrice": 22.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Green"],
    "images": { "Green": "http://localhost:3000/uploads/products/00026green.jpg" },
    "tags": ["minimal"]
  },
  {
    "id": "00029",
    "name": "Grey Cinema Pixel",
    "description": "Movie character pixels in charcoal gray.",
    "basePrice": 21.00,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Gray"],
    "images": { "Gray": "http://localhost:3000/uploads/products/00010gray.jpg" },
    "tags": ["pixel"]
  },
  {
    "id": "00030",
    "name": "Mustard Dragon",
    "description": "Arcade invaders on our favorite blue tee.",
    "basePrice": 22.00,
    "sizes": ["M", "L", "XL"],
    "colors": ["Mustard"],
    "images": { "Mustard": "http://localhost:3000/uploads/products/00030mustard.jpg" },
    "tags": ["gaming"]
  }
];

export { tshirtCollection };