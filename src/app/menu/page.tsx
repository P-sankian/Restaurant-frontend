"use client";

import MenuCarousel, { type MenuGroup } from "@/components/MenuCarousel";
import { menuItems_burgers, menuItems_pizzas } from "@/lib/mock_data";

// To add another menu later: just push another { id, items } entry here.
const menus: MenuGroup[] = [
  { id: "burgers", items: menuItems_burgers },
  { id: "pizzas", items: menuItems_pizzas },
];

export default function MenuPage() {
  return <MenuCarousel menus={menus} />;
}