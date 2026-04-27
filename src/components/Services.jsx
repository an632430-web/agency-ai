import assets from "../assets/assets";
import Title from "./Title";
import ServiceCard from "./ServiceCard";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      description:
        "we turn bold ideas into powerful digital solutions that connect,engage...",
      icon: assets.ads_icon,
    },
    {
      title: "Content marketing",
      description: "we help you execute your plan abd deliever results.",
      icon: assets.marketing_icon,
    },
    {
      title: "Content Writing",
      description:
        "we turn bold ideas into powerful digital solutions that connect,engage...",
      icon: assets.content_icon,
    },
    {
      title: "Advertising",
      description:
        "we turn bold ideas into powerful digital solutions that connect,engage...",
      icon: assets.ads_icon,
    },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 
    sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white dark:bg-gray-900/70"
    >
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-110 -right-70 -z-1 dark:hidden"
      />
      <Title
        title="How Can We Help?"
        desc="from strategy to execution,we craft digital solutions
        that move your bussiness forwars."
      />
      <div className="flex flex-col md:grid grid-cols-2">
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
