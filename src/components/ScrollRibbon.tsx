import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ROW_ONE = [
  'Python',
  'Java',
  'C++',
  'React.js',
  'IoT Sensors',
  'MySQL',
  'Data Structures',
];

const ROW_TWO = [
  'Fabriquathon ’26 Winner',
  'Mobile Apps',
  'C Memory Models',
  'Database Design',
  'Git & GitHub',
  'Hackathons',
];

export function ScrollRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Opposite horizontal slide tied directly to scroll position
  const xLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-18%', '0%']);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden py-6 border-y-2 border-[var(--desk-line)] bg-[#0E0E14] select-none"
    >
      {/* Top Lime Ribbon sliding left */}
      <div className="overflow-hidden -rotate-[1.2deg] scale-[1.03] bg-[#C6FF2E] text-[#0E0E14] py-2.5 border-y-2 border-[#0E0E14] shadow-md">
        <motion.div
          style={{ x: xLeft }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, i) => (
            <span key={`r1-${i}`} className="inline-flex items-center shrink-0">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight px-5">
                {item}
              </span>
              <span className="text-[#FF4F17] font-bold">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom Tangerine Ribbon sliding right */}
      <div className="overflow-hidden rotate-[1.2deg] scale-[1.03] bg-[#FF4F17] text-white py-2.5 border-y-2 border-[#0E0E14] mt-2 shadow-md">
        <motion.div
          style={{ x: xRight }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, i) => (
            <span key={`r2-${i}`} className="inline-flex items-center shrink-0">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight px-5">
                {item}
              </span>
              <span className="text-[#C6FF2E] font-bold">●</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
