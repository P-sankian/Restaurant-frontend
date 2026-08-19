export interface MenuIngredient {
  name: string;
  amount: string; 
}

export interface MenuItemMeta {
  date?: string;
  baker?: string;
  totalWeight?: string;
  calories?: string;
  allergens?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  
  image: string;
 
  gradientFrom: string;
  gradientTo: string;
  ingredients: MenuIngredient[];
  meta?: MenuItemMeta;
  
  badgeText?: string;
}

export const menuItems_burgers: MenuItem[] = [
  {
    id: "pistachio-puff",
    name: "Roasted Pistachio Cream Puff",
    description: "An elegant puff with silky pistachio butter and roasted Sicilian nuts",
    price: 15.5,
    image: "/burger-menu-1.png",
    gradientFrom: "#8a8f66",
    gradientTo: "#5f6247",
    badgeText: "Chef's Signature",
    ingredients: [
      { name: "Wheat Flour", amount: "45.0G" },
      { name: "French Butter", amount: "35.0G" },
      { name: "Dark Belgian Chocolate", amount: "45.0G" },
      { name: "Heavy Cream", amount: "45.0G" },
      { name: "Cane Sugar", amount: "35.0G" },
    ],
    meta: {
      date: "10/12/2026",
      baker: "Layla S.",
      totalWeight: "150.0G",
      calories: "420KCAL",
      allergens: "Dairy, Gluten, Soy.",
    },
  },
  {
    id: "double-smash",
    name: "Double Smash Cheeseburger",
    description: "Two smashed beef patties, aged cheddar and pickled onions on a toasted brioche",
    price: 12.0,
    image: "/burger-menu-2.png",
    gradientFrom: "#b3562c",
    gradientTo: "#6e2c1a",
    badgeText: "Best Seller",
    ingredients: [
      { name: "Beef Patty", amount: "120.0G" },
      { name: "Cheddar Cheese", amount: "30.0G" },
      { name: "Brioche Bun", amount: "70.0G" },
      { name: "Pickles", amount: "15.0G" },
    ],
    meta: { totalWeight: "260.0G", calories: "610KCAL", allergens: "Dairy, Gluten." },
  },
  {
    id: "crispy-tenders",
    name: "Buttermilk Crispy Tenders",
    description: "Hand-breaded chicken tenders, brined overnight, fried to order",
    price: 9.5,
    image: "/burger-menu-3.png",
    gradientFrom: "#c99a3a",
    gradientTo: "#7a4a17",
    ingredients: [
      { name: "Chicken Breast", amount: "150.0G" },
      { name: "Buttermilk", amount: "50.0ML" },
      { name: "Panko Crumb", amount: "40.0G" },
    ],
    meta: { totalWeight: "220.0G", calories: "480KCAL", allergens: "Gluten." },
  },
];


export const menuItems_pizzas: MenuItem[] = [
  {
    id: "truffle-margherita",
    name: "Truffle Margherita",
    description:
      "San Marzano tomatoes, fresh mozzarella, basil and delicate black truffle oil on a blistered crust",
    price: 16.5,
    image: "/pizza-menu-1.png",
    gradientFrom: "#d98b52",
    gradientTo: "#8f3f2d",
    badgeText: "Chef's Signature",
    ingredients: [
      { name: "Pizza Dough", amount: "180.0G" },
      { name: "San Marzano Tomato", amount: "90.0G" },
      { name: "Fresh Mozzarella", amount: "80.0G" },
      { name: "Fresh Basil", amount: "10.0G" },
      { name: "Black Truffle Oil", amount: "8.0ML" },
    ],
    meta: {
      date: "10/12/2026",
      baker: "Marco R.",
      totalWeight: "370.0G",
      calories: "720KCAL",
      allergens: "Dairy, Gluten.",
    },
  },
  {
    id: "spicy-pepperoni",
    name: "Spicy Pepperoni Pizza",
    description:
      "Crispy pepperoni, melted mozzarella and spicy Calabrian chili sauce over a rich tomato base",
    price: 14.0,
    image: "/pizza-menu-2.png",
    gradientFrom: "#e05235",
    gradientTo: "#8b1e24",
    badgeText: "Best Seller",
    ingredients: [
      { name: "Pizza Dough", amount: "180.0G" },
      { name: "Pepperoni", amount: "75.0G" },
      { name: "Mozzarella Cheese", amount: "90.0G" },
      { name: "Tomato Sauce", amount: "80.0G" },
      { name: "Calabrian Chili", amount: "12.0G" },
    ],
    meta: {
      totalWeight: "437.0G",
      calories: "840KCAL",
      allergens: "Dairy, Gluten.",
    },
  },
  {
    id: "roasted-mushroom",
    name: "Roasted Mushroom Pizza",
    description:
      "Roasted wild mushrooms, creamy mozzarella, caramelized onions and fresh thyme on a golden crust",
    price: 13.5,
    image: "/pizza-menu-3.png",
    gradientFrom: "#c49a62",
    gradientTo: "#6f5132",
    ingredients: [
      { name: "Pizza Dough", amount: "180.0G" },
      { name: "Wild Mushrooms", amount: "100.0G" },
      { name: "Mozzarella Cheese", amount: "85.0G" },
      { name: "Caramelized Onion", amount: "45.0G" },
      { name: "Fresh Thyme", amount: "8.0G" },
    ],
    meta: {
      totalWeight: "418.0G",
      calories: "690KCAL",
      allergens: "Dairy, Gluten.",
    },
  },
];