import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <section className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-green-900">Page not found</h1>
      <p className="mt-4 text-gray-600">
        The page you are looking for does not exist.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/">
          <Button className="rounded-full bg-green-700 px-8 hover:bg-green-800">
            Go Home
          </Button>
        </Link>
        <Link to="/shop">
          <Button variant="outline" className="rounded-full px-8">
            View Products
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
