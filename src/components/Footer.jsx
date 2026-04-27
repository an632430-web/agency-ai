import assets from "../assets/assets";
import { motion } from "motion/react";
const Footer = ({ theme }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10  px-4 sm:px-10 lg:px-24
    xl:px-40 "
    >
      <div className="flex justify-between lg:items-center max-lg:flex-colgap-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-5 text-sm text-gray-700 dark:text-gray-400"
        >
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            alt="Logo"
            className="w-32 sm:w-44"
          />
          <p className="max-w-md">
            {" "}
            from strategy to execution, we craft digital solutions that move
            your business forward.
          </p>

          <ul className="flex gap-8">
            <li className="hover:text-primary">
              <a href="#">Home</a>
            </li>
            <li className="hover:text-primary">
              <a href="#services">Services</a>
            </li>
            <li className="hover:text-primary">
              <a href="#our-work">Our Work</a>
            </li>
            <li className="hover:text-primary">
              <a href="#contact-us">Contact Us</a>
            </li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-400"
        >
          <h3 className="font-semibold">subscribe to our newsletter</h3>
          <p className="text-sm mt-2 mb-6">
            the latest news,articles and resources sent to your inbox weekly.
          </p>
          <div className="flex gap-2 text-sm">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent border
                     border-gray-300 dark:border-gray-500 dark:text-gray-200 text-sm w-full rounded p-3 outline-none"
            />
            <button className="bg-primary text-white px-6  rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
      <hr className="border-gray-300 dark:border-gray-600 my-6" />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap"
      >
        <p>copyright 2025 &copy; All rights reserved.</p>
        <div className="flex items-center justify-between gap-4">
          <img src={assets.facebook_icon} />
          <img src={assets.twitter_icon} />
          <img src={assets.instagram_icon} />
          <img src={assets.linkedin_icon} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Footer;
