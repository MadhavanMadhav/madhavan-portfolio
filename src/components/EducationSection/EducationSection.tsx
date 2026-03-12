import { Card, CardHeader, CardTitle, CardContent } from "../lightswind/card";
import ProfessionalProfile from "./SkillCategory";
import { motion } from "framer-motion";

export const EducationSection = () => {
  return (
    <motion.section
      id="education"
      className="space-y-10 py-10 px-6"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Education */}
      <div>
        <motion.h3
          className="text-3xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Education
        </motion.h3>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-1 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Master of Computer Applications (MCA)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Karpagam Academy of Higher Education, Coimbatore
                <p>2021 - 2023</p>
              </p>
            </CardHeader>

            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>
                Specialized in <strong>Software Development</strong>,{" "}
                <strong>Database Management</strong>, and{" "}
                <strong>Artificial Intelligence</strong>.
              </p>

              <ul className="list-disc list-inside space-y-1">
                <li>
                  Advanced Programming with Java (Basic), Python, and Web
                  Technologies
                </li>
                <li>Database Design and Management using SQL</li>
                <li>
                  Software Engineering and System Design using HTML and CSS
                </li>
                <li>Major project on Front-end Web Application Development</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Bachelor of Computer Applications (BCA)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Sri Kaliswari College (Autonomous), Sivakasi
              </p>
              <p className="text-sm text-muted-foreground">
                Madurai Kamaraj University, 2018 – 2021
              </p>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>
                Gained a strong foundation in <strong>Programming</strong>,{" "}
                <strong>Networking</strong>, and{" "}
                <strong>Database Management</strong>.
              </p>

              <ul className="list-disc list-inside space-y-1">
                <li>Learned programming with C, C++, and Java (Basic)</li>
                <li>Studied database management concepts using SQL</li>
                <li>Worked on academic projects related to web technologies</li>
                <li>
                  Built a basic Library Management System as a mini project
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <ProfessionalProfile />
    </motion.section>
  );
};
