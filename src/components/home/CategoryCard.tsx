import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type CategoryCardProps = {
  title: string;
  description: string;
  image: string;
  color: string;
  category: string;
};

const CategoryCard = ({
  title,
  description,
  image,
  color,
  category,
}: CategoryCardProps) => {
  return (
    <Link to={`/shop?category=${encodeURIComponent(category)}`}>
      <div
        className={`group cursor-pointer overflow-hidden rounded-3xl ${color} p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
      >
        <img
          src={image}
          alt={`${title} - Aruvi Organics`}
          loading="lazy"
          width={400}
          height={400}
          className="mx-auto h-52 object-contain transition-transform duration-300 group-hover:scale-110"
        />

        <h3 className="mt-6 text-center text-2xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-2 text-center text-gray-600">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 font-semibold text-green-700">
          View Products
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;