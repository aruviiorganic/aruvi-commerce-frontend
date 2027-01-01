import Container from "@/components/layout/Container";
import {
  Truck,
  Leaf,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Easy WhatsApp Ordering",
    description: "Delivery charge confirmed on WhatsApp",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "No Artificial Additives",
  },
  {
    icon: ShieldCheck,
    title: "No Additives",
    description: "No preservatives",
  },
  {
    icon: HeartHandshake,
    title: "Made Fresh in Small Batches",
    description: "Made with care",
  },
];

const TrustBar = () => {
  return (
    <section className="border-y bg-white py-10">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:bg-green-50 hover:shadow-md"
              >
                <div className="rounded-full bg-green-100 p-3">
                  <Icon className="h-7 w-7 text-green-700" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default TrustBar;