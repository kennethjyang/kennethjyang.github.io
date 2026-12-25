export interface Link {
  href: string;
  text: string;
}

export type TextSegment = string | Link;

export interface WorkEntry {
  title: string;
  start: string;
  end: string;
  group?: TextSegment[];
  location: string;
  adviser?: string;
  description: TextSegment[];
}

export interface EducationEntry {
  institution: string;
  location?: string;
  program: string;
  details: string[];
}

export interface Publication {
  title: string;
  venue: string;
  citation: TextSegment[];
  extra?: TextSegment[];
}

export interface DatedEntry {
  title: TextSegment[];
  sub?: TextSegment[];
  date: string;
}

export interface ResumeWorkBullet {
  segments: TextSegment[];
  tags: string[];
}

export interface ResumeWorkEntry {
  title: string;
  adviser: string;
  start: string;
  end: string;
  bullets: ResumeWorkBullet[];
}

export interface ResumeEducationEntry {
  institution: Link;
  date: string;
  lines: string[];
}

export interface FellowshipAwardRow {
  date: string;
  text: TextSegment[];
}

export interface Achievement {
  segments: TextSegment[];
  tags: string[];
}

export const summary =
  "I am a computer science PhD student at Inria's GRAPHics and Design with hEterogenous COntent (GraphDeco) team. My research focuses on developing editable radiance field representations through physically based materials and lighting. I am advised by Dr. George Drettakis.";

export const contacts: Link[] = [
  { href: "mailto:kjy@is88.com", text: "kjy@is88.com" },
  {
    href: "https://github.com/kennethjyang",
    text: "https://github.com/kennethjyang",
  },
  {
    href: "https://www.linkedin.com/in/kenneth-j-yang/",
    text: "https://www.linkedin.com/in/kenneth-j-yang/",
  },
];

