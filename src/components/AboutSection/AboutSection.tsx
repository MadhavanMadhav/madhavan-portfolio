import { Separator } from "../lightswind/separator";
import { motion } from "framer-motion";

export const AboutSection = () => {
  return (
    <motion.div
      id="about"
      className="text-foreground max-w-7xl mx-auto w-full px-6 py-12 space-y-4"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-3xl font-bold">About Me</h2>
      <p className="text-muted-foreground text-sm max-w-3xl">
        I’m a Frontend Developer with 1 year of experience creating responsive
        and user-friendly web applications. I enjoy building clean interfaces
        using HTML, CSS, JavaScript, and React, and working with REST APIs to
        bring applications to life. I’m passionate about learning new
        technologies and continuously improving my development skills.
      </p>
      <Separator />
    </motion.div>
  );
};
