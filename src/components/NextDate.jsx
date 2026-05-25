import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Snowfall from "react-snowfall";

import felizGif from "../assets/feliz.gif";

export function NextDate() {
  const [noClicks, setNoClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const noScale = Math.max(0, 1 - noClicks * 0.18);
  const noGone = noScale <= 0.05;

  if (accepted) {
    return (
      <div className="app">
        <Snowfall />

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className="card"
        >
          <h2 className="success-title">
            ¡Sabia que dirias que si!{" "}
            <span className="emoji">😎</span>
          </h2>

          <div className="gif-container">
            <img
              src={felizGif}
              alt="Celebración feliz"
              className="gif"
            />
          </div>

          <p className="success-text">
            Ahora ya no hay vuelta atrás...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="app">
      <Snowfall />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="card"
      >
        <h1 className="title">
          ¿Habrá segunda salida? 👀
        </h1>

        <p className="subtitle">
          No quiero influenciar tu decisión… pero el verde brilla más.
        </p>

        <div className="buttons">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 18,
            }}
            onClick={() => setAccepted(true)}
            className="yes-btn"
          >
            Obvio Microbio
          </motion.button>

          <AnimatePresence>
            {!noGone && (
              <motion.button
                key="no-btn"
                initial={false}
                animate={{
                  scale: noScale,
                  opacity: noScale,
                }}
                exit={{
                  scale: 0,
                  opacity: 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 18,
                }}
                onClick={() =>
                  setNoClicks((c) => c + 1)
                }
                className="no-btn"
              >
                No creo
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {noClicks > 0 && !noGone && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mini-text"
          >
            Mmm… ¿seguro? Sigue intentando, a ver qué pasa. 😏
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}