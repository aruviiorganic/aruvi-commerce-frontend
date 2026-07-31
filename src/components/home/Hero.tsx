import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { heroContent } from "@/data/home";

import gheeImage from "@/assets/images/ghee.png";
import honeyImage from "@/assets/images/honey.png";
import coconutOilImage from "@/assets/images/coconut_oil.png";

import { motion, type Variants } from "framer-motion";
import { fadeUp, staggerContainer, floating } from "@/animations";
import { Link } from "react-router-dom";

const fadeUpVariants = fadeUp as Variants;

import {
  Leaf,
  ShieldCheck,
  Sprout,
  ArrowRight,
} from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F7FFF4] via-white to-[#FFF8E9]">
      {/* Background Blobs */}

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-yellow-200/30 blur-3xl" />

      <Container>
        <div className="grid min-h-[90vh] items-center gap-20 lg:grid-cols-2">

          {/* ================= LEFT ================= */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={fadeUpVariants}
              className="inline-flex rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-green-700 shadow-sm"
            >
              {heroContent.badge}
            </motion.span>

            <motion.h1
              variants={fadeUpVariants}
              className="mt-6 text-5xl font-extrabold leading-tight text-gray-900 lg:text-7xl"
            >
              {heroContent.title}
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              className="mt-6 max-w-xl text-lg leading-8 text-gray-600"
            >
              {heroContent.description}
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="mt-10 flex flex-wrap gap-4"
            >
            <Link to="/shop">
  <Button
    size="lg"
    className="rounded-full bg-green-700 px-8 text-white transition-all duration-300 hover:scale-105 hover:bg-green-800"
  >
    {heroContent.primaryButton}

    <ArrowRight className="ml-2 h-5 w-5" />
  </Button>
</Link>

              {/* <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 transition-all duration-300 hover:scale-105"
              >
                {heroContent.secondaryButton}
              </Button> */}
            </motion.div>

            {/* Trust Badges */}

            <motion.div
              variants={fadeUpVariants}
              className="mt-12 flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow">
                <Leaf className="h-5 w-5 text-green-700" />
                <span className="text-sm font-medium">
                  100% Natural
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow">
                <ShieldCheck className="h-5 w-5 text-green-700" />
                <span className="text-sm font-medium">
                  Lab Tested
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow">
                <Sprout className="h-5 w-5 text-green-700" />
                <span className="text-sm font-medium">
                  Farm Fresh
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ================= RIGHT ================= */}

          <div className="relative flex h-[650px] items-center justify-center">

            {/* Background Glow */}

            <div className="absolute h-[480px] w-[480px] rounded-full bg-gradient-to-r from-green-200/40 to-yellow-200/40 blur-3xl" />

            {/* Product Shadow */}

            <div className="absolute bottom-10 h-8 w-[360px] rounded-full bg-black/10 blur-xl" />

            {/* Honey */}

            <motion.img
              src={honeyImage}
              alt="Honey"
              className="absolute top-10 right-14 h-60 drop-shadow-2xl"
              variants={floating}
              animate="animate"
              transition={{
                ...(floating.transition as any),
                delay: 0,
              }}
            />

            {/* Ghee */}

            <motion.img
              src={gheeImage}
              alt="Bilona Ghee"
              className="absolute bottom-0 left-6 h-72 -rotate-12 drop-shadow-2xl"
              variants={floating}
              animate="animate"
              transition={{
                ...(floating.transition as any),
                delay: 0.8,
              }}
            />

            {/* Coconut Oil */}

            <motion.img
              src={coconutOilImage}
              alt="Cold Pressed Coconut Oil"
              className="absolute bottom-0 right-8 h-80 rotate-12 drop-shadow-2xl"
              variants={floating}
              animate="animate"
              transition={{
                ...(floating.transition as any),
                delay: 1.6,
              }}
            />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;