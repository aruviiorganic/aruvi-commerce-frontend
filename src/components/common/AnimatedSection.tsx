import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { fadeUp } from "@/animations";

interface Props {
  children: ReactNode;
  className?: string;
}

const AnimatedSection = ({ children, className }: Props) => {
  const reduceMotion = useReducedMotion();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px",
    // If IntersectionObserver is unavailable, show content instead of
    // leaving it hidden.
    fallbackInView: true,
  });

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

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
