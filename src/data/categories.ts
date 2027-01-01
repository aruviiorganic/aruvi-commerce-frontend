import gheeImage from "@/assets/images/ghee.png";
import coconutOilImage from "@/assets/images/coconut_oil.png";
import groundnutOilImage from "@/assets/images/groundnut-oil-placeholder.svg";
import blackPepperImage from "@/assets/images/black-pepper-placeholder.svg";

export const categories = [
  {
    title: "Pure Cow Ghee",
    description: "Made fresh in small batches",
    image: gheeImage,
    color: "bg-yellow-50",
    category: "Ghee",
  },
  {
    title: "Coconut Oil",
    description: "Wood Pressed",
    image: coconutOilImage,
    color: "bg-green-50",
    category: "Coconut Oil",
  },
  {
    title: "Groundnut Oil",
    description: "Wood Pressed",
    image: groundnutOilImage,
    color: "bg-amber-50",
    category: "Groundnut Oil",
  },
  {
    title: "Whole Pepper",
    description: "Black Pepper",
    image: blackPepperImage,
    color: "bg-stone-100",
    category: "Spices",
  },
];
