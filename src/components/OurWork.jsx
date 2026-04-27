import Title from "./Title";
import assets from "../assets/assets";
import { motion } from "motion/react";

const OurWork = () => {
  const workData = [
    {
      title: "Mobile App Marketing",
      description:
        "we turn bold ideas into powerful digital solutions that connect,engage...",
      icon: assets.work_mobile_app,
    },
    {
      title: "Dashboard Management",
      description: "we help you execute your plan abd deliever results.",
      icon: assets.work_dashboard_management,
    },
    {
      title: "Fitness and Fromotion",
      description:
        "we help you create a marketing strtegy that delivers results.",
      icon: assets.work_fitness_app,
    },
  ];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="our-work"
      className="flex flex-col gap-7 items-center px-4 sm:px-12 
    lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white dark:bg-gray-900/70   "
    >
      <Title
        title="Our Latest Work"
        desc="from strategy to execution,we craft digital solutions
        that move your bussiness forwars."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3  gap-6 w-full max-w-5xl ">
        {workData.map((work, index) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            key={index}
            className="hover:scale-102 duration-500 transition-all cursor-pointer"
          >
            <img
              src={work.icon}
              alt={work.title}
              className="w-full rounded-xl"
            />
            <h3 className="text-lg mt-3 mb-2 font-semibold">{work.title}</h3>
            <p className="text-sm opacity-60 w-5/6 ">{work.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default OurWork;
