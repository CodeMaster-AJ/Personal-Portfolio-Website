import { IServiceItem } from "@/types";

const services: IServiceItem[] = [
  {
    id: 1,
    title: "Video Editing",
    icons: [
      "/skills/javascript.svg",
      "/skills/html.svg",
      "/skills/css.svg",
    ],
    shortDescription: "Professional video editing and post-production",
    description: "I provide **professional video editing and post-production services**, transforming raw footage into compelling visual stories. Using industry-standard tools and techniques, I ensure your content stands out with **seamless transitions, color grading, and professional polish** that engages your audience effectively.",
  },
  {
    id: 2,
    title: "Graphic Design",
    icons: [
      "/skills/react.svg",
      "/skills/nextjs.png",
      "/skills/typescript.svg",
    ],
    shortDescription: "Brand identity and visual design solutions",
    description: "I create **stunning graphic designs and brand identities** that make your business memorable. From logos to marketing materials, I develop **comprehensive visual solutions** that communicate your brand message effectively and resonate with your target audience.",
  },
  {
    id: 3,
    title: "SEO Services",
    icons: [
      "/skills/nodejs.svg",
      "/skills/express.svg",
      "/skills/mongodb.svg",
    ],
    shortDescription: "Search engine optimization and analytics",
    description: "I optimize your **online presence for search engines** and provide detailed analytics insights. My SEO strategies improve your website's **visibility, drive organic traffic, and help you understand your audience better** through data-driven decisions.",
  },
  {
    id: 4,
    title: "Social Media",
    icons: [
      "/skills/git.svg",
      "/skills/github.svg",
      "/skills/docker.svg",
    ],
    shortDescription: "Content strategy and automation",
    description: "I develop **comprehensive social media strategies** with content planning and automation. From creating engaging content to managing **digital operations, I help you build a strong online presence** and grow your community across multiple platforms efficiently.",
  },
  {
    id: 5,
    title: "Digital Operations",
    icons: [
      "/skills/aws.svg",
      "/skills/firebase.svg",
      "/skills/postgresql.svg",
    ],
    shortDescription: "Digital management and automation solutions",
    description: "I streamline your **digital operations through effective management systems** and automation. From workflow optimization to **process automation, I help you save time, reduce manual work, and focus on growing your business** while maintaining efficiency.",
  },
];

export default services;
