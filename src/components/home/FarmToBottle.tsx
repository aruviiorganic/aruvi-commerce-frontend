import Container from "@/components/layout/Container";
import { motion } from "framer-motion";
import {
  Trees,
  Wheat,
  CookingPot,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";

const steps = [
  {
    icon: Trees,
    title: "Farm",
    description: "Sourced from trusted farmers and beekeepers.",
  },
  {
    icon: Wheat,
    title: "Harvest",
    description: "Collected fresh at the right stage for maximum quality.",
  },
  {
    icon: CookingPot,
    title: "Traditional Processing",
    description: "Prepared using time-tested methods to preserve nutrition.",
  },
  {
    icon: ShieldCheck,
    title: "Lab Tested",
    description: "Quality checked for purity and safety.",
  },
  {
    icon: PackageCheck,
    title: "Delivered",
    description: "Packed carefully and shipped fresh to your doorstep.",
  },
];

const FarmToBottle = () => {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-green-700">
            Farm to Bottle
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Every Product Has a Story
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            We believe in transparency. Here's how your products travel
            from nature to your home.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                  <Icon className="h-10 w-10 text-green-700" />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <div className="absolute left-[60%] top-10 hidden h-0.5 w-full bg-green-200 md:block" />
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FarmToBottle;