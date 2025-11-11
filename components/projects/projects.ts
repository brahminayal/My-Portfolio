import { Project } from ".";

import NextIcon from "../../assets/next.svg";
import StyledcIcon from "../../assets/styledc.svg";
import TailwindIcon from "../../assets/tailwind.svg";
import ReduxIcon from "../../assets/redux.svg";
import NestJsIcon from "../../assets/nest.svg";

export const projects: Project[] = [
    {
    title: "Centralised Digital Platform for Comprehensive student activity record in HEIs(Higher Education Institutions)",
    description:
      "Centralised Digital Platform for Comprehensive Student Activity Record is a unified system that stores and manages all academic and co-curricular activities of students in HEIs.",
    features: [
      "Centralized database for easy record retrieval",
      "Automated report and certificate generation",
      "Role-based access for students, faculty, and administrators",
    ],
    image:
      "/Gemini.png",
    link: "",
    technologies: [
      {
        svg: NextIcon,
        text: "Next JS",
      },
      {
        svg: TailwindIcon,
        text: "Tailwind CSS",
      },
      {
        svg: StyledcIcon,
        text: "Styled Components",
      },
    ],
    status: "Inactive",
  },
  {
    title: "Online Hotel Reservation Management System",
    description:
      "SQL Server Based,built for businesses. Create, manage, and scale custom training programs effortlessly. Empower your team with tailored learning experiences.",
    features: [
     " Search and filter hotels by location, date, and price.",
     " View room details, availability, and customer reviews.",
     "Online booking and instant reservation confirmation.",
     "User account for managing bookings and cancellations.",
     "Admin panel to add/update hotels, rooms, and prices.",
     
    ],
    image:
      "https://res.cloudinary.com/dpnbddror/image/upload/v1699979124/liplan/Screenshot_from_2023-11-14_19-25-16_znvvkv.png",
    link: "",
    technologies: [
            
    ],
    status: "Inactive",
  },
 
  {
    title: "CourierPal App",
    description:
      "An ordering web app that connects shoppers and travelers who assist each other in getting items across the world",
    features: [
      "Secure User Authentication and Authorization",
      "Real-time Order Tracking",
      "Error Logging and Monitoring with Sentry",
      "Integration with RESTful API",
    ],
    image:
      "https://res.cloudinary.com/dpnbddror/image/upload/v1683393573/liplan/paint_water_liquid_85058_1280x800_r9fa2d.jpg",
    link: "https://courierpal.vercel.app/",
    technologies: [
      {
        svg: NextIcon,
        text: "Next JS",
      },
      {
        svg: StyledcIcon,
        text: "Styled Components",
      },
      
    ],
    status: "Completed",
  },

];
