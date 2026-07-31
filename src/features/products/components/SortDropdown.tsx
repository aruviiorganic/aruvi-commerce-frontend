import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SortDropdown = () => {
  return (
    <div className="mb-8 flex justify-end">

      <Select>

        <SelectTrigger className="w-52">
          <SelectValue placeholder="Sort By" />
        </SelectTrigger>

        <SelectContent>

          <SelectItem value="newest">
            Newest
          </SelectItem>

          <SelectItem value="low">
            Price: Low to High
          </SelectItem>

          <SelectItem value="high">
            Price: High to Low
          </SelectItem>

        </SelectContent>

      </Select>

    </div>
  );
};

export default SortDropdown;