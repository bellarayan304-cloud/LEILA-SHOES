const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const products = [
  {
    "id": 1,
    "name": "Velocity Run 01",
    "category": "Running Shoes",
    "price": 68,
    "badge": "New arrival",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 2,
    "name": "Cloud Runner 02",
    "category": "Running Shoes",
    "price": 74,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 3,
    "name": "Pace Maker 03",
    "category": "Running Shoes",
    "price": 62,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 4,
    "name": "SwiftStep 04",
    "category": "Running Shoes",
    "price": 79,
    "badge": "Popular",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 5,
    "name": "AeroRun 05",
    "category": "Running Shoes",
    "price": 85,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 6,
    "name": "Daily Miles 06",
    "category": "Running Shoes",
    "price": 58,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 7,
    "name": "RoadFlex 07",
    "category": "Running Shoes",
    "price": 72,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 8,
    "name": "SprintPro 08",
    "category": "Running Shoes",
    "price": 88,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 9,
    "name": "Comfort Run 09",
    "category": "Running Shoes",
    "price": 65,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 10,
    "name": "Endurance 10",
    "category": "Running Shoes",
    "price": 92,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable running shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 11,
    "name": "Street Classic 01",
    "category": "Sneakers",
    "price": 59,
    "badge": "New arrival",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 12,
    "name": "Urban Low 02",
    "category": "Sneakers",
    "price": 64,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 13,
    "name": "Canvas Everyday 03",
    "category": "Sneakers",
    "price": 48,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 14,
    "name": "Retro Court 04",
    "category": "Sneakers",
    "price": 71,
    "badge": "Popular",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 15,
    "name": "Clean White 05",
    "category": "Sneakers",
    "price": 55,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 16,
    "name": "City Flex 06",
    "category": "Sneakers",
    "price": 67,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 17,
    "name": "Vintage High 07",
    "category": "Sneakers",
    "price": 76,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 18,
    "name": "Minimal One 08",
    "category": "Sneakers",
    "price": 61,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 19,
    "name": "Weekend Pair 09",
    "category": "Sneakers",
    "price": 53,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 20,
    "name": "Street Form 10",
    "category": "Sneakers",
    "price": 82,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable sneakers designed for everyday confidence and dependable style."
  },
  {
    "id": 21,
    "name": "Oxford Prime 01",
    "category": "Formal Shoes",
    "price": 105,
    "badge": "New arrival",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 22,
    "name": "Derby Classic 02",
    "category": "Formal Shoes",
    "price": 98,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 23,
    "name": "Monk Strap 03",
    "category": "Formal Shoes",
    "price": 112,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 24,
    "name": "Leather Formal 04",
    "category": "Formal Shoes",
    "price": 120,
    "badge": "Popular",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 25,
    "name": "Office Smart 05",
    "category": "Formal Shoes",
    "price": 89,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 26,
    "name": "Black Oxford 06",
    "category": "Formal Shoes",
    "price": 108,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 27,
    "name": "Brown Derby 07",
    "category": "Formal Shoes",
    "price": 102,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 28,
    "name": "Executive 08",
    "category": "Formal Shoes",
    "price": 125,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 29,
    "name": "Evening Formal 09",
    "category": "Formal Shoes",
    "price": 115,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 30,
    "name": "Essential Dress 10",
    "category": "Formal Shoes",
    "price": 95,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable formal shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 31,
    "name": "Court Force 01",
    "category": "Basketball Shoes",
    "price": 95,
    "badge": "New arrival",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 32,
    "name": "Jump Elite 02",
    "category": "Basketball Shoes",
    "price": 110,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 33,
    "name": "Hoop Master 03",
    "category": "Basketball Shoes",
    "price": 99,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 34,
    "name": "Sky Dunk 04",
    "category": "Basketball Shoes",
    "price": 115,
    "badge": "Popular",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 35,
    "name": "Fast Break 05",
    "category": "Basketball Shoes",
    "price": 105,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 36,
    "name": "Rim Runner 06",
    "category": "Basketball Shoes",
    "price": 92,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 37,
    "name": "Power Step 07",
    "category": "Basketball Shoes",
    "price": 118,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 38,
    "name": "Air Court 08",
    "category": "Basketball Shoes",
    "price": 108,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 39,
    "name": "Bounce Pro 09",
    "category": "Basketball Shoes",
    "price": 125,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 40,
    "name": "Final Quarter 10",
    "category": "Basketball Shoes",
    "price": 102,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable basketball shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 41,
    "name": "Match Control 01",
    "category": "Football Shoes",
    "price": 82,
    "badge": "New arrival",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 42,
    "name": "Goal Strike 02",
    "category": "Football Shoes",
    "price": 89,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 43,
    "name": "Speed Stud 03",
    "category": "Football Shoes",
    "price": 95,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 44,
    "name": "Pitch Pro 04",
    "category": "Football Shoes",
    "price": 78,
    "badge": "Popular",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 45,
    "name": "Power Touch 05",
    "category": "Football Shoes",
    "price": 99,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 46,
    "name": "Agility FG 06",
    "category": "Football Shoes",
    "price": 105,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 47,
    "name": "Club Trainer 07",
    "category": "Football Shoes",
    "price": 65,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 48,
    "name": "Elite Match 08",
    "category": "Football Shoes",
    "price": 120,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 49,
    "name": "Quick Finish 09",
    "category": "Football Shoes",
    "price": 92,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 50,
    "name": "Field Master 10",
    "category": "Football Shoes",
    "price": 110,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable football shoes designed for everyday confidence and dependable style."
  },
  {
    "id": 51,
    "name": "Trail Guard 01",
    "category": "Boots",
    "price": 115,
    "badge": "New arrival",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 52,
    "name": "Urban Boot 02",
    "category": "Boots",
    "price": 108,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 53,
    "name": "Leather Trek 03",
    "category": "Boots",
    "price": 125,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 54,
    "name": "Desert Hiker 04",
    "category": "Boots",
    "price": 98,
    "badge": "Popular",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 55,
    "name": "Rugged Step 05",
    "category": "Boots",
    "price": 119,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 56,
    "name": "Explorer Mid 06",
    "category": "Boots",
    "price": 105,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 57,
    "name": "Classic Work 07",
    "category": "Boots",
    "price": 112,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 58,
    "name": "Mountain Grip 08",
    "category": "Boots",
    "price": 135,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 59,
    "name": "All Weather 09",
    "category": "Boots",
    "price": 128,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  },
  {
    "id": 60,
    "name": "Adventure Pro 10",
    "category": "Boots",
    "price": 142,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "description": "Comfortable boots designed for everyday confidence and dependable style."
  }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`SOLESTYLE is running at http://localhost:${PORT}`);
});
