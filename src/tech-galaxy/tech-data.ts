import {
  siBurpsuite,
  siC,
  siCplusplus,
  siFlutter,
  siGit,
  siIntellijidea,
  siLinux,
  siMetasploit,
  siPycharm,
  siPython,
  siWireshark
} from "simple-icons";
import type { Technology } from "./types";

const visualStudioCodePath = "M68.0171 95.3445C69.529 95.9335 71.2532 95.8957 72.7793 95.1614L92.544 85.651C94.6209 84.6516 95.9417 82.5497 95.9417 80.2437V15.7568C95.9417 13.4508 94.6209 11.3489 92.5441 10.3495L72.7792 0.838806C70.7764 -0.124924 68.4325 0.111129 66.6746 1.38907C66.4235 1.57162 66.1844 1.77545 65.9599 2.00008L28.1225 36.5198L11.6413 24.0092C10.1071 22.8447 7.96114 22.9401 6.53621 24.2363L1.25016 29.0447C-0.4928 30.6302 -0.494797 33.3722 1.24584 34.9603L15.5389 48.0001L1.24584 61.0399C-0.494797 62.6279 -0.4928 65.37 1.25016 66.9555L6.53621 71.7639C7.96114 73.0601 10.1071 73.1555 11.6413 71.9909L28.1225 59.4804L65.9599 94.0001C66.5584 94.599 67.2612 95.05 68.0171 95.3445ZM71.9562 26.207L43.2464 48.0001L71.9562 69.7932V26.207Z";

export const technologies: Technology[] = [
  {
    id: "c",
    name: "C",
    category: "Programming Languages",
    description: "A foundational language for learning programming and low-level concepts.",
    iconPath: siC.path,
    iconColor: "#a8c9ff",
    usageContext: "Used in the University Course Registration System project."
  },
  {
    id: "cpp",
    name: "C++",
    category: "Programming Languages",
    description: "A general-purpose language used for coursework and algorithmic problem solving.",
    iconPath: siCplusplus.path,
    iconColor: "#65aaff",
    usageContext: "Used in the Scholarship Allocation System project."
  },
  {
    id: "python",
    name: "Python",
    category: "Programming Languages",
    description: "A versatile language used for scripting, automation and data-focused projects.",
    iconPath: siPython.path,
    iconColor: `#${siPython.hex}`,
    usageContext: "Used in JARVIS Assistant and Image Compression Using SVD."
  },
  {
    id: "vscode",
    name: "Visual Studio Code",
    category: "Development Tools",
    description: "A source-code editor with extensions for editing, debugging and working across languages.",
    iconPath: visualStudioCodePath,
    iconColor: "#28a8f2",
    iconViewBoxSize: 96,
    iconFillRule: "evenodd"
  },
  {
    id: "pycharm",
    name: "PyCharm",
    category: "Development Tools",
    description: "A Python-focused integrated development environment from JetBrains.",
    iconPath: siPycharm.path,
    iconColor: "#f5f5f5"
  },
  {
    id: "intellij-idea",
    name: "IntelliJ IDEA",
    category: "Development Tools",
    description: "A JetBrains integrated development environment for JVM and other languages.",
    iconPath: siIntellijidea.path,
    iconColor: "#f5f5f5"
  },
  {
    id: "data-structures",
    name: "Data Structures",
    category: "Computer Science Foundations",
    description: "Core structures for organizing and working with data.",
    iconPath: "M5 5h5v5H5z M14 5h5v5h-5z M5 14h5v5H5z M14 14h5v5h-5z M10 7.5h4 M7.5 10v4 M16.5 10v4 M10 16.5h4",
    iconColor: "#c5ff00",
    iconStyle: "line"
  },
  {
    id: "algorithms",
    name: "Algorithms",
    category: "Computer Science Foundations",
    description: "Step-by-step methods for solving computational problems.",
    iconPath: "M4 6h5v5H4z M15 13h5v5h-5z M9 8.5h3a3 3 0 0 1 3 3v1.5 M12 11l3 3 3-3",
    iconColor: "#00e7ff",
    iconStyle: "line"
  },
  {
    id: "git",
    name: "Git",
    category: "Tools & Platforms",
    description: "A distributed version control system for tracking changes in code.",
    iconPath: siGit.path,
    iconColor: `#${siGit.hex}`
  },
  {
    id: "linux",
    name: "Linux",
    category: "Operating Systems",
    description: "An open-source, Unix-like operating system used across servers, desktops and development environments.",
    iconPath: siLinux.path,
    iconColor: `#${siLinux.hex}`
  },
  {
    id: "wireshark",
    name: "Wireshark",
    category: "Cybersecurity & Network Tools",
    description: "A network protocol analyzer for inspecting and understanding network traffic.",
    iconPath: siWireshark.path,
    iconColor: `#${siWireshark.hex}`
  },
  {
    id: "burp-suite",
    name: "Burp Suite",
    category: "Cybersecurity & Network Tools",
    description: "A web application security testing platform with tools for inspecting HTTP traffic.",
    iconPath: siBurpsuite.path,
    iconColor: `#${siBurpsuite.hex}`
  },
  {
    id: "metasploit",
    name: "Metasploit",
    category: "Cybersecurity & Network Tools",
    description: "A penetration testing framework used to assess and validate security controls.",
    iconPath: siMetasploit.path,
    iconColor: `#${siMetasploit.hex}`
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "Frameworks & UI",
    description: "A UI toolkit for building applications for multiple platforms from a shared codebase.",
    iconPath: siFlutter.path,
    iconColor: "#59b5ff"
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity Fundamentals",
    category: "Cybersecurity",
    description: "Foundational security concepts that support ongoing cybersecurity learning.",
    iconPath: "M12 2 4 5v6c0 5.1 3.4 8.8 8 11 4.6-2.2 8-5.9 8-11V5l-8-3z M9 12l2 2 4-4",
    iconColor: "#c5ff00",
    iconStyle: "line"
  }
];
