export const MENU_SECTIONS = [
  {
    title: "Espresso & Filter",
    items: [
      {
        name: "Brass Cortado",
        description: "Double ristretto with equal parts velvety steamed milk",
        price: 4.5,
      },
      {
        name: "Single-Origin Pour Over",
        description: "Ethiopia Guji, washed — bergamot, white peach, honey",
        price: 5.25,
      },
      {
        name: "Oat Milk Flat White",
        description: "18g house espresso blend with micro-foamed barista oat milk",
        price: 5.5,
      },
    ],
  },
  {
    title: "Signature Cold & Tea",
    items: [
      {
        name: "18-Hour Cold Brew Tonic",
        description: "Chilled concentrate over botanical tonic and expressed orange peel",
        price: 5.75,
      },
      {
        name: "Ceremonial Matcha Latte",
        description: "First-harvest Uji matcha whisked to order with honey",
        price: 6.0,
      },
    ],
  },
  {
    title: "Bakery & Morning Pastry",
    items: [
      {
        name: "Brown Butter Cardamom Knot",
        description: "Hand-twisted brioche glazed with freshly cracked green cardamom",
        price: 4.75,
      },
      {
        name: "Dark Chocolate Rye Cookie",
        description: "Flaky sea salt, stone-ground rye, 70% dark chocolate",
        price: 3.95,
      },
    ],
  },
];

export const INITIAL_CART_ITEMS = [
  { name: "Brass Cortado", price: 4.5, qty: 1 },
  { name: "Brown Butter Cardamom Knot", price: 4.75, qty: 1 },
];

export const formatPrice = (amount) => `$${amount.toFixed(2)}`;
