import Container from "@/components/layout/Container";
import { motion } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  Sprout,
  Droplets,
  HeartHandshake,
  Truck,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Pure ingredients with no artificial additives.",
  },
  {
    icon: ShieldCheck,
    title: "Lab Tested",
    description: "Every batch is quality checked before reaching you.",
  },
  {
    icon: Sprout,
    title: "Farm Fresh",
    description: "Sourced directly from trusted farmers and beekeepers.",
  },
  {
    icon: Droplets,
    title: "Cold Pressed",
    description: "Traditional extraction preserves nutrients and aroma.",
  },
  {
    icon: HeartHandshake,
    title: "Made with Care",
    description: "Prepared using traditional methods for authentic taste.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Fresh products delivered safely to your doorstep.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#F8FBF6] py-24">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-green-700">
            Why Choose Aruvi
          </p>

          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            Nature's Goodness in Every Product
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Every Aruvi Organics product is crafted with authenticity,
            traditional methods, and uncompromising quality.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
                  <Icon className="h-8 w-8 text-green-700" />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="leading-7 text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;