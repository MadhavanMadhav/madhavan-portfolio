import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { Briefcase, Award, Layers, Users, Globe } from "lucide-react";

export const CareerTimeline = () => {
  const careerEvents = [
    {
      year: "2025 – Present",
      title: "Web Developer",
      subtitle: "Rivensoft Infotech",
      description:
        "Working as a Web Developer building responsive and user-friendly web applications. Developing modern UI using HTML, CSS, JavaScript, and React, and integrating REST APIs for dynamic data. Collaborating with the team to improve application performance and deliver clean, scalable interfaces.",
      icon: <Globe className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2020 – Present",
      title: "Store Operations Executive (Part-Time)",
      subtitle: "SakthiVelan Store",
      description:
        "Supporting the operations of a family-owned grocery store on a part-time basis. Actively involved in store management during college breaks and while working from my hometown. Responsible for inventory management, stock verification, billing support, vendor coordination, customer service, and assisting with procurement to ensure smooth day-to-day operations.",
      icon: <Layers className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2023 – 2025",
      title: "Front Desk Staff",
      subtitle: "ISS SDB Securit Private Limited",
      description:
        "Worked at Tech Mahindra IT Company (client location) as a Front Desk Executive, handling visitors and supporting daily front office operations.",
      icon: <Briefcase className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2023 – 2023",
      title: "Customer Relationship Executive",
      subtitle: "Reliance Trands",
      description:
        "Followed up with customers, shared offers, and supported billing to encourage repeat purchases and improve customer experience.",
      icon: <Award className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2023 – 2023",
      title: "Software Development Trainee",
      subtitle: "Sajala Sathish Japanse Language Academy",
      description:
        "Completed two months of training in Java, SQL, and basic Japanese language, gaining programming and communication skills.",
      icon: <Users className="h-4 w-4 mr-2 text-primary" />,
    },
  ];

  return (
    <div id="career">
      <ScrollTimeline
        events={careerEvents}
        title="Career Journey"
        subtitle="An evolving path of leadership, innovation, and impact"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};