export const workExperience: WorkEntry[] = [
  {
    title: "Pre-doctorate Graphics Research Internship",
    start: "January 2026",
    end: "June 2026",
    group: [
      {
        href: "https://team.inria.fr/graphdeco/",
        text: "INRIA GraphDeco Team",
      },
    ],
    location:
      "French Institute for Research in Computer Science and Automation, Sophia-Antipolis",
    adviser: "Advised by Dr. George Drettakis",
    description: [
      "I research methods for accelerating 3D Gaussian Splatting's rasterizer through performance analysis of the rendering pipeline and development of novel clustering-based rasterization techniques. Concurrent with software research work at UW.",
    ],
  },
  {
    title: "Software Research Assistant",
    start: "September 2024",
    end: "June 2026",
    group: [
      {
        href: "https://uwplse.org/",
        text: "Programming Languages and Software Engineering (PLSE)",
      },
      " group",
    ],
    location:
      "Paul G. Allen School of Computer Science & Engineering, University of Washington",
    adviser: "Advised by Professor Gilbert Bernstein",
    description: [
      "I research methods for accelerating 3D Gaussian Splatting's rasterizer through performance analysis of the rendering pipeline and development of novel clustering-based rasterization techniques. Concurrent with INRIA internships.",
    ],
  },
  {
    title: "Teaching Assistant for Computer Graphics (CSE 457)",
    start: "March 2026",
    end: "June 2026",
    location:
      "Paul G. Allen School of Computer Science & Engineering, University of Washington",
    adviser: "Assisting Professor Steve Seitz",
    description: [
      "I served as the TA for the Spring undergraduate Computer Graphics course (CSE 457) where I assisted and guided students in learning the fundamentals of computer graphics techniques through in-person office hours and the course's online help forum.",
    ],
  },
  {
    title: "Teaching Assistant for AR/VR Capstone (CSE 481v)",
    start: "January 2026",
    end: "March 2026 (Current)",
    location:
      "Paul G. Allen School of Computer Science & Engineering, University of Washington",
    adviser: "Assisting Professor Ira Kemelmacher-Shlizerman and John Akers",
    description: [
      "I served as the TA for the 2026 AR/VR Capstone (CSE 481v) where I assisted and guided students in building functioning virtual reality and mixed reality applications from idea pitch to final product demo.",
    ],
  },
  {
    title: "Teaching Assistant for Software Design & Implementation (CSE 331)",
    start: "September 2025",
    end: "December 2025",
    location:
      "Paul G. Allen School of Computer Science & Engineering, University of Washington",
    adviser: "Assisting Professor Kevin Zatloukal",
    description: [
      "I served as the TA for the Fall 2025 offering of Software Design & Implementation (CSE 331) where I served as a full-class lecturer and a small section lecturer in addition to assistant students through office hours and help forums.",
    ],
  },
  {
    title: "Software Research Assistant",
    start: "June 2022",
    end: "November 2025",
    group: [
      { href: "https://virtualbrainlab.org/", text: "Virtual Brain Lab" },
      " group, ",
      { href: "https://www.steinmetzlab.net/", text: "Steinmetz Lab" },
    ],
    location:
      "Allen Institute for Neurodynamics and Department of Neurobiology, University of Washington",
    adviser:
      "Advised by Dr. Daniel Birman (Allen Institute) and Professor Nicholas Steinmetz (UW)",
    description: [
      "I build open-source 3D interactive software tools that help scientists visualize and automate complex electrophysiology experiments.",
    ],
  },
  {
    title: "Teaching Assistant for AR/VR Capstone (CSE 481v)",
    start: "March 2025",
    end: "June 2025",
    location:
      "Paul G. Allen School of Computer Science & Engineering, University of Washington",
    adviser: "Assisting Professor Ira Kemelmacher-Shlizerman and John Akers",
    description: [
      "I served as the TA for the 2025 VR Capstone (CSE 481v) where I assisted and guided students in building functioning virtual reality and mixed reality applications from idea pitch to final product demo.",
    ],
  },
  {
    title: "Software Research Assistant",
    start: "March",
    end: "September 2024",
    group: [
      {
        href: "https://uwplse.org/",
        text: "Programming Languages and Software Engineering (PLSE)",
      },
      " group",
    ],
    location:
      "Paul G. Allen School of Computer Science & Engineering, University of Washington",
    adviser: "Advised by Professor Michael D. Ernst",
    description: [
      "I evaluated code merging algorithms used by Git and reported these to the developers of these algorithms and in our publication (see Evaluation of Version Control Merge Tools).",
    ],
  },
  {
    title: "Software Research Assistant",
    start: "July 2024",
    end: "November 2025",
    group: [
      {
        href: "https://www.internationalbrainlab.com/",
        text: "International Brain Laboratory",
      },
      " (IBL)",
    ],
    location: "Steinmetz Lab, University of Washington",
    description: [
      "I support electrophysiology software tools developed by the Virtual Brain Lab group for the IBL. This includes the electrophysiology automation software used to support the U19 project.",
    ],
  },
  {
    title: "Volunteer Photographer",
    start: "May 2022",
    end: "Current",
    group: [{ href: "https://www.kesem.org/", text: "Camp Kesem" }],
    location: "University of Washington - Seattle Chapter",
    description: [
      "I provide professional photography services to Camp Kesem for their fundraising events and the annual summer camp. I also take the role of a general volunteer when not taking photos.",
    ],
  },
  {
    title: "Software Engineering Intern",
    start: "July",
    end: "September 2021",
    group: [
      {
        href: "https://gaia-platform.github.io/gaia-platform-docs.io/",
        text: "Gaia Platform",
      },
    ],
    location: "Bellevue, Washington",
    description: [
      "I developed web-based simulation environments allowing prospective customers to experience Gaia's features and libraries.",
    ],
  },
  {
    title: "Software Research Assistant",
    start: "June",
    end: "August 2019",
    group: ["Defense Advanced Research Projects Agency (DARPA)"],
    location: "Case Western Reserve University",
    adviser: "Advised by Professor Wyatt Newman",
    description: [
      "I built VR and AR software in Phase 3 of the ",
      {
        href: "https://www.darpa.mil/program/offensive-swarm-enabled-tactics",
        text: "OFFensive Swarm-Enabled Tactics (OFFSET)",
      },
      " project.",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Inria",
    location: "Sophia Antipolis Cedex, France",
    program: "GRAPHics and Design with hEterogenous COntent (GraphDeco) team",
    details: [
      "Degree: Doctorate of Computer Science",
      "Thesis: Towards editable radiance field representations through physically based materials and lighting.",
      "Expected Graduation: August 2029",
    ],
  },
  {
    institution: "University of Washington",
    location: "Seattle, Washington, USA",
    program: "Paul G. Allen School of Computer Science & Engineering",
    details: [
      "Major: Computer Science (MS)",
      "Graduated: June 2026",
      "GPA: 3.98",
    ],
  },
  {
    institution: "University of Washington",
    location: "Seattle, Washington, USA",
    program: "Paul G. Allen School of Computer Science & Engineering",
    details: [
      "Major: Computer Science (BS)",
      "Minor: Digital Arts & Experimental Media (DXARTS)",
      "With College Honors in Computer Science",
      "Graduated: June 2025",
      "GPA: 3.89",
    ],
  },
];

export const publications: Publication[] = [
  {
    title: "Warp-Level Culling for Efficient Blending in 3D Gaussian Splatting",
    venue:
      "Proceedings of the ACM on Computer Graphics and Interactive Techniques",
    citation: [
      "Kenneth Yang, George Drettakis, and Gilbert Bernstein. 2026. Warp-Level Culling for Efficient Blending in 3D Gaussian Splatting. Proc. ACM Comput. Graph. Interact. Tech. 9, 4, Article 54 (July 2026), 14 pages. ",
      {
        href: "https://doi.org/10.1145/3820019",
        text: "https://doi.org/10.1145/3820019",
      },
    ],
  },
  {
    title: "Evaluation of Version Control Merge Tools",
    venue:
      "ASE 2024: Proceedings of the 39th Annual International Conference on Automated Software Engineering",
    citation: [
      "Benedikt Schesch, Ryan Featherman, Kenneth J. Yang, Ben R. Roberts, and Michael D. Ernst. In ASE 2024: Proceedings of the 39th Annual International Conference on Automated Software Engineering, (Sacramento, CA, USA), Oct. 2024",
    ],
    extra: [
      "An appendix appeared as “Evaluation of Version Control Merge Tools (Appendix)” by Benedikt Schesch, Ryan Featherman, Kenneth J. Yang, Ben R. Roberts, and Michael D. Ernst. University of Washington Paul G. Allen School of Computer Science and Engineering technical report UW-CSE-24-09-01, (Seattle, WA, USA), Sep. 2024.",
    ],
  },
  {
    title:
      "Pinpoint: trajectory planning for multi-probe electrophysiology and injections in an interactive web-based 3D environment",
    venue: "eLife reviewed preprint (2023)",
    citation: [
      "Birman Daniel, Yang Kenneth J., West Steven J., Karsh Bill, Browning Yoni, the International Brain Laboratory, Siegle Joshua H., Steinmetz Nicholas A. (2023) Pinpoint: trajectory planning for multi-probe electrophysiology and injections in an interactive web-based 3D environment eLife 12:RP91662 ",
      {
        href: "https://doi.org/10.7554/eLife.91662.1",
        text: "https://doi.org/10.7554/eLife.91662.1",
      },
    ],
  },
];

export const conferences: DatedEntry[] = [
  {
    title: ["High Performance Graphics (HPG) 2026 — Paper, Presentation"],
    sub: ["Warp-Level Culling for Efficient Blending in 3D Gaussian Splatting"],
    date: "July 2026",
  },
  {
    title: ["Society for Neuroscience (SfN) 2025 — Poster, Exhibitor"],
    sub: [
      "Complete automation of simultaneous multi-region electrophysiology recordings",
    ],
    date: "November 2025",
  },
  {
    title: ["2025 UCL Neuropixels Workshop — Talk"],
    sub: [
      "Pinpoint, multi-probe automation tools, and remote-control demonstration",
    ],
    date: "October 2025",
  },
  {
    title: ["2025 Neuropixels and OpenScope Workshop — Talk"],
    sub: [
      "Pinpoint, multi-probe automation tools, and remote-control demonstration",
    ],
    date: "June 2025",
  },
  {
    title: [
      "39th IEEE/ACM International Conference on Automated Software Engineering (ASE 2024) — Paper",
    ],
    sub: ["Evaluation of Version Control Merge Tools"],
    date: "November 2024",
  },
  {
    title: ["Society for Neuroscience (SfN) 2024 — Poster, Exhibitor"],
    sub: [
      "Remote control and automation of simultaneous multi-region electrophysiology recordings",
    ],
    date: "October 2024",
  },
  {
    title: ["2024 Neuropixels and OpenScope Workshop — Talk"],
    sub: ["Pinpoint, automation tools, and remote-control demonstration"],
    date: "June 2024",
  },
  {
    title: [
      "2024 University of Washington Undergraduate Research Symposium — Poster",
    ],
    sub: [
      "Automating Multi-probe Electrophysiology Insertions for Simultaneous Multi-region Recordings",
    ],
    date: "May 2024",
  },
  {
    title: ["Society for Neuroscience (SfN) 2023 — Poster"],
    sub: [
      "Automating Multi-probe Electrophysiology Insertions for Simultaneous Multi-region Recordings",
    ],
    date: "November 2023",
  },
  {
    title: ["2023 Neuropixels and OpenScope Workshop — Talk"],
    sub: ["Pinpoint, automation tools, and remote-control demonstration"],
    date: "June 2023",
  },
  {
    title: [
      "2023 University of Washington Undergraduate Research Symposium — Poster",
    ],
    sub: [
      "Automating Multi-probe Insertions to Improve the Efficiency and Reproducibility of Electrophysiology Experiments",
    ],
    date: "May 2023",
  },
  {
    title: [
      "2023 Allen School Undergraduate and Master's Research Showcase – Poster",
    ],
    sub: [
      "Automating Multi-probe Insertions to Improve the Efficiency and Reproducibility of Electrophysiology Experiments",
    ],
    date: "May 2023",
  },
];

export const fellowships: DatedEntry[] = [
  {
    title: ["Washington Research Foundation (WRF) Fellowship"],
    sub: [
      "Complete Automation of Simultaneous Multi-region Electrophysiology Recordings",
    ],
    date: "August 2024 — June 2025",
  },
  {
    title: ["Mary Gates Research Scholarship"],
    sub: ["Pinpoint: Electrophysiology Planning and Automation Tool"],
    date: "March 2023 — June 2023",
  },
];

export const awards: DatedEntry[] = [
  {
    title: ["Outstanding Computer Science & Engineering Senior Award"],
    date: "June 2025",
  },
  {
    title: ["TreeHacks 2025 Edge AI Track 1st Place Winner"],
    sub: [
      { href: "https://devpost.com/software/survivex", text: "SurviveX" },
      ": Your hands-free conversational survival assistant.",
    ],
    date: "February 2025",
  },
  {
    title: [
      {
        href: "https://cra.org/crae/awards/cra-outstanding-undergraduate-researchers/",
        text: "CRA Outstanding Undergraduate Researcher Award",
      },
      " 2024 — 2025",
    ],
    sub: ["Honorable Mention"],
    date: "December 2024",
  },
  {
    title: [
      {
        href: "https://www.hackster.io/contests/amd2023",
        text: 'AMD & Hackster.io "Pervasive AI Developer Contest with AMD"',
      },
      ": Generative AI - Radeon Pro W7900 3rd Place",
    ],
    sub: [
      {
        href: "https://www.hackster.io/Microbob/blender-ai-assistant-4a6332",
        text: "Blender AI Assistant",
      },
    ],
    date: "October 2024",
  },
  {
    title: ["DubHacks 2023: Best Use of GitHub"],
    sub: [
      {
        href: "https://github.com/PearPantry/pearpantry.github.io",
        text: "PearPantry: Pantry and grocery management system",
      },
    ],
    date: "December 2023",
  },
  {
    title: [
      "Google Developers Solution Challenge (GDSC) 2023: Top 100 Finalists",
    ],
    sub: [
      {
        href: "https://github.com/getgoji/goji-chrome-extension",
        text: "Goji: A Chrome extension that helps you see how sustainable your favorite fashion brands are!",
      },
    ],
    date: "April 2023",
  },
  {
    title: ["DubHacks 2022: Track Finalist"],
    sub: [
      {
        href: "https://github.com/getgoji/goji-chrome-extension",
        text: "Goji: A Chrome extension that helps you see how sustainable your favorite fashion brands are!",
      },
    ],
    date: "December 2022",
  },
  {
    title: ["UW Maker Summit 2022: 2nd place short-form video"],
    sub: [
      {
        href: "https://youtube.com/shorts/i2U1t04zpRg?feature=share",
        text: "Traveling to a new world",
      },
    ],
    date: "April 2022",
  },
  {
    title: [
      {
        href: "https://itch.io/jam/the-completion-jam",
        text: "Deynum Studios' The Completion Jam",
      },
      ": 1st Place Gameplay (3rd Place Overall)",
    ],
    sub: [
      {
        href: "https://option2games.itch.io/spectral-shift",
        text: "Spectral Shift",
      },
    ],
    date: "January 2021",
  },
  {
    title: [
      {
        href: "https://www.hackster.io/contests/maximunleash#category-56",
        text: 'Maxim Integrated & Hackster.io "Unleash Invisible Intelligence"',
      },
      ": Sports & Fashion 1st Place",
    ],
    sub: [
      {
        href: "https://www.hackster.io/Microbob/invyu-the-maker-s-wearable-heads-up-display-5334ff",
        text: "InVyu: The Maker's Wearable Heads-Up Display",
      },
    ],
    date: "August 2018",
  },
  {
    title: [
      {
        href: "https://www.hackster.io/contests/onion#category-219",
        text: 'Onion.io & Hackster.io "Onion.io Presents the Summer \'17 Omega-thon"',
      },
      ": 3rd Place",
    ],
    sub: [
      {
        href: "https://www.hackster.io/Microbob/whatyouneed-b63b8f",
        text: "WhatYouNeed",
      },
    ],
    date: "September 2017",
  },
  {
    title: [
      {
        href: "https://www.hackster.io/contests/EarthDayPlanetPulse#category-211",
        text: 'Onion.io & Hackster.io "Onion.io Presents the Summer \'17 Omega-thon"',
      },
      ": 3rd Place Student",
    ],
    sub: [
      {
        href: "https://www.hackster.io/Microbob/enlight-sunset-v1-dcb35e",
        text: "EnLight (Sunset) v1",
      },
    ],
    date: "August 2017",
  },
  {
    title: [
      {
        href: "https://www.hackster.io/contests/HomeandOfficeFuture#category-179",
        text: 'MediaTek Labs & Hackster.io "The Future of Smart Home and Office is Here!"',
      },
      ": 1st Place Project Americas Region",
    ],
    sub: [
      {
        href: "https://www.hackster.io/Microbob/eud1-dev-cbef0c",
        text: "EUD1_Dev",
      },
    ],
    date: "April 2017",
  },
];

export const resumeEducation: ResumeEducationEntry[] = [
  {
    institution: {
      href: "https://inria.fr/en",
      text: "French Institute for Research in Computer Science and Automation (INRIA)",
    },
    date: "Graduating: August 2029",
    lines: [
      "Degree: Doctorate of Computer Science",
      "Team: GraphDeco",
      "Thesis: Towards editable radiance field representations through physically based materials and lighting.",
    ],
  },
  {
    institution: {
      href: "https://www.washington.edu/",
      text: "University of Washington (Seattle)",
    },
    date: "BS: June 2025, MS: June 2026",
    lines: [
      "Major, Minor: Computer Science (BS) with College Honors, Digital Arts & Experimental Media (DXARTS)",
    ],
  },
];

export const resumePublications: Publication[] = [
  publications[0],
  publications[1],
  {
    ...publications[2],
    citation: [
      "Birman Daniel, Yang Kenneth J., West Steven J., Karsh Bill, Browning Yoni, the International Brain Laboratory, Siegle Joshua H., Steinmetz Nicholas A. (2023) Pinpoint: trajectory planning for multi-probe electrophysiology and injections in an interactive web-based 3D environment eLife 12:RP91662 ",
      {
        href: "https://doi.org/10.7554/eLife.91662.1",
        text: "https://doi.org/10.7554/eLife.91662.1",
      },
    ],
  },
];

export const resumeWork: ResumeWorkEntry[] = [
  {
    title: "Predoctorate Graphics Research Internship",
    adviser:
      "Advised by Dr. George Drettakis (INRIA GraphDeco) and Professor Gilbert Bernstein (UW PLSE/GRAIL)",
    start: "March 2024",
    end: "June 2026",
    bullets: [
      {
        segments: [
          "Optimize rendering kernels to accelerate ",
          {
            href: "https://github.com/nerficg-project/faster-gaussian-splatting/tree/3cb0b755e2166b04a874a870e04dccd7eca6aec3",
            text: "3D Gaussian Splatting's rasterizer",
          },
          ".",
        ],
        tags: ["CUDA", "C++"],
      },
      {
        segments: [
          "Develop novel algorithms for rasterizing millions of transparencies.",
        ],
        tags: ["Python"],
      },
    ],
  },
  {
    title: "Software Research Assistant",
    adviser:
      "Advised by Professor Nicholas Steinmetz (UW Neurobiology) and Dr. Daniel Birman (Allen Institute for Neural Dynamics)",
    start: "June 2022",
    end: "October 2025, June 2026 — August 2026",
    bullets: [
      {
        segments: [
          "Developed ",
          {
            href: "https://github.com/AllenNeuralDynamics/pinpoint",
            text: "Pinpoint V (v5)",
          },
          ", a next-generation in vivo electrophysiology planning and automation tool.",
        ],
        tags: ["Vue"],
      },
      {
        segments: [
          "Developed surgery automation system for ",
          {
            href: "https://pinpoint.virtualbrainlab.org/",
            text: "Pinpoint v2/v3",
          },
          " (see Pinpoint).",
        ],
        tags: ["Vue", "Unity", "C#"],
      },
      {
        segments: [
          "Developed ",
          {
            href: "https://ephys-link.virtualbrainlab.org/",
            text: "Ephys Link",
          },
          ", an open-source communication platform for electrophysiology manipulators and client software.",
        ],
        tags: ["Python"],
      },
      {
        segments: ["Built Pinpoint v2/v3's website."],
        tags: ["Astro", "Tailwind"],
      },
      {
        segments: [
          "Presented posters and exhibits at the ",
          { href: "https://www.sfn.org/", text: "Society for Neuroscience" },
          " (SfN) 2023, 2024, and 2025 conferences.",
        ],
        tags: [],
      },
      {
        segments: [
          "Taught workshops and webinars at The Allen Institute and University College London.",
        ],
        tags: [],
      },
    ],
  },
];

export const resumeFellowshipsAndAwards: FellowshipAwardRow[] = [
  {
    date: "2024 — 2025",
    text: [
      {
        href: "https://www.washington.edu/undergradresearch/academic-year-programs/wrff/",
        text: "Washington Research Foundation Fellowships",
      },
    ],
  },
  {
    date: "2023",
    text: [
      {
        href: "https://expd.uw.edu/mge/apply/research/",
        text: "Mary Gates Research Scholarship",
      },
    ],
  },
  {
    date: "2024 — 2025",
    text: [
      {
        href: "https://cra.org/crae/awards/cra-outstanding-undergraduate-researchers/",
        text: "CRA Outstanding Undergraduate Researcher Award",
      },
      " Honorable Mention",
    ],
  },
  {
    date: "2024 — 2025",
    text: ["Outstanding Computer Science & Engineering Senior Award"],
  },
];

export const resumeAchievements: Achievement[] = [
  {
    segments: [
      { href: "https://devpost.com/software/survivex", text: "SurviveX" },
      ": 1st place Edge AI track at ",
      {
        href: "https://treehacks-2025.devpost.com/",
        text: "Stanford TreeHacks 2025",
      },
      ".",
    ],
    tags: ["Swift", "iOS", "visionOS", "Llama 3.2"],
  },
  {
    segments: [
      {
        href: "https://www.hackster.io/Microbob",
        text: "Hardware/software hackathon portfolio",
      },
      " (6 hackathon awards, including AMD, Intel, and Arduino).",
    ],
    tags: ["Arduino"],
  },
  {
    segments: ["2023 — 2025 UW Swim Club captain."],
    tags: [],
  },
  {
    segments: [
      {
        href: "https://kennethjyang.pixieset.com/",
        text: "Professional photography",
      },
      " & ",
      { href: "https://www.instagram.com/kennethy58/", text: "creative work" },
      ".",
    ],
    tags: ["Blender", "Adobe Creative Cloud", "Photography"],
  },
];
