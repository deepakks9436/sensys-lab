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
    "name": "Swarna Deb",
    "slug": "swarna-deb",
    "program": "PhD",
    "image": "/people/swarna-deb.webp",
    "focus": "Signal processing, low-power electronic systems and emerging biosensor technologies.",
    "education": [
      "M.Tech, Electrical Engineering (Signal Processing and Communication) — IIT Ropar",
      "B.Tech, Electronics and Communication Engineering — NIT Silchar"
    ],
    "bio": "Swarna has a background in electrical engineering, signal processing and communication systems, with experience in RF research, adaptive image processing and low-power electromagnetic devices. She is interested in flexible electronics, biosensors and embedded sensing technologies.",
    "links": [
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/in/swarna-deb"
      }
    ]
  },
  {
    "name": "Fortune Ogbonna",
    "slug": "fortune-ogbonna",
    "program": "PhD",
    "image": "/people/fortune-ogbonna.webp",
    "focus": "IoT-enabled environmental monitoring, biosensing and cyber-physical systems.",
    "education": [
      "MSc, Electronic Engineering — Nottingham Trent University",
      "MSc, Engineering Management — University of Debrecen",
      "BSc, Electrical Engineering — University of Debrecen"
    ],
    "bio": "Fortune is an electrical and electronics engineer with R&D experience in embedded sensor networks, electronics design, IoT-based monitoring and energy systems. His interests include microfluidics, optical and electrochemical biosensing, wearable technologies and reliable cyber-physical systems.",
    "links": []
  },
  {
    "name": "Savan Siddharth Ithagani",
    "slug": "savan-siddharth-ithagani",
    "program": "PhD",
    "image": "/people/savan-siddharth-ithagani.webp",
    "focus": "Flexible sensors, 2D materials, microfabrication and electronic systems.",
    "education": [
      "M.Tech, VLSI Design — Vellore Institute of Technology",
      "B.Tech, Electronics and Communication Engineering — SRM Institute of Science and Technology"
    ],
    "bio": "Savan has experience in VLSI design, ASIC automation and semiconductor fabrication. His work has included ReS₂-based flexible piezoresistive sensors, PDMS composites, photolithography, thin-film deposition and device characterisation.",
    "links": [
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/in/savansiddharth"
      }
    ]
  },
  {
    "name": "Nitish Reddy",
    "slug": "nitish-reddy",
    "program": "PhD",
    "image": null,
    "focus": "Research interests and background to be confirmed.",
    "education": [],
    "bio": "A detailed biography and research interests will be added after confirmation.",
    "links": []
  },
  {
    "name": "Ayomide Adeyemi",
    "slug": "ayomide-adeyemi",
    "program": "MSc",
    "image": "/people/ayomide-adeyemi.webp",
    "focus": "IoT-enabled sensing, embedded electronics, environmental monitoring and edge intelligence.",
    "education": [
      "B.Eng., Electrical and Electronics Engineering — Kwara State University"
    ],
    "bio": "Ayomide Wilfred Adeyemi has a background in embedded electronics, intelligent sensor networks and software systems engineering. He developed a gas-monitoring platform integrating real-time sensor measurements, remote telemetry and a web dashboard, and is interested in cyber-physical sensing and IoT applications.",
    "links": []
  },
  {
    "name": "Arman Kashyap",
    "slug": "arman-kashyap",
    "program": "MSc",
    "image": "/people/arman-kashyap.webp",
    "focus": "Electrochemical biosensors, lab-on-a-chip microsystems and wearable sensing technologies.",
    "education": [
      "B.Tech, Electrical and Electronics Engineering — Jawaharlal Nehru Technological University Hyderabad"
    ],
    "bio": "Arman has a background in electrical and electronics engineering and research experience at the MMNE Lab, BITS Pilani Hyderabad Campus. His interests include electrochemical biosensing, microfluidics, MEMS and wearable devices. He has worked with electrochemical characterisation methods including cyclic voltammetry, differential pulse voltammetry and impedance spectroscopy, and has explored antibody-based albumin sensing and sweat-sensing patches.",
    "links": []
  },
  {
    "name": "Aditya Varshney",
    "slug": "aditya-varshney",
    "program": "MSc",
    "image": null,
    "focus": "Flexible wearable sensors, hydrogel–MXene electronics and microfabrication.",
    "education": [
      "B.E., Electronics and Communication Engineering (Minor in Semiconductor Fabrication) — BITS Pilani, Hyderabad Campus"
    ],
    "bio": "Aditya has experience in semiconductor device modelling, electronics design, embedded sensing and flexible-sensor research. His previous work explored hydrogel–MXene multimodal sensing concepts, FinFET simulations and microfabrication techniques.",
    "links": []
  },
  {
    "name": "Edna Atisu",
    "slug": "edna-atisu",
    "program": "MSc",
    "image": null,
    "focus": "Biomedical instrumentation, biosensor integration and embedded medical-device design.",
    "education": [
      "BSc, Biomedical Engineering — Kwame Nkrumah University of Science and Technology"
    ],
    "bio": "Edna is a biomedical engineering graduate with experience in PCB design, microcontroller-based measurement systems, power management and medical-device prototyping. Her projects include a solar-powered digital thermometer and AI-assisted clinical image analysis.",
    "links": [
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/in/ednaatisu"
      }
    ]
  }
];
export const phdResearchers = graduateResearchers.filter((member) => member.program === "PhD");
export const mscResearchers = graduateResearchers.filter((member) => member.program === "MSc");
