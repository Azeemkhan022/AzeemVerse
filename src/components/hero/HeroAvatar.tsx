import { motion } from "framer-motion";

export default function HeroAvatar() {
  return (
    <motion.div
      className="hero-avatar"
      animate={{
        y: [-15, 15, -15],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="avatar-ring">
        <img
          src="/images/hero.png"
          alt="Mohd Azeem Khan"
          className="avatar-image"
        />
      </div>
    </motion.div>
  );
}