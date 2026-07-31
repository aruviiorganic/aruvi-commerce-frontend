import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="relative mx-auto mb-8 max-w-xl">
      <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

      <Input
        value={value}
        placeholder="Search products..."
        onChange={(e) => onChange(e.target.value)}
        className="pl-12"
      />
    </div>
  );
};

export default SearchBar;