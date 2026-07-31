import { Button } from "@/components/ui/button";

const categories = [
  "All",
  "Ghee",
  "Honey",
  "Coconut Oil",
  "Groundnut Oil",
];

interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

const CategoryFilter = ({
  selected,
  onSelect,
}: Props) => {
  return (
    <div className="mb-8 flex flex-wrap justify-center gap-3">
      {categories.map((category) => (
        <Button
          key={category}
          variant={
            selected === category
              ? "default"
              : "outline"
          }
          className="rounded-full"
          onClick={() => onSelect(category)}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;