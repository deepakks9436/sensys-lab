// Public member directory, based on applicant-supplied CVs and biographies.
// Keep CV files and personal login emails private; do not embed them in the public site.
export type GraduateResearcher = {
  name: string;
  slug: string;
  program: "PhD" | "MSc";
  image: string | null;
  focus: string;
  bio: string;
  education: string[];
  links: { label: string; href: string }[];
};

export const graduateResearchers: GraduateResearcher[] = [
  {
    name: "Swarna Deb",
    slug: "swarna-deb",
    program: "PhD",
    image: "/people/swarna-deb.webp",
    focus: "Signal processing, low-power electronic systems and emerging biosensor technologies.",
    education: [
      "M.Tech, Electrical Engineering (Signal Processing and Communication) — IIT Ropar",
      "B.Tech, Electronics and Communication Engineering — NIT Silchar",
    ],
    bio: "Swarna has a background in electrical engineering, signal processing and communication systems, with experience in RF research, adaptive image processing and low-power electromagnetic devices. She is interested in flexible electronics, biosensors and embedded sensing technologies.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/swarna-deb" }],
  },
  {
    name: "Fortune Ogbonna",
    slug: "fortune-ogbonna",
    program: "PhD",
    image: "/people/fortune-ogbonna.webp",
    focus: "IoT-enabled environmental monitoring, biosensing and cyber-physical systems.",
    education: [
      "MSc, Electronic Engineering — Nottingham Trent University",
      "MSc, Engineering Management — University of Debrecen",
      "BSc, Electrical Engineering — University of Debrecen",
    ],
    bio: "Fortune is an electrical and electronics engineer with R&D experience in embedded sensor networks, electronics design, IoT-based monitoring and energy systems. His interests include microfluidics, optical and electrochemical biosensing, wearable technologies and reliable cyber-physical systems.",
    links: [],
  },
  {
    name: "Savan Siddharth Ithagani",
    slug: "savan-siddharth-ithagani",
    program: "PhD",
    image: "/people/savan-siddharth-ithagani.webp",
    focus: "Flexible sensors, 2D materials, microfabrication and electronic systems.",
    education: [
      "M.Tech, VLSI Design — Vellore Institute of Technology",
      "B.Tech, Electronics and Communication Engineering — SRM Institute of Science and Technology",
    ],
    bio: "Savan has experience in VLSI design, ASIC automation and semiconductor fabrication. His work has included ReS₂-based flexible piezoresistive sensors, PDMS composites, photolithography, thin-film deposition and device characterisation.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/savansiddharth" }],
  },
  {
    name: "Nitish Reddy Yeredla",
    slug: "nitish-reddy",
    program: "PhD",
    image: "/people/nitish-reddy.webp",
    focus: "Technology and innovation management, entrepreneurship, business strategy and organisational development.",
    education: [
      "Postgraduate studies in Mechanical Engineering — University of Michigan–Dearborn, USA",
    ],
    bio: "Nitish is a Mechanical Engineering postgraduate from the University of Michigan–Dearborn, USA, with over ten years of experience spanning research, industry, business management and government administration. His background includes academic research and publication, project management, institutional coordination, business operations and technology development. He aims to pursue doctoral research in technology and innovation management, entrepreneurship, business strategy and organisational development.",
    links: [],
  },
  {
    name: "Ayomide Adeyemi",
    slug: "ayomide-adeyemi",
    program: "MSc",
    image: "/people/ayomide-adeyemi.webp",
    focus: "IoT-enabled sensing, embedded electronics, environmental monitoring and edge intelligence.",
    education: [
      "B.Eng., Electrical and Electronics Engineering — Kwara State University",
    ],
    bio: "Ayomide Wilfred Adeyemi has a background in embedded electronics, intelligent sensor networks and software systems engineering. He developed a gas-monitoring platform integrating real-time sensor measurements, remote telemetry and a web dashboard, and is interested in cyber-physical sensing and IoT applications.",
    links: [],
  },
  {
    name: "Arman Kashyap",
    slug: "arman-kashyap",
    program: "MSc",
    image: "/people/arman-kashyap.webp",
    focus: "Electrochemical biosensors, lab-on-a-chip microsystems and wearable sensing technologies.",
    education: [
      "B.Tech, Electrical and Electronics Engineering — Jawaharlal Nehru Technological University Hyderabad",
    ],
    bio: "Arman has a background in electrical and electronics engineering and research experience at the MMNE Lab, BITS Pilani Hyderabad Campus. His interests include electrochemical biosensing, microfluidics, MEMS and wearable devices. He has worked with electrochemical characterisation methods including cyclic voltammetry, differential pulse voltammetry and impedance spectroscopy, and has explored antibody-based albumin sensing and sweat-sensing patches.",
    links: [],
  },
  {
    name: "Aditya Varshney",
    slug: "aditya-varshney",
    program: "MSc",
    image: "/people/aditya-varshney.webp",
    focus: "Flexible wearable sensors, hydrogel–MXene electronics and microfabrication.",
    education: [
      "B.E., Electronics and Communication Engineering (Minor in Semiconductor Fabrication) — BITS Pilani, Hyderabad Campus",
    ],
    bio: "Aditya has experience in semiconductor device modelling, electronics design, embedded sensing and flexible-sensor research. His previous work explored hydrogel–MXene multimodal sensing concepts, FinFET simulations and microfabrication techniques.",
    links: [],
  },
  {
    name: "Edna Atisu",
    slug: "edna-atisu",
    program: "MSc",
    image: "/people/edna-atisu.webp",
    focus: "Flexible and wearable sensors, biomedical sensing, bioelectronics and intelligent healthcare technologies.",
    education: [
      "BSc, Biomedical Engineering — Kwame Nkrumah University of Science and Technology",
    ],
    bio: "Edna is an incoming MSc researcher with a background in Biomedical Engineering. Her interests lie at the intersection of flexible and wearable sensors, biomedical sensing, embedded systems, bioelectronics and intelligent healthcare technologies. She is particularly interested in cyber-physical sensing systems and wearable health monitoring.",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/ednaatisu" }],
  },
];

export const phdResearchers = graduateResearchers.filter((member) => member.program === "PhD");
export const mscResearchers = graduateResearchers.filter((member) => member.program === "MSc");
