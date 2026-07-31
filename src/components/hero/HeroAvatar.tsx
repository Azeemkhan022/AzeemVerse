import { motion } from "framer-motion";

export default function HeroAvatar() {
  return (
    <motion.div
      className="hero-avatar"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [-12, 12, -12],
      }}
      transition={{
        opacity: {
          duration: 1,
        },
        scale: {
          duration: 1,
        },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      {/* Glow Ring */}
      <div className="avatar-glow"></div>

      {/* Orbit Ring */}
      <motion.div
        className="orbit orbit-one"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span></span>
      </motion.div>

      <motion.div
        className="orbit orbit-two"
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span></span>
      </motion.div>

      {/* Main Image */}
      <div className="avatar-ring">
        <img
          src="/images/hero.png"
          alt="Mohd Azeem Khan"
          className="avatar-image"
        />
      </div>

      {/* Floating Tech Icons */}
      <motion.div
        className="floating-icon java"
        animate={{
          y: [-10, 10, -10],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        ☕
      </motion.div>

      <motion.div
        className="floating-icon react"
        animate={{
          y: [10, -10, 10],
          rotate: [0, -8, 8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      >
        ⚛️
      </motion.div>

      <motion.div
        className="floating-icon code"
        animate={{
          y: [-8, 8, -8],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
        }}
      >
        💻
      </motion.div>

      <motion.div
        className="floating-icon rocket"
        animate={{
          y: [8, -8, 8],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
        }}
      >
        🚀
      </motion.div>
    </motion.div>
  );
}