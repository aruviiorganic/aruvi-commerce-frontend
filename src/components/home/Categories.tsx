import Container from "@/components/layout/Container";
import CategoryCard from "./CategoryCard";
import { categories } from "@/data/categories";
import AnimatedSection from "@/components/common/AnimatedSection";

const Categories = () => {
  return (
    <AnimatedSection>
      <section className="py-24">
        <Container>
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-gray-900">
              Shop by Category
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              Pure products, made with care. Order on WhatsApp.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.category}
                title={category.title}
                description={category.description}
                image={category.image}
                color={category.color}
                category={category.category}
              />
            ))}
          </div>
        </Container>
      </section>
    </AnimatedSection>
  );
};

export default Categories;