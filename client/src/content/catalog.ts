export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  model: string;
  material: string;
  color: string;
  sizes: string[];
  note: string;
};

export const products: Product[] = [
  {
    id: "kiln-overcoat",
    name: "Kiln Overcoat",
    category: "Outerwear",
    price: 680,
    description: "A generous, clean-lined coat with the weight to hold its shape and the ease to wear every day.",
    image: "/assets/images/kiln-overcoat.jpg",
    model: "/assets/models/kiln-overcoat.glb",
    material: "Italian double-face wool",
    color: "Kiln",
    sizes: ["XS", "S", "M", "L", "XL"],
    note: "Made in small runs",
  },
  {
    id: "strata-jacket",
    name: "Strata Field Jacket",
    category: "Outerwear",
    price: 420,
    description: "A crisp utility layer with soft structure, shaped pockets and a little room for movement.",
    image: "/assets/images/strata-jacket.jpg",
    model: "/assets/models/strata-jacket.glb",
    material: "Organic cotton canvas",
    color: "Ink",
    sizes: ["XS", "S", "M", "L", "XL"],
    note: "Garment washed",
  },
  {
    id: "loam-knit",
    name: "Loam Cable Knit",
    category: "Knitwear",
    price: 290,
    description: "A substantial hand-feel, a relaxed shoulder and a cable pattern that catches the light.",
    image: "/assets/images/loam-knit.jpg",
    model: "/assets/models/loam-knit.glb",
    material: "Traceable merino wool",
    color: "Oat",
    sizes: ["XS", "S", "M", "L", "XL"],
    note: "Spun in Yorkshire",
  },
  {
    id: "pleat-trouser",
    name: "Pleat Trouser",
    category: "Trousers",
    price: 360,
    description: "A long, fluid leg with a single forward pleat and a comfortable, considered rise.",
    image: "/assets/images/pleat-trouser.jpg",
    model: "/assets/models/pleat-trouser.glb",
    material: "Recycled wool blend",
    color: "Mushroom",
    sizes: ["XS", "S", "M", "L", "XL"],
    note: "Cut for movement",
  },
  {
    id: "vessel-bag",
    name: "Vessel Shoulder Bag",
    category: "Accessories",
    price: 390,
    description: "A soft-sided carryall, cut from supple leather and made to settle into your routine.",
    image: "/assets/images/vessel-bag.jpg",
    model: "/assets/models/vessel-bag.glb",
    material: "Vegetable-tanned leather",
    color: "Chestnut",
    sizes: ["ONE SIZE"],
    note: "Leather will patina",
  },
  {
    id: "pedestal-boot",
    name: "Pedestal Boot",
    category: "Footwear",
    price: 560,
    description: "A grounded Chelsea boot with a lifted sole, built to soften and improve with wear.",
    image: "/assets/images/pedestal-boot.jpg",
    model: "/assets/models/pedestal-boot.glb",
    material: "Full-grain leather",
    color: "Black",
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    note: "Made in Portugal",
  },
];

export const lookbook = [
  { image: "/assets/images/lookbook-01-alcove.jpg", title: "A quiet entrance", number: "01" },
  { image: "/assets/images/lookbook-02-stone.jpg", title: "Room to settle", number: "02" },
  { image: "/assets/images/lookbook-03-knit.jpg", title: "Soft structure", number: "03" },
  { image: "/assets/images/lookbook-04-walk.jpg", title: "In good light", number: "04" },
  { image: "/assets/images/lookbook-05-kiln.jpg", title: "The kiln edit", number: "05" },
];

export const craftImages = [
  { image: "/assets/images/craft-loom.jpg", alt: "Hands working a warm-toned loom" },
  { image: "/assets/images/craft-stitching.jpg", alt: "A maker hand-stitching rust-colored leather" },
  { image: "/assets/images/craft-yarn.jpg", alt: "Natural yarns in wool and terracotta tones" },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
