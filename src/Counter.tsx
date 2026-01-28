import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, RotateCcw } from "lucide-react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        Counter
      </motion.h1>

      <AnimatePresence mode="wait">
        <motion.p
          key={count}
          className="count"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {count}
        </motion.p>
      </AnimatePresence>

      <div className="buttons">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCount(count - 1)}
          className="btn-minus"
        >
          <Minus size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCount(0)}
          disabled={count === 0}
          className="btn-reset"
        >
          <RotateCcw size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCount(count + 1)}
          className="btn-plus"
        >
          <Plus size={20} />
        </motion.button>
      </div>
    </div>
  );
}

export default Counter;
