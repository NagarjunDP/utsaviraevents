import React from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Users,
  FileSearch,
  Map,
  Palette,
  ShieldCheck,
  Crown
} from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare size={28} />,
    title: "Initial Inquiry",
    subtext: "Requirements captured with care"
  },
  {
    icon: <Users size={28} />,
    title: "Consultation",
    subtext: "Expert planning & custom ideas"
  },
  {
    icon: <FileSearch size={28} />,
    title: "The Proposal",
    subtext: "Detailed luxury roadmap shared"
  },
  {
    icon: <Map size={28} />,
    title: "Venue Selection",
    subtext: "Handpicked locations revealed"
  },
  {
    icon: <Palette size={28} />,
    title: "Design & Decor",
    subtext: "Bespoke themes & aesthetics"
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Coordination",
    subtext: "Flawless on-ground management"
  },
  {
    icon: <Crown size={28} />,
    title: "The Grand Day",
    subtext: "Your vision, perfectly executed"
  }
];

const ProcessTimeline = () => {
  return (
    <section className="process-section">
      <div className="container">

        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="section-label">THE VADHAIYAAN JOURNEY</span>
          <h2 className="section-title">Our Process</h2>
          <div className="gold-divider mx-auto"></div>

          {/* Pricing Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="pricing-highlight"
            style={{
              margin: "30px auto 0",
              width: "fit-content"
            }}
          >
            <span className="price-label">
              Starts From 3 Lakhs Onwards
            </span>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="timeline-wrapper">
          <div className="timeline-scroll-container">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
                className={`process-card 
                  ${index === 0 ? 'first-step' : ''} 
                  ${index === steps.length - 1 ? 'last-step' : ''}`}
              >

                <div className="bridge-segment"></div>

                <div className="step-node">
                  <div className="node-glow"></div>
                  <div className="step-number-badge">
                    {index + 1}
                  </div>
                </div>

                <div className="process-icon-box">
                  {step.icon}
                </div>

                <h3 className="process-card-title">
                  {step.title}
                </h3>

                <p className="process-card-text">
                  {step.subtext}
                </p>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProcessTimeline;
// import React from 'react';
// import { motion } from 'framer-motion';
// import {
//   MessageSquare,
//   Users,
//   FileSearch,
//   Map,
//   Palette,
//   ShieldCheck,
//   Crown
// } from 'lucide-react';

// const steps = [
//   {
//     icon: <MessageSquare size={28} />,
//     title: "Initial Inquiry",
//     subtext: "Requirements captured with care"
//   },
//   {
//     icon: <Users size={28} />,
//     title: "Consultation",
//     subtext: "Expert planning & custom ideas"
//   },
//   {
//     icon: <FileSearch size={28} />,
//     title: "The Proposal",
//     subtext: "Detailed luxury roadmap shared"
//   },
//   {
//     icon: <Map size={28} />,
//     title: "Venue Selection",
//     subtext: "Handpicked locations revealed"
//   },
//   {
//     icon: <Palette size={28} />,
//     title: "Design & Decor",
//     subtext: "Bespoke themes & aesthetics"
//   },
//   {
//     icon: <ShieldCheck size={28} />,
//     title: "Coordination",
//     subtext: "Flawless on-ground management"
//   },
//   {
//     icon: <Crown size={28} />,
//     title: "The Grand Day",
//     subtext: "Your vision, perfectly executed"
//   }
// ];

// const ProcessTimeline = () => {
//   return (
//     <section className="process-section">
//       <div className="container">
//         <div className="text-center mb-10">
//           <span className="section-label">THE VADHAIYAAN JOURNEY</span>
//           <h2 className="section-title">Our Process</h2>
//           <div className="gold-divider mx-auto"></div>
//         </div>

//         <div className="timeline-wrapper">
//           <div className="timeline-scroll-container">
//             {steps.map((step, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
//                 className={`process-card ${index === 0 ? 'first-step' : ''} ${index === steps.length - 1 ? 'last-step' : ''}`}
//               >
//                 {/* The Synchronized Visual Bridge Segment */}
//                 <div className="bridge-segment"></div>

//                 <div className="step-node">
//                   <div className="node-glow"></div>
//                   <div className="step-number-badge">{index + 1}</div>
//                 </div>

//                 <div className="process-icon-box">
//                   {step.icon}
//                 </div>
//                 <h3 className="process-card-title">{step.title}</h3>
//                 <p className="process-card-text">{step.subtext}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProcessTimeline;
