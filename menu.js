/* =========================================================
   MENU DATA  —  this is the only file you need to edit.
   ---------------------------------------------------------
   SHOP:  your shop's name and contact details.
   MENU:  one entry per product card.
          name     – product name shown on the card
          category – used for the filter buttons at the top
          image    – path to a photo in the images/ folder,
                     or "" to show a plain placeholder
          note     – optional short line under the name ("" for none)
          flavors  – the flavors the store carries
   To add a product, copy one { ... } block, paste it, and edit it.
   To add a flavor, add "Flavor name" inside its flavors list.
   ========================================================= */

const SHOP = {
  name: "Playa Smoke Shop",
  tagline: "Our in-store menu. Ask at the counter for anything you don't see.",
  address: "",            // e.g. "123 Main St, Los Angeles, CA 90000" — leave "" to hide
  hours: "",              // e.g. "Mon–Sun · 9 AM – 11 PM" — leave "" to hide
  phone: "",              // e.g. "(310) 000-0000" — leave "" to hide
  instagram: "",          // e.g. "playasmokeshop" — leave "" to hide
  ageGate: true           // true shows the 21+ check on entry; false turns it off
};

/* Flavors below are a starting list from each brand's lineup.
   Remove any the shop doesn't carry and add any that are missing. */
const MENU = [
  {
    name: "Foger Pods",
    category: "Foger",
    image: "images/foger-pods.jpg",
    note: "Switch Pro pods · 30K puffs",
    flavors: ["Blue Razz Ice", "Watermelon Ice", "Strawberry Banana", "Pink Lemonade", "Sour Apple Ice", "Miami Mint", "Cool Mint", "Strawberry Kiwi", "Kiwi Dragon Berry", "Juicy Peach Ice", "Pineapple Coconut", "Clear"]
  },
  {
    name: "Geek Bar Pulse",
    category: "Geek Bar",
    image: "images/geek-bar-pulse.jpg",
    note: "15K puffs",
    flavors: ["Blue Razz Ice", "Watermelon Ice", "Miami Mint", "Sour Apple Ice", "Strawberry Banana", "Mexico Mango", "Juicy Peach Ice", "Black Cherry", "Pink Lemonade", "Fcuking Fab", "Frozen Strawberry", "Tobacco"]
  },
  {
    name: "Geek Bar Pulse X",
    category: "Geek Bar",
    image: "images/geek-bar-pulse-x.jpg",
    note: "25K puffs",
    flavors: ["Blue Razz Ice", "Watermelon Ice", "Miami Mint", "Cool Mint", "Sour Apple Ice", "Strawberry Kiwi Ice", "Sour Mango Pineapple", "Grape Slush", "Lime Berry Orange", "Blackberry Blueberry", "Strawberry Watermelon", "Pink & Blue"]
  },
  {
    name: "Flum Mello",
    category: "Flum",
    image: "images/flum-mello.jpg",
    note: "20K puffs",
    flavors: ["Blue Razz Icy", "Watermelon Icy", "Sour Apple Icy", "Peach Icy", "Frozen Watermelon", "Strawberry Blast", "Watermelon Peach Lime", "Miami Mint", "Cool Mint", "Clear", "Tobacco"]
  },
  {
    name: "Flum Mello Pro",
    category: "Flum",
    image: "images/flum-mello-pro.jpg",
    note: "Float Mello Pro · 50K puffs",
    flavors: ["Blue Razz Icy", "Peach Icy", "Sour Apple Icy", "Sour Mango Pineapple", "Strawberry Splash", "Strawmelon", "Watermelon Peach Lime", "Cool Mint", "Clear"]
  }
];
