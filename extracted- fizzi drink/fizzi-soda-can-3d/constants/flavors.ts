/** Matches `SodaCan` label / texture keys */
export type CanFlavor =
  | "lemonLime"
  | "grape"
  | "blackCherry"
  | "strawberryLemonade"
  | "watermelon";

export type FlavorEntry = {
  flavor: CanFlavor;
  color: string;
  name: string;
};

/** Used by carousel / UI to sync label colors with `SodaCan` flavor keys */
export const FLAVORS: FlavorEntry[] = [
  { flavor: "blackCherry", color: "#710523", name: "Black Cherry" },
  { flavor: "grape", color: "#572981", name: "Grape Goodness" },
  { flavor: "lemonLime", color: "#164405", name: "Lemon Lime" },
  {
    flavor: "strawberryLemonade",
    color: "#690B3D",
    name: "Strawberry Lemonade",
  },
  { flavor: "watermelon", color: "#4B7002", name: "Watermelon Crush" },
];
