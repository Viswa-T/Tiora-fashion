/**
 * Tiora Product Catalog
 * 
 * Single source of truth for all curated fashion products.
 * Easily add new products by appending objects to the array below.
 * The website will automatically display them without any component modifications.
 * 
 * Fields:
 * - id: unique number
 * - name: descriptive product title
 * - category: "women" | "men"
 * - subcategory: "t-shirts" | "shirts" | "jackets" | "jeans" | "dresses" | "tops" | "trousers" | "skirts" | "ethnic" | "accessories"
 * - image: relative path in public/ or absolute URL
 * - amazonUrl: Amazon affiliate redirect URL
 */

const products = [
  {
    "id": 100,
    "name": "Pleated A-Line Mini Skirt",
    "category": "women",
    "subcategory": "skirts",
    "image": "/products-webp/women/women-001.webp",
    "price": "₹ 699",
    "amazonUrl": "https://link.amazon/B0cC4BY12"
  },
  {
    "id": 105,
    "name": "Relaxed Fit Casual Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-002.webp",
    "price": "₹ 479",
    "amazonUrl": "https://link.amazon/B043nwj8v"
  },
  {
    "id": 110,
    "name": "BodyCon dress",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-llp.webp",
    "price": "₹ 429",
    "amazonUrl": "https://link.amazon/B0hedjQ49"
  },
  {
    "id": 115,
    "name": "BodyCon dress",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-poi.webp",
    "price": "₹ 369",
    "amazonUrl": "https://link.amazon/B0hGDQ4eR"
  },
  {
    "id": 120,
    "name": "Backless dress",
    "category": "western",
    "subcategory": "skirts",
    "image": "/products-webp/women/uio.webp",
    "price": "₹ 336",
    "amazonUrl": "https://link.amazon/B0bqi5aMX"
  },
  {
    "id": 125,
    "name": "BodyCon dress",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-78.webp",
    "price": "₹ 455",
    "amazonUrl": "https://link.amazon/B01tNnUe0"
  },
  {
    "id": 130,
    "name": "BodyCon dress",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-lop.webp",
    "price": "₹ 430",
    "amazonUrl": "https://link.amazon/B04E06GRs"
  },
  {
    "id": 135,
    "name": "BodyCon dress",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-red.webp",
    "price": "₹ 899",
    "amazonUrl": "https://link.amazon/B05gHeep9"
  },
  {
    "id": 140,
    "name": "Relaxed Fit Casual Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-love.webp",
    "price": "₹ 336",
    "amazonUrl": "https://link.amazon/B0hB4kqev"
  },
  {
    "id": 145,
    "name": "Ribbed Knit Fitted T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-003.webp",
    "price": "₹ 349",
    "amazonUrl": "https://link.amazon/B06PvR4A5"
  },
  {
    "id": 150,
    "name": "Cropped Casual Denim Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-004.webp",
    "price": "₹ 999",
    "amazonUrl": "https://link.amazon/B09CN665V"
  },
  {
    "id": 155,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-ppp.webp",
    "price": "₹ 179",
    "amazonUrl": "https://link.amazon/B0gbX8WIj"
  },
  {
    "id": 160,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-oiu.webp",
    "price": "₹ 179",
    "amazonUrl": "https://link.amazon/B0dIvYMuZ"
  },
  {
    "id": 165,
    "name": "Sleeveless Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-sl.webp",
    "price": "₹ 279",
    "amazonUrl": "https://link.amazon/B0aakGKbv"
  },
  {
    "id": 166,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-r.webp",
    "price": "₹ 179",
    "amazonUrl": "https://link.amazon/B09mJpZwC"
  },
  {
    "id": 169 ,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-lpi.webp",
    "price": "₹ 179",
    "amazonUrl": "https://link.amazon/B0iPkAUZy"
  },
  {
    "id": 170,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-bow.webp",
    "price": "₹ 179",
    "amazonUrl": "https://link.amazon/B0iayEtLi"
  },
  {
    "id": 168,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-per.webp",
    "price": "₹ 199",
    "amazonUrl": "https://link.amazon/B07kdiAjN"
  },
  {
    "id": 172,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-box.webp",
    "price": "₹ 230",
    "amazonUrl": "https://link.amazon/B0j55Za9H"
  },
  {
    "id": 171,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-yell.webp",
    "price": "₹ 199",
    "amazonUrl": "https://link.amazon/B07LfwuLe"
  },
  {
    "id": 167,
    "name": "Short Kurthi",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-sleev.webp",
    "price": "₹ 179",
    "amazonUrl": "https://link.amazon/B06dwBiKr"
  },
  {
    "id": 174,
    "name": "Party wear",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-off.webp",
    "price": "₹ 409",
    "amazonUrl": "https://link.amazon/B0advtuIt"
  },
  {
    "id": 175,
    "name": "Party wear",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-pip.webp",
    "price": "₹ 421",
    "amazonUrl": "https://link.amazon/B0f50kv8u"
  },
  {
    "id": 180,
    "name": "Party wear",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-kut.webp",
    "price": "₹ 999",
    "amazonUrl": "https://link.amazon/B0aqVk20z"
  },
  {
    "id": 185,
    "name": "Bodycon Fit",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/women-full.webp",
    "price": "₹ 409",
    "amazonUrl": "https://link.amazon/B0dHCaael"
  },
  {
    "id": 190,
    "name": "Casual Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-top.webp",
    "price": "₹ 249",
    "amazonUrl": "https://link.amazon/B0dUxWMnb"
  },
  {
    "id": 195,
    "name": "Bodycon Fit",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/womwn-dot.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B0a7jdWlg"
  },
  {
    "id": 200,
    "name": "Casual Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-one.webp",
    "price": "₹ 309",
    "amazonUrl": "https://link.amazon/B0htINXHU"
  },
  {
    "id": 205,
    "name": "Casual Top",
    "category": "women",
    "subcategory": "western",
    "image": "/products-webp/women/womwn-red.webp",
    "price": "₹ 350",
    "amazonUrl": "https://link.amazon/B0amkXBTO"
  },
  {
    "id": 210,
    "name": "Cropped Casual Denim Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-005.webp",
    "price": "₹ 899",
    "amazonUrl": "https://link.amazon/B04RkW6lC"
  },
  {
    "id": 215,
    "name": "Lightweight Casual Linen Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-006.webp",
    "price": "₹ 849",
    "amazonUrl": "https://link.amazon/B08FEeKot"
  },
  {
    "id": 220,
    "name": "Pleated A-Line Midi Skirt",
    "category": "women",
    "subcategory": "skirts",
    "image": "/products-webp/women/women-007.webp",
    "price": "₹ 729",
    "amazonUrl": "https://link.amazon/B07sWwMHl"
  },
  {
    "id": 225,
    "name": "Embroidered Flared Midi Skirt",
    "category": "women",
    "subcategory": "skirts",
    "image": "/products-webp/women/women-008.webp",
    "price": "₹ 899",
    "amazonUrl": "https://link.amazon/B0dtrFQzX"
  },
  {
    "id": 230,
    "name": "Cropped Utility Casual Skirt",
    "category": "women",
    "subcategory": "skirts",
    "image": "/products-webp/women/women-009.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B0i5LVDgu"
  },
  {
    "id": 235,
    "name": "Minimalist Structured Mini Skirt",
    "category": "women",
    "subcategory": "skirts",
    "image": "/products-webp/women/women-010.webp",
    "price": "₹ 799",
    "amazonUrl": "https://link.amazon/B04Qyyngw"
  },
  {
    "id": 240,
    "name": "Boxy Striped Cotton Jeans",
    "category": "women",
    "subcategory": "jeans",
    "image": "/products-webp/women/women-011.webp",
    "price": "₹ 729",
    "amazonUrl": "https://link.amazon/B0hDsVZI3"
  },
  {
    "id": 245,
    "name": "High-Waist Relaxed Fit Jeans",
    "category": "women",
    "subcategory": "jeans",
    "image": "/products-webp/women/women-012.webp",
    "price": "₹ 749",
    "amazonUrl": "https://link.amazon/B024MGpJd"
  },
  {
    "id": 250,
    "name": "Relaxed Fit Casual Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-013.webp",
    "price": "₹ 749",
    "amazonUrl": "https://link.amazon/B02erTHba"
  },
  {
    "id": 255,
    "name": "Chunky Knit Oversized Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-014.webp",
    "price": "₹ 824",
    "amazonUrl": "https://link.amazon/B0aT2bYhc"
  },
  {
    "id": 260,
    "name": "Boho Chiffon Printed Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-015.webp",
    "price": "₹ 749",
    "amazonUrl": "https://link.amazon/B04vSaV34"
  },
  {
    "id": 265,
    "name": "Casual Denim Oversized Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-016.webp",
    "price": "₹ 864",
    "amazonUrl": "https://link.amazon/B04ybRA0e"
  },
  {
    "id": 270,
    "name": "Relaxed Fit Graphic T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-017.webp",
    "price": "₹ 349",
    "amazonUrl": "https://link.amazon/B04vhdBzx"
  },
  {
    "id": 275,
    "name": "Oversized Casual Cotton T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-018.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B034KKG2V"
  },
  {
    "id": 280,
    "name": "Vintage Wash Fitted T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-019.webp",
    "price": "₹ 949",
    "amazonUrl": "https://link.amazon/B06Gh27Gq"
  },
  {
    "id": 285,
    "name": "Cropped Ribbed Everyday T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-020.webp",
    "price": "₹ 1,199",
    "amazonUrl": "https://link.amazon/B0eX7bwoZ"
  },
  {
    "id": 290,
    "name": "Classic Oversized Streetwear T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-021.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B02rwxNOe"
  },
  {
    "id": 295,
    "name": "Minimal Casual Crew Neck T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-022.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B05aTtIE8"
  },
  {
    "id": 300,
    "name": "Relaxed Drop-Shoulder T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-023.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B0ic5bLnn"
  },
  {
    "id": 305,
    "name": "Relaxed Fit Cotton Graphic T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-024.webp",
    "price": "₹ 260",
    "amazonUrl": "https://link.amazon/B0gVNBpwc"
  },
  {
    "id": 310,
    "name": "High-Waist Wide-Leg Denim Jeans",
    "category": "women",
    "subcategory": "jeans",
    "image": "/products-webp/women/women-025.webp",
    "price": "₹ 645",
    "amazonUrl": "https://link.amazon/B085B7LtN"
  },
  {
    "id": 315,
    "name": "Relaxed Straight Fit Washed Jeans",
    "category": "women",
    "subcategory": "jeans",
    "image": "/products-webp/women/women-026.webp",
    "price": "₹ 640",
    "amazonUrl": "https://link.amazon/B0guNAN29"
  },
  {
    "id": 320,
    "name": "Oversized Relaxed Fit Casual Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-027.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B05IfbsGf"
  },
    {
    "id": 325,
    "name": "Classic Striped Cotton Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-028.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B093Ug24M"
  },
  {
    "id": 330,
    "name": "Relaxed Button-Down Casual Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-029.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B04TltwTW"
  },
  {
    "id": 335,
    "name": "Cropped Oversized Everyday Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-030.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B0gf18dU2"
  },
  {
    "id": 340,
    "name": "Floral Print Relaxed Fit Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-031.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B02TSmjLr"
  },
  {
    "id": 345,
    "name": "Minimal Linen Blend Casual Shirt",
    "category": "women",
    "subcategory": "shirts",
    "image": "/products-webp/women/women-032.webp",
    "price": "₹ 479",
    "amazonUrl": "https://link.amazon/B0ertbnIF"
  },
  {
    "id": 350,
    "name": "Ribbed Fitted Casual Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-033.webp",
    "price": "₹ 448",
    "amazonUrl": "https://link.amazon/B02qVFn0r"
  },
  {
    "id": 355,
    "name": "Cropped Textured Everyday Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-034.webp",
    "price": "₹ 448",
    "amazonUrl": "https://link.amazon/B0dvcE7Qb"
  },
  {
    "id": 360,
    "name": "Relaxed Straight Fit Casual Pants",
    "category": "women",
    "subcategory": "pants",
    "image": "/products-webp/women/women-035.webp",
    "price": "₹ 999",
    "amazonUrl": "https://link.amazon/B0ebcPBd0"
  },
  {
    "id": 365,
    "name": "Relaxed Straight Fit Casual Pants",
    "category": "women",
    "subcategory": "pants",
    "image": "/products-webp/women/women-036.webp",
    "price": "₹ 999",
    "amazonUrl": "https://link.amazon/B05P6IAsg"
  },
  {
    "id": 370,
    "name": "Relaxed Straight Fit Casual Pants",
    "category": "women",
    "subcategory": "pants",
    "image": "/products-webp/women/women-037.webp",
    "price": "₹ 739",
    "amazonUrl": "https://link.amazon/B0jhqnK4O"
  },
  {
    "id": 375,
    "name": "Relaxed Straight Fit Casual Pants",
    "category": "women",
    "subcategory": "pants",
    "image": "/products-webp/women/women-038.webp",
    "price": "₹ 689",
    "amazonUrl": "https://link.amazon/B07bUjS55"
  },
  {
    "id": 380,
    "name": "Minimal Ribbed Crop Top",
    "category": "women",
    "subcategory": "tops",
    "image": "/products-webp/women/women-039.webp",
    "price": "₹ 698",
    "amazonUrl": "https://link.amazon/B0bjn2v1n"
  },
  {
    "id": 385,
    "name": "Oversized Vintage Wash T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-040.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B048LIZib"
  },
  {
    "id": 390,
    "name": "Classic Oversized Cotton T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-050.webp",
    "price": "₹ 1,099",
    "amazonUrl": "https://link.amazon/B08inkb27"
  },
  {
    "id": 395,
    "name": "Cropped Ribbed Casual T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-051.webp",
    "price": "₹ 389",
    "amazonUrl": "https://link.amazon/B0j6m5Zrk"
  },
  {
    "id": 400,
    "name": "Relaxed Graphic Streetwear T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-052.webp",
    "price": "₹ 349",
    "amazonUrl": "https://link.amazon/B0cnerl0T"
  },
  {
    "id": 405,
    "name": "Slim Fit Everyday Cotton T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-053.webp",
    "price": "₹ 299",
    "amazonUrl": "https://link.amazon/B0fa5Ntpu"
  },
  {
    "id": 410,
    "name": "Boxy Fit Minimal Crew Neck T-Shirt",
    "category": "women",
    "subcategory": "t-shirts",
    "image": "/products-webp/women/women-054.webp",
    "price": "₹ 279",
    "amazonUrl": "https://link.amazon/B07rsKAtu"
  },
  {
    "id": 415,
    "name": "Elegant Ribbed Fitted Top",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-055.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B09n5Zyl6"
  },
  {
    "id": 420,
    "name": "Cropped Textured Casual Top",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-056.webp",
    "price": "₹ 399",
    "amazonUrl": "https://link.amazon/B0d66tuls"
  },
  {
    "id": 425,
    "name": "Relaxed Fit Printed Top",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-057.webp",
    "price": "₹ 949",
    "amazonUrl": "https://link.amazon/B07VygcIp"
  },
  {
    "id": 430,
    "name": "Minimalist Sleeveless Casual Top",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-058.webp",
    "price": "₹ 499",
    "amazonUrl": "https://link.amazon/B09Wp73II"
  },
  {
    "id": 435,
    "name": "Ribbed Fitted Everyday Top",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-059.webp",
    "price": "₹ 299",
    "amazonUrl": "https://link.amazon/B0dU9oZ35"
  },
  {
    "id": 440,
    "name": "Cropped Textured Casual Top",
    "category": "women",
    "subcategory": "kurthi",
    "image": "/products-webp/women/women-060.webp",
    "price": "₹ 299",
    "amazonUrl": "https://link.amazon/B07GmaTBA"
  },
  {
    "id": 445,
    "name": "Cropped Utility Denim Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-062.webp",
    "price": "₹ 1,499",
    "amazonUrl": "https://link.amazon/B0iBis7wZ"
  },
  {
    "id": 450,
    "name": "Oversized Washed Denim Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-063.webp",
    "price": "₹ 525",
    "amazonUrl": "https://link.amazon/B06W0UFm8"
  },
  {
    "id": 455,
    "name": "Classic Relaxed Fit Casual Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-064.webp",
    "price": "₹ 1,599",
    "amazonUrl": "https://link.amazon/B0g4myBM0"
  },
  {
    "id": 460,
    "name": "Minimal Quilted Casual Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-065.webp",
    "price": "₹ 525",
    "amazonUrl": "https://link.amazon/B0gSmjhaq"
  },
  {
    "id": 465,
    "name": "Vintage Cropped Casual Jacket",
    "category": "women",
    "subcategory": "jackets",
    "image": "/products-webp/women/women-066.webp",
    "price": "₹ 519",
    "amazonUrl": "https://link.amazon/B00oNXDy3"
  },















{
  "id": 600,
  "name": "Red Striped Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-000.webp",
  "price": "₹ 398",
  "amazonUrl": "https://link.amazon/B0fJQPfzf"
},
{
  "id": 601,
  "name": "Tan Striped Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-9899.webp",
  "price": "₹ 398",
  "amazonUrl": "https://link.amazon/B01A99fn9"
},
{
  "id": 605,
  "name": "Relaxed Fit Denim Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-003.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B024tyEds"
},
{
  "id": 610,
  "name": "Black Striped Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-exp.webp",
  "price": "₹ 577",
  "amazonUrl": "https://link.amazon/B04fJuFg4"
},
{
  "id": 611,
  "name": "Blue Striped Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-0004.webp",
  "price": "₹ 398",
  "amazonUrl": "https://link.amazon/B06kNPhkh"
},
{
  "id": 612,
  "name": "Party Wear Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-600.webp",
  "price": "₹ 449",
  "amazonUrl": "https://link.amazon/B01EsLcS3"
},
{
  "id": 613,
  "name": "Pink Starboy Style",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-pink.webp",
  "price": "₹ 479",
  "amazonUrl": "https://link.amazon/B0gFce6Mt"
},
{
  "id": 614,
  "name": "Green checked Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-878.webp",
  "price": "₹ 460",
  "amazonUrl": "https://link.amazon/B0d1wl2qE"
},
{
  "id": 615,
  "name": "Brown checked Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-bro.webp",
  "price": "₹ 460",
  "amazonUrl": "https://link.amazon/B0bNrvDMf"
},
{
  "id": 616,
  "name": "Pink Striped Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-pin.webp",
  "price": "₹ 460",
  "amazonUrl": "https://link.amazon/B0a5URCa4"
},
{
  "id": 617,
  "name": "Green checked Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-che.webp",
  "price": "₹ 460",
  "amazonUrl": "https://link.amazon/B02A4fGXB"
},
{
  "id": 618,
  "name": "Tan Striped Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-300.webp",
  "price": "₹ 498",
  "amazonUrl": "https://link.amazon/B0iIrEICn"
},
{
  "id": 619,
  "name": "Cotton Linen Blend Casual Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-01.webp",
  "price": "₹ 398",
  "amazonUrl": "https://link.amazon/B0gOFHldc"
},
{
  "id": 620,
  "name": "Striped Resort Camp Collar Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-bla.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B02rNw8Lx"
},
{
  "id": 621,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-t.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B03Rm9geD"
},
{
  "id": 622,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-papi.webp",
  "price": "₹ 479",
  "amazonUrl": "https://link.amazon/B03c07GoW"
},
{
  "id": 623,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-oli.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B02y4V20u"
},
{
  "id": 624,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-sky.webp",
  "price": "₹ 448",
  "amazonUrl": "https://link.amazon/B07Jexp0D"
},
{
  "id": 625,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-soul.webp",
  "price": "₹ 371",
  "amazonUrl": "https://link.amazon/B04GSjAbw"
},
{
  "id": 626,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-yell.webp",
  "price": "₹ 448",
  "amazonUrl": "https://link.amazon/B05meAsYN"
},
{
  "id": 627,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-uni.webp",
  "price": "₹ 299",
  "amazonUrl": "https://link.amazon/B0iQs1dmO"
},
{
  "id": 628,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-dis.webp",
  "price": "₹ 489",
  "amazonUrl": "https://link.amazon/B0fXMKiJp"
},
{
  "id": 629,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-oo.webp",
  "price": "₹ 299",
  "amazonUrl": "https://link.amazon/B07laX40j"
},
{
  "id": 630,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-spa.webp",
  "price": "₹ 269",
  "amazonUrl": "https://link.amazon/B03ZIilqM"
},
{
  "id": 632,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-ja.webp",
  "price": "₹ 388",
  "amazonUrl": "https://link.amazon/B0aZn8dRs"
},
{
  "id": 633,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-roar.webp",
  "price": "₹ 269",
  "amazonUrl": "https://link.amazon/B09fPnkcz"
},
{
  "id": 634,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-ska.webp",
  "price": "₹ 339",
  "amazonUrl": "https://link.amazon/B01GeCY0i"
},
{
  "id": 635,
  "name": "UNISEX-T shirt",
  "category": "both",
  "subcategory": "t-shirts",
  "image": "/products-webp/men/men-redd.webp",
  "price": "₹ 339",
  "amazonUrl": "https://link.amazon/B0bOi6Fui"
},
{
  "id": 641,
  "name": "Minimal Casual Overshirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-0004 .webp",
  "price": "₹ 678",
  "amazonUrl": "https://link.amazon/B09djlznJ"
},
{
  "id": 642,
  "name": "Slim Fit Everyday Casual Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-9090.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B0gFNZqGf"
},
{
  "id": 643,
  "name": "Acid Wash Streetwear Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-blue.webp",
  "price": "₹ 454",
  "amazonUrl": "https://link.amazon/B0agQaYMH"
},
{
  "id": 644,
  "name": "Casual Utility Pocket Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-red.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B06ePRVCP"
},
{
  "id": 645,
  "name": "Vintage Oversized Washed Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-009.webp",
  "price": "₹ 437",
  "amazonUrl": "https://link.amazon/B04jBusx0"
},
{
  "id": 650,
  "name": "Embroidered Casual Cotton Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-008.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B02ADWVge"
},
{
  "id": 655,
  "name": "Casual Suede Style Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-013.webp",
  "price": "₹ 449",
  "amazonUrl": "https://link.amazon/B0epXwUlz"
},
{
  "id": 660,
  "name": "Casual Oversized Boxy Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-001.webp",
  "price": "₹ 999",
  "amazonUrl": "https://link.amazon/B0g2COGjL"
},
{
  "id": 665,
  "name": "Heavyweight Graphic Drop-Shoulder Tee",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-002.webp",
  "price": "₹ 1,599",
  "amazonUrl": "https://link.amazon/B06OU65QK"
},
{
  "id": 670,
  "name": "Relaxed Straight Fit Washed Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-004.webp",
  "price": "₹ 899",
  "amazonUrl": "https://link.amazon/B0cWBYNcJ"
},
{
  "id": 675,
  "name": "Classic Corduroy Textured Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-003.webp",
  "price": "₹ 999",
  "amazonUrl": "https://link.amazon/B006sWGt2"
},
{
  "id": 680,
  "name": "Textured Knit Casual Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-005.webp",
  "price": "₹ 944",
  "amazonUrl": "https://link.amazon/B01amNbhl"
},
{
  "id": 685,
  "name": "Relaxed Wide-Fit Casual Shirt",
  "category": "men",
  "subcategory": "shirts",
  "image": "/products-webp/men/men-006.webp",
  "price": "₹ 1,299",
  "amazonUrl": "https://link.amazon/B0bZStJak"
},
{
  "id": 690,
  "name": "Classic Textured Slim Fit Polo",
  "category": "men",
  "subcategory": "polo t-shirts",
  "image": "/products-webp/men/men-019.webp",
  "price": "₹ 499",
  "amazonUrl": "https://link.amazon/B0e84hFbL"
},
{
  "id": 695,
  "name": "Premium Cotton Casual Polo",
  "category": "men",
  "subcategory": "polo t-shirts",
  "image": "/products-webp/men/men-020.webp",
  "price": "₹ 298",
  "amazonUrl": "https://link.amazon/B053xVLUm"
},
{
  "id": 700,
  "name": "Relaxed Fit Contrast Polo Tee",
  "category": "men",
  "subcategory": "polo t-shirts",
  "image": "/products-webp/men/men-021.webp",
  "price": "₹ 229",
  "amazonUrl": "https://link.amazon/B02xYA4dw"
},
{
  "id": 705,
  "name": "Minimal Ribbed Collar Polo",
  "category": "men",
  "subcategory": "polo t-shirts",
  "image": "/products-webp/men/men-022.webp",
  "price": "₹ 284",
  "amazonUrl": "https://link.amazon/B0jcuF5Xq"
},
{
  "id": 710,
  "name": "Classic Striped Casual Polo",
  "category": "men",
  "subcategory": "polo t-shirts",
  "image": "/products-webp/men/men-023.webp",
  "price": "₹ 286",
  "amazonUrl": "https://link.amazon/B081Oi40g"
},
{
  "id": 715,
  "name": "Relaxed Straight Fit Washed Jeans",
  "category": "men",
  "subcategory": "jeans",
  "image": "/products-webp/men/men-024.webp",
  "price": "₹ 769",
  "amazonUrl": "https://link.amazon/B09ee54uS"
},
{
  "id": 720,
  "name": "Classic Slim Fit Stretch Jeans",
  "category": "men",
  "subcategory": "jeans",
  "image": "/products-webp/men/men-025.webp",
  "price": "₹ 749",
  "amazonUrl": "https://link.amazon/B02327Ue1"
},
{
  "id": 725,
  "name": "Loose Fit Vintage Wash Jeans",
  "category": "men",
  "subcategory": "jeans",
  "image": "/products-webp/men/men-026.webp",
  "price": "₹ 439",
  "amazonUrl": "https://link.amazon/B08EY4h1Y"
},
{
  "id": 730,
  "name": "Straight Leg Classic Denim Jeans",
  "category": "men",
  "subcategory": "jeans",
  "image": "/products-webp/men/men-027.webp",
  "price": "₹ 439",
  "amazonUrl": "https://link.amazon/B01v4PTak"
},
{
  "id": 735,
  "name": "Wide-Leg Korean Fit Trousers",
  "category": "men",
  "subcategory": "korean trouser",
  "image": "/products-webp/men/men-028.webp",
  "price": "₹ 599",
  "amazonUrl": "https://link.amazon/B0he8orLq"
},
{
  "id": 740,
  "name": "Relaxed Korean Style Trousers",
  "category": "men",
  "subcategory": "korean trouser",
  "image": "/products-webp/men/men-029.webp",
  "price": "₹ 486",
  "amazonUrl": "https://link.amazon/B0hGN9jYL"
},
{
  "id": 745,
  "name": "Pleated Wide-Leg Korean Trousers",
  "category": "men",
  "subcategory": "korean trouser",
  "image": "/products-webp/men/men-030.webp",
  "price": "₹ 486",
  "amazonUrl": "https://link.amazon/B03mqvxJm"
},
{
  "id": 750,
  "name": "Straight Fit Korean Casual Trousers",
  "category": "men",
  "subcategory": "korean trouser",
  "image": "/products-webp/men/men-030.webp",
  "price": "₹ 599",
  "amazonUrl": "https://link.amazon/B05CY3LEy"
},
{
  "id": 755,
  "name": "Relaxed Wide Fit Korean Trousers",
  "category": "men",
  "subcategory": "korean trouser",
  "image": "/products-webp/men/men-032.webp",
  "price": "₹ 599",
  "amazonUrl": "https://link.amazon/B08nQsjh3"
},
{
  "id": 760,
  "name": "Minimal Straight Fit Korean Trousers",
  "category": "men",
  "subcategory": "korean trouser",
  "image": "/products-webp/men/men-033.webp",
  "price": "₹ 498",
  "amazonUrl": "https://link.amazon/B0ffoYRh7"
},
{
  "id": 765,
  "name": "Classic Relaxed Fit Denim Jeans",
  "category": "men",
  "subcategory": "jeans",
  "image": "/products-webp/men/men-034.webp",
  "price": "₹ 419",
  "amazonUrl": "https://link.amazon/B0c5EeFuP"
},
{
  "id": 770,
  "name": "Classic Casual Bomber Jacket",
  "category": "men",
  "subcategory": "jackets",
  "image": "/products-webp/men/men-035.webp",
  "price": "₹ 599",
  "amazonUrl": "https://link.amazon/B05kCS18r"
},
{
  "id": 775,
  "name": "Oversized Graphic Cotton T-Shirt",
  "category": "men",
  "subcategory": "T-shirts",
  "image": "/products-webp/men/men-036.webp",
  "price": "₹ 299",
  "amazonUrl": "https://link.amazon/B0eXNaUrR"
},
{
  "id": 779,
  "name": "Minimal Streetwear Casual Sneakers",
  "category": "men",
  "subcategory": "shoes",
  "image": "/products-webp/men/men-sho.webp",
  "price": "₹ 510",
  "amazonUrl": "https://link.amazon/B00zbK4lu"
},
{
  "id": 780,
  "name": "Minimal Streetwear Casual Sneakers",
  "category": "men",
  "subcategory": "shoes",
  "image": "/products-webp/men/men-037.webp",
  "price": "₹ 694",
  "amazonUrl": "https://link.amazon/B05J54XEw"
},
{
  "id": 785,
  "name": "Classic Low-Top Casual Sneakers",
  "category": "men",
  "subcategory": "shoes",
  "image": "/products-webp/men/men-038.webp",
  "price": "₹ 3,370",
  "amazonUrl": "https://link.amazon/B0fXgs2g4"
},
{
  "id": 790,
  "name": "Everyday Lightweight Casual Shoes",
  "category": "men",
  "subcategory": "shoes",
  "image": "/products-webp/men/men-039.webp",
  "price": "₹ 1,299",
  "amazonUrl": "https://link.amazon/B09d5FK0Q"
},
{
  "id": 795,
  "name": "Classic Minimal Analog Watch",
  "category": "men",
  "subcategory": "watch",
  "image": "/products-webp/men/men-040.webp",
  "price": "₹ 3,995",
  "amazonUrl": "https://link.amazon/B0d5iahZb"
},
{
  "id": 800,
  "name": "Minimalist Stainless Steel Watch",
  "category": "men",
  "subcategory": "watch",
  "image": "/products-webp/men/men-041.webp",
  "price": "₹ 1,893",
  "amazonUrl": "https://link.amazon/B04EbcTkU"
},
{
  "id": 805,
  "name": "Classic Polarized Frame Sunglasses",
  "category": "men",
  "subcategory": "coolers",
  "image": "/products-webp/men/men-042.webp",
  "price": "₹ 409",
  "amazonUrl": "https://link.amazon/B04fby0Wg"
}

];

export default products;