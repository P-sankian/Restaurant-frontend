import { motion } from "motion/react";

export default function DrawCircleText() {
  return (
    <div className="grid place-content-center bg-black px-4 py-10 text-yellow-50">
      <h1 className="max-w-2xl text-center text-5xl leading-snug">
        we are{" "}
        <span className="relative inline-block">
          here

          <svg
            viewBox="0 0 100 50"
            fill="none"
            className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+24px)]"
            preserveAspectRatio="none"
          >
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{
                duration: 1.25,
                ease: "easeInOut",
              }}
              d="
                M 50 2
                C 82 2, 98 12, 98 25
                C 98 39, 78 48, 50 48
                C 22 48, 2 39, 2 25
                C 2 12, 18 2, 50 2
              "
              stroke="#FACC15"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h1>
    </div>
  );
}