import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 2 },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 2 },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 2 },
  },
};

const Banner = () => {
  return (
    <section
      id="home"
      className="pt-24 lg:pt-32 pb-16 bg-gradient-to-t from-[#f8f3ec] to-[#e0c8ac]"
    >
      <div className="container mx-auto px-4">
        {/* Animated Header Section */}
        <motion.div
          className="text-center mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h1 className="text-4xl lg:text-5xl font-extrabold text-primary mb-2">
            About Our Founder
          </h1>
          <h2 className="text-2xl font-semibold text-accent">
            Adv. Vedang Ashtekar
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-gray-800 text-lg">
            Adv. Vedang Ashtekar is the founder of Verdict Venture & Associates, known for his dedication,
            legal acumen, and commitment to ethical advocacy. With expertise spanning diverse areas of law and a
            passion for nurturing young talent, he leads the firm with a vision of delivering precise, effective,
            and principled legal solutions.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Education - Slide in from Left */}
          <motion.div
            className="flex-1"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-primary mb-4">🎓 Education</h3>
            <ul className="space-y-4 text-gray-900">
              <li>
                <p className="font-semibold">Diploma in Para-Legal Practices</p>
                <p className="text-sm">Indian Institution of Legal Studies, 2023, New Delhi, India (Correspondence)</p>
              </li>
              <li>
                <p className="font-semibold">Diploma in Cyber Law</p>
                <p className="text-sm">Asian School of Cyber Law, 2023, Mumbai, Maharashtra<br />Affiliated to Government Law College, Mumbai</p>
              </li>
              <li>
                <p className="font-semibold">B.A. LL.B</p>
                <p className="text-sm">Marathwada Mitra Mandal's Shankarrao Chavan Law College, Pune<br />Affiliated to Savitribai Phule Pune University</p>
              </li>
            </ul>
          </motion.div>

          {/* Certificates - Slide in from Right */}
          <motion.div
            className="flex-1"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-primary mb-4">📜 Certificates</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-900">
              <li>Certificate Course in Forensic & Medical Jurisprudence</li>
              <li>Certificate in Mediation and Arbitration</li>
              <li>Certificate in Tools and Techniques of Mediation and Negotiations</li>
              <li>Certificate in Elements in Appreciation of Evidence</li>
              <li>Certificate in Crime Investigation and Trial</li>
              <li>Certificate in Corporate and Real Estate Transactions and Drafting</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
