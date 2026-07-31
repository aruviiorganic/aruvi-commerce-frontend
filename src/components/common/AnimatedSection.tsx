import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { fadeUp } from "@/animations";

interface Props {
  children: ReactNode;
  className?: string;
}

const AnimatedSection = ({ children, className }: Props) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp as any}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;