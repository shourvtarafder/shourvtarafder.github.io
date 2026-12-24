import { Fragment, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import "@/academic.css";

import profilePhoto from "@/assets/profile-photo.webp";
import imgMarsRover from "@/assets/project-mars-rover-real.jpg";
import imgBraille from "@/assets/project-braille.jpg";
import imgWallclimb from "@/assets/project-wallclimb.jpg";
import gifWallclimb from "@/assets/wallclimb-demo.webp";
import vidAmr from "@/assets/amr-demo.mp4";
import imgAmr from "@/assets/amr-poster.jpg";
import figAmr from "@/assets/amr-fig3-rmse.png";
import awardWice from "@/assets/award-wice.jpg";
import awardGric from "@/assets/award-gric.jpg";
import awardNasa from "@/assets/award-nasa.jpg";
import awardCrackCage from "@/assets/award-crackcage.jpg";
import awardTechday from "@/assets/award-techday.jpg";
import awardHult from "@/assets/award-hult.jpg";
import awardIct from "@/assets/award-ict.jpg";
import awardIeb from "@/assets/award-ieb.jpg";
import awardCes from "@/assets/award-ces.jpg";
import awardSciblitz from "@/assets/award-sciblitz.jpg";
import awardItbi from "@/assets/award-itbi.jpg";
import teachDronex from "@/assets/teach-dronex-asrro.jpg";
import teachDroneRma from "@/assets/teach-drone-rma.jpg";
import teachArduino from "@/assets/teach-arduino-rma.jpg";
import teachSinc from "@/assets/teach-sinc-course.jpg";
import teachItbi from "@/assets/teach-drone-itbi-uctc.jpg";

/* ---------- Content (edit here) ---------- */

const EMAIL = "shourv.contact@gmail.com";
const PHONE = "+880 1521-726175";

const links = [
  { label: "CV", href: "./cv.html" },
  { label: "Email", href: `mailto:${EMAIL}` },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=jKD6HnAAAAAJ&hl=en" },
  { label: "GitHub", href: "https://github.com/shourv2003" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shourvtarafder" },
];

const news = [
  { date: "2026", text: <>Paper on an ultra-low-cost wall-climbing robot for crack detection <b>accepted at IROS 2026</b>, Pittsburgh, USA.</> },
  { date: "2026", text: <>OpenBraille selected for the <b>Bangladesh Innovates Pavilion at CES 2027</b>, Las Vegas, USA.</> },
  { date: "2026", text: <><b>Champion</b>, Bangladesh ICT &amp; Innovation Award 2026.</> },
  { date: "2026", text: <><b>Silver Medal</b>, 8th World Invention and Innovation Exhibition 2026, IoT &amp; Robotics segment.</> },
  { date: "2026", text: <><b>2nd Runner-Up</b>, Startup League (international round), Global Robotics Innovation Championship 2026.</> },
  { date: "2026", text: <>Elected <b>Vice Chair (Technical)</b>, IEEE Robotics and Automation Society, CUET Student Branch (2026–27).</> },
  { date: "2026", text: <>Joined Prof. Muhammad Ahsan Ullah's group at CUET as an <b>Undergraduate Research Assistant</b>.</> },
  { date: "2026", text: <>First-author paper on encoder, inertial, and sensor-fusion odometry for a low-cost mobile robot <b>accepted at ICCIT 2026</b>, Cox's Bazar.</> },
  { date: "2026", text: <>Paper on ESP32-based wireless remote actuation <b>accepted at ECCT 2026</b>.</> },
  { date: "Apr 2026", text: <>Industrial training at <b>Robi Axiata PLC.</b>, Dhaka.</> },
  { date: "2025", text: <>Our team placed <b>5th worldwide</b> at the Mars Autonomous Rover Rally Design Challenge 2025, Texas A&amp;M University.</> },
  { date: "2025", text: <>XAI-6G paper <b>accepted at ICCIT 2025</b>.</> },
];


type Pub = { title: string; authors?: string[]; venue: string; status: "Accepted" | "Under Review"; img?: string; links?: { label: string; href: string }[]; bib?: string };

const conferences: Pub[] = [
  { title: "Design and Implementation of an Ultra-Low-Cost Wall-Climbing Robot for Infrastructure Crack Detection", authors: ["M. Modak", "S. C. Pretom", "Shourv Tarafder", "D. S. Drew"], venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS 2026), Pittsburgh, USA", status: "Accepted", img: gifWallclimb,
    links: [{ label: "PDF", href: "https://arxiv.org/pdf/2609.26130" }, { label: "arXiv", href: "https://arxiv.org/abs/2609.26130" }, { label: "Project", href: "#p-wallclimb" }, { label: "Video", href: "https://youtu.be/UgxEwIXa3jM" }, { label: "Code", href: "https://github.com/shourv2003/Wall-Climbing-Car" }],
    bib: `@inproceedings{modak2026wallclimbing,
  title     = {Design and Implementation of an Ultra-Low-Cost Wall-Climbing Robot for Infrastructure Crack Detection},
  author    = {Modak, Mrinmoy and Pretom, Supreyo Chakravorty and Tarafder, Shourv and Drew, Daniel S.},
  booktitle = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  address   = {Pittsburgh, USA},
  year      = {2026},
  eprint    = {2609.26130},
  archivePrefix = {arXiv}
}` },
  { title: "XAI-6G: Stacked Ensemble Learning with Derived Features and SHAP–LIME Explainability for Spectral Efficiency Prediction in mmWave Networks", authors: ["S. Singha", "Shourv Tarafder", "D. Chakraborty", "T. R. Dey", "A. Chowdhury"], venue: "ICCIT 2025", status: "Accepted",
    bib: `@inproceedings{singha2025xai6g,
  title     = {{XAI-6G}: Stacked Ensemble Learning with Derived Features and {SHAP--LIME} Explainability for Spectral Efficiency Prediction in {mmWave} Networks},
  author    = {Singha, S. and Tarafder, Shourv and Chakraborty, D. and Dey, T. R. and Chowdhury, A.},
  booktitle = {International Conference on Computer and Information Technology (ICCIT)},
  year      = {2025}
}` },
  { title: "A Low-Cost ESP32-Based Bluetooth Wireless Remote Actuation System for IoT Applications", venue: "ECCT 2026", status: "Accepted" },
  { title: "Experimental Evaluation of Encoder, Inertial, and Sensor-Fusion Odometry for a Low-Cost Mobile Robot on Two Indoor Surfaces", authors: ["Shourv Tarafder", "Atiqur Rahman", "Pantin Haldar", "Sanjoy Das", "Muhammad Ahsan Ullah"], venue: "29th International Conference on Computer and Information Technology (ICCIT 2026), Cox's Bazar, Bangladesh", status: "Accepted", img: figAmr,
    links: [{ label: "PDF", href: "./papers/Tarafder_ICCIT2026_Odometry.pdf" }, { label: "Project", href: "#p-amr" }],
    bib: `@inproceedings{tarafder2026odometry,
  title     = {Experimental Evaluation of Encoder, Inertial, and Sensor-Fusion Odometry for a Low-Cost Mobile Robot on Two Indoor Surfaces},
  author    = {Tarafder, Shourv and Rahman, Atiqur and Haldar, Pantin and Das, Sanjoy and Ullah, Muhammad Ahsan},
  booktitle = {29th International Conference on Computer and Information Technology (ICCIT)},
  address   = {Cox's Bazar, Bangladesh},
  year      = {2026}
}` },
];

const journals: Pub[] = [
  { title: "OpenBraille: An Open-Source Cartesian Braille Embosser Using Solenoid-Based Impact Actuation and Multilingual Software", venue: "HardwareX, Elsevier", status: "Under Review", img: imgBraille, links: [{ label: "Dataset", href: "https://doi.org/10.17632/gnh8xnshtb.1" }, { label: "Project", href: "#p-braille" }] },
];

const ongoing = [
  {
    title: "Fault-Aware Vision-Language-Action and World-Action Models for Reliable Robot Behavior",
    meta: "Ongoing research · 2026 –",
    desc: "Investigating how vision-language-action (VLA) policies and world-action models (WAM) can anticipate, detect, and recover from execution faults, so that learned robot behavior stays reliable outside controlled lab settings. More details coming soon.",
  },
];

const thesis = {
  title: "Execution-Risk-Aware Adaptive Global Planner Selection for Reliable Navigation of a Differential-Drive Robot",
  bullets: [
    "Developing a ROS 2-based autonomous navigation framework integrating LiDAR, IMU, wheel encoders, and controllers.",
    "Evaluating six global planners (A*, Dijkstra, Theta*, Hybrid A*, RRT, and RRT*) for indoor navigation.",
    "Investigating AMCL localization failures, EKF-based sensor fusion, and execution-risk-aware adaptive planner selection.",
  ],
};

type Project = { id: string; spec: [string, string][]; video?: string; fig?: { src: string; cap: string }; title: string; role: string; desc: string; hl?: string; img?: string; tags: string[]; links?: { label: string; href: string }[] };

const projects: Project[] = [
  {
    id: "p-wallclimb",
    spec: [["Platform", "BLDC-powered climber with suction-based adhesion"], ["Perception", "EfficientNet-B0, YOLOv8 crack localization and severity classification"], ["Compute", "Raspberry Pi"], ["Comms", "Wi-Fi reporting"]],
    title: "Wall-Climbing Crack Detection Robot",
    role: "Hardware + Embedded AI · 2025 – 2026",
    desc: "Designed and fabricated a BLDC-powered wall-climbing robot with suction-based adhesion for automated structural crack inspection on vertical concrete, bridge, and painted surfaces. EfficientNet-B0 and YOLOv8 on a Raspberry Pi provide real-time crack localization and severity classification, with Wi-Fi reporting.",
    hl: "Accepted at IROS 2026, Pittsburgh, USA",
    img: gifWallclimb,
    tags: ["BLDC", "Suction Adhesion", "Computer Vision", "YOLOv8", "EfficientNet-B0", "Raspberry Pi"],
    links: [{ label: "Paper", href: "https://arxiv.org/pdf/2609.26130" }, { label: "Video", href: "https://youtu.be/UgxEwIXa3jM" }, { label: "Code", href: "https://github.com/shourv2003/Wall-Climbing-Car" }],
  },
  {
    id: "p-braille",
    spec: [["Mechanism", "XY gantry: NEMA17 steppers, lead screw, linear rails"], ["Actuation", "Solenoid impact head"], ["Control", "Arduino Uno + CNC Shield + A4988"], ["Cost", "~$60 bill of materials"]],
    title: "Low-Cost Multilingual Braille Embosser (OpenBraille)",
    role: "UGC-Funded Research Project · Supervisor: Prof. M. A. Ullah, CUET · 2026",
    desc: "An open-source Cartesian Braille embosser supporting English Grade-1 and Bangla Braille at an approximate BOM of $60. Full system design: XY gantry (NEMA17 steppers, lead screw, linear rails), solenoid impact head, and A4988 + CNC Shield + Arduino Uno control.",
    hl: "Selected for the Bangladesh Innovates Pavilion at CES 2027, Las Vegas · Manuscript under review at HardwareX",
    img: imgBraille,
    tags: ["Embedded", "Open Source", "Assistive Tech", "Mechatronics"],
    links: [{ label: "Dataset", href: "https://doi.org/10.17632/gnh8xnshtb.1" }, { label: "Publication", href: "#publications" }],
  },
  {
    id: "p-amr",
    spec: [["Compute", "Raspberry Pi 5"], ["Framework", "ROS 2 (Jazzy), Nav2, SLAM Toolbox"], ["Sensing", "RPLIDAR A1, IMU, wheel encoders"], ["Localization", "AMCL, EKF sensor fusion"], ["Global planners", "A*, Dijkstra, Theta*, Hybrid A*, RRT, RRT*"]],
    title: "Autonomous Mobile Robot",
    role: "ROS 2 navigation · 2026",
    desc: "A differential-drive mobile robot running ROS 2 on a Raspberry Pi 5, with LiDAR-based SLAM, AMCL localization, EKF fusion of IMU and wheel odometry, and a set of global planners compared for reliable indoor navigation.",
    hl: "Paper accepted at ICCIT 2026",
    video: vidAmr,
    img: imgAmr,
    tags: ["Raspberry Pi 5", "ROS 2", "Nav2", "SLAM", "Path Planning"],
    links: [{ label: "Paper", href: "./papers/Tarafder_ICCIT2026_Odometry.pdf" }, { label: "Publication", href: "#publications" }],
  },
  {
    id: "p-rover",
    spec: [["Power", "48V LiPo distribution with BMS"], ["Drive", "BLDC motor controllers, encoder odometry"], ["Sensing", "9-DOF IMU, Intel RealSense depth camera"], ["Autonomy", "ROS 2, slam_toolbox, Nav2, Behavior Tree planner"], ["Comms", "900 MHz RF with e-stop logic"]],
    title: "Mars Rover — CUET MONGOLCHARI",
    role: "Co-Founder & Electrical Team Lead · 2023 – 2026",
    desc: "Co-founded CUET's first Mars rover team and led its electrical architecture (48V LiPo + BMS, BLDC controllers, encoder odometry, 9-DOF IMU, 900 MHz RF). Built autonomous navigation on ROS 2 with slam_toolbox SLAM, Intel RealSense depth camera integration, and the Nav2 stack.",
    hl: "5th place worldwide, Mars Autonomous Rover Rally Design Challenge 2025 (Texas A&M)",
    img: imgMarsRover,
    tags: ["ROS 2", "SLAM", "Nav2", "Intel RealSense", "BLDC", "48V Power"],
    links: [{ label: "Team page", href: "https://www.facebook.com/cuetmongolchari" }],
  },
];

type Other = { year: string; title: string; cat: string; role?: string; desc?: string; hl?: string; spec?: [string, string][]; img?: string; links?: { label: string; href: string }[] };

const otherProjects: Other[] = [
  { year: "2026", title: "UAV Design for Surveillance & Mapping", cat: "Drones", role: "Aerial Systems Lead · 2026", desc: "A fixed-wing UAV platform for surveillance and mapping, integrating autopilot control, sensor fusion, and stable telemetry, with flight planning and data capture for accurate terrain mapping in complex field environments.", hl: "Completed autonomous mapping missions with sub-meter geolocation accuracy", spec: [["Airframe", "Fixed-wing UAV"], ["Control", "Autopilot, sensor fusion"], ["Data", "Telemetry, flight planning, mapping capture"]], links: undefined },
  { year: "2026", title: "Precision Pen Plotter from Scratch", cat: "Mechatronics", role: "Motion Control Project · 2026", desc: "A 2-axis pen plotter using stepper-motor motion control, focused on accuracy, repeatability, and smooth trajectories: PID motion refinement, rigid gantry design, and G-code inspired path interpolation.", hl: "Sub-0.5 mm plot accuracy over extended runs", spec: [["Drive", "2-axis stepper-motor gantry"], ["Control", "PID refinement, G-code inspired interpolation"], ["Accuracy", "Sub-0.5 mm over extended runs"]], links: undefined },
  { year: "2025–26", title: "STARLAP Rocket — Avionics & Recovery", cat: "Aerospace", role: "Electrical Team Member · ASRRO, CUET · 2025 – 2026", desc: "A custom long-range RF ignition system for remote rocket fuel ignition with fail-safe arming logic and hardware interlock, plus barometric apogee detection and a parachute deployment circuit for safe payload descent and recovery. Also designed the avionics PCB, on-board power management, and telemetry data logging.", hl: undefined, spec: [["Ignition", "Long-range RF, fail-safe arming, hardware interlock"], ["Recovery", "Barometric apogee detection, parachute deployment"], ["Electronics", "Avionics PCB, power management, telemetry logging"]], links: undefined },
  { year: "2025", title: "EMG-Driven Bionic Arm", cat: "Biomedical", role: "Biomedical Systems · 2025", desc: "An EMG-driven bionic arm prototype with real-time muscle signal acquisition, adaptive filtering, and smooth servo motion control. Signal-to-action mapping supports multiple grasp patterns.", hl: "Stable EMG control across five grasp modes", spec: [["Sensing", "Real-time EMG acquisition, adaptive filtering"], ["Actuation", "Servo motion control"], ["Control", "Signal-to-action mapping, five grasp modes"]], links: [{ label: "LinkedIn", href: "https://www.linkedin.com/posts/shourvtarafder_robotics-humanoidrobotics-assistivetechnology-ugcPost-7441850593326919681-hBN7/" }] },
  { year: "2025", title: "Predictive Hypoglycemia Detection with Embedded Control & IoT Alerts", cat: "Biomedical IoT" },
  { year: "2025", title: "ESP32-Based Bluetooth Wireless Remote Actuation System for IoT Applications", cat: "IoT" },
  { year: "2025", title: "Apogee Detection Device for Rocket Parachute Deployment", cat: "Aerospace" },
  { year: "2025", title: "Automatic Anesthesia Injection System", cat: "Biomedical" },
  { year: "2024", title: "NRZ-I Encoder System — Design & Implementation", cat: "Digital Systems" },
  { year: "2024", title: "940 kVA, 6.6 kV/415 V Delta–Star Distribution Transformer (AutoCAD)", cat: "Power Systems" },
];

const experience = [
  {
    title: "Undergraduate Research Assistant", org: "Chittagong University of Engineering & Technology (CUET) · Supervisor: Prof. Muhammad Ahsan Ullah, Dept. of EEE", date: "Mar 2026 – Oct 2026",
    bullets: [
      "Designed and developed a UGC-funded, open-source Cartesian Braille embosser supporting English Grade-1 and Bangla Braille, with an approximate BOM of $60. Selected for the Bangladesh Innovates Pavilion at CES 2027, Las Vegas, USA.",
      "Architected the full hardware stack: NEMA17 steppers on an XY gantry with lead-screw drive, 12V solenoid impact head, Arduino Uno + CNC Shield + A4988 drivers, and a regulated 12V/5V split power rail with fuse protection.",
    ],
  },
  {
    title: "Co-Founder & Electrical Team Lead", org: "CUET MONGOLCHARI — Mars Rover Team", date: "2023 – 2026",
    bullets: [
      "Co-founded CUET's first Mars rover team, establishing its initial organizational structure, securing university funding, and recruiting a 30-member interdisciplinary team.",
      "Led the full electrical architecture: 48V LiPo distribution with BMS, BLDC motor controllers, encoder odometry, 9-DOF IMU, and 900 MHz RF long-range comms with e-stop logic.",
      "Built autonomous navigation on ROS 2 with slam_toolbox SLAM, Intel RealSense depth camera integration, and Nav2, placing 5th worldwide at the Mars Autonomous Rover Rally Design Challenge 2025.",
    ],
  },
  {
    title: "Founder & Lead Robotics Engineer", org: "SINC Robotics, Chittagong", date: "2023 – Present",
    bullets: [
      "Delivering end-to-end development of low-cost intelligent robotic systems spanning mechanical, embedded, perception, and autonomous control.",
      "Delivers training in ROS 2, SLAM, embedded AI, and autonomous systems; reached 200+ engineering students nationwide through courses.",
    ],
  },
  {
    title: "Industrial Trainee", org: "Robi Axiata PLC., Dhaka", date: "Apr 2026",
    bullets: ["Practical exposure to real-time network operations, adaptive transmission technologies, and large-scale telecom workflow."],
  },
];

type Award = { year: string; rank: string; title: string; org: string; desc?: string; img?: string };

const awards: Award[] = [
  { year: "2026", rank: "Champion", title: "Bangladesh ICT & Innovation Award 2026", org: "Bangladesh ICT & Innovation Awards", desc: "Champion for the Sinc V-1 Braille Embosser, selected from 355 projects nationwide.", img: awardIct },
  { year: "2026", rank: "Selected", title: "Bangladesh Innovates Pavilion, CES 2027", org: "Las Vegas, USA", desc: "The Sinc Robotics Braille Printer was selected as one of 16 innovations to represent Bangladesh at CES 2027.", img: awardCes },
  { year: "2026", rank: "Champion", title: "Project Showcase — SCIBLITZ 2.0", org: "IEEE CUET Student Branch", desc: "First place in the Project Showcase segment of SCIBLITZ 2.0, presented by SheSTEM in association with IEEE CUET Student Branch.", img: awardSciblitz },
  { year: "2026", rank: "3rd Prize", title: "Project Competition 2026", org: "The Institution of Engineers, Bangladesh (IEB)", desc: "3rd place (Tk. 35,000) among 35 elite engineering projects nationwide at the IEB Job Fair & Project Competition 2026.", img: awardIeb },
  { year: "2026", rank: "3rd Runner-Up", title: "Student Startup Pitch Fest — From Idea to Incubation", org: "IT Business Incubator (ITBI), CUET", desc: "3rd place for team Sinc Robotics in the ITBI Student Startup Pitch Fest 2026, in association with the Adiplo StartUp Program and sponsored by BdREN and UCC.", img: awardItbi },
  { year: "2025", rank: "5th Place — Worldwide", title: "NASA Mars Rover Rally 2025", org: "Texas A&M University", desc: "Autonomous ROS 2 rover with SLAM, navigation, and manipulation. 50 international university teams including MIT, ETH Zurich affiliates, and top IITs.", img: awardNasa },
  { year: "2026", rank: "2nd Runner-Up", title: "Startup League — International Round", org: "Global Robotics Innovation Championship 2026", desc: "2nd Runner-Up in the international round of GRIC 2026 for robotics product innovation.", img: awardGric },
  { year: "2026", rank: "Silver Medalist", title: "8th World Invention and Innovation Exhibition (WIEX) 2026", org: "IoT & Robotics Project Display Segment", desc: "International recognition for hardware research innovation.", img: awardWice },
  { year: "2026", rank: "Finalist", title: "Hult Prize at CUET 2025–26", org: "Hult Prize Foundation", desc: "Selected as Finalist Team for global social entrepreneurship challenge.", img: awardHult },
  { year: "2024", rank: "Champion", title: "Industrial Case Competition — Crack the Cage", org: "Robo Mechatronics Association, CUET", desc: "First place among university-wide engineering teams in an industrial robotics case competition.", img: awardCrackCage },
  { year: "2024", rank: "Champion", title: "TECHDAY 2024 Robo Race", org: "Robo Mechatronics Association, CUET", desc: "First place in an autonomous line-following robotics competition against university-wide teams.", img: awardTechday },
];

type Press = { date: string; outlet: string; headline: string; en?: string; links: { label: string; href: string }[] };

const press: Press[] = [
  { date: "Nov 2026", outlet: "Agamir Shomoy", headline: "কয়েক লাখের ব্রেইল প্রিন্টার ২৮ হাজারে", en: "A Braille printer worth several lakh, for Tk 28,000 (TSC page, print, 22 Nov 2026)", links: [] },
  { date: "Nov 2026", outlet: "Prothom Alo", headline: "চুয়েট শিক্ষার্থীদের উদ্ভাবন: দৃষ্টিপ্রতিবন্ধীদের জন্য ব্রেইল প্রিন্টার, ৫ লাখ টাকার যন্ত্র মিলবে ২৮ হাজারে", en: "Braille printer for visually impaired, Tk 500,000-device available for Tk 28,000", links: [{ label: "Bangla", href: "https://www.prothomalo.com/bangladesh/district/fpvnko021w" }, { label: "English", href: "https://en.prothomalo.com/bangladesh/d7cdj3azjf" }] },
  { date: "Nov 2026", outlet: "Jugantor", headline: "ব্রেইল মুদ্রণে নতুন সম্ভাবনা", en: "New possibilities in Braille printing", links: [{ label: "Online", href: "https://www.jugantor.com/tp-campus-tarunno/1178913" }, { label: "E-paper", href: "https://epaper.jugantor.com/second-edition/2026-11-04?page=7" }] },
  { date: "Oct 2026", outlet: "Bonik Barta", headline: "৭ লাখ টাকার প্রিন্টার, চুয়েট শিক্ষার্থীরা তৈরি করেছেন ২৮ হাজারে", en: "A Tk 7 lakh printer, built by CUET students for Tk 28,000", links: [{ label: "Read", href: "https://bonikbarta.com/common-room/CHmr5fUhApZp5MNv" }] },
  { date: "Oct 2026", outlet: "The Daily Star", headline: "44 innovations honoured at Bangladesh ICT and Innovation Awards", links: [{ label: "Read", href: "https://www.thedailystar.net/business/news/44-innovations-honoured-bangladesh-ict-and-innovation-awards-4290411" }] },
  { date: "May 2026", outlet: "Samakal", headline: "তুরস্কে যাচ্ছে সিঙ্ক রোবোটিক্স", en: "Sinc Robotics heads to Türkiye (GRIC 2026), Chattogram edition", links: [{ label: "E-paper", href: "https://epaper.samakal.com/chittagong-edition/2026-05-24/18/5455" }] },
  { date: "May 2026", outlet: "CUET News 24", headline: "রোবোটিক্স প্রতিযোগিতায় চুয়েটের সাফল্য, আন্তর্জাতিক মঞ্চে তুরস্কে প্রতিনিধিত্বের সুযোগ", en: "CUET succeeds in robotics competition, earns chance to represent Bangladesh in Türkiye", links: [{ label: "Read", href: "https://www.cuetnews24.com/cuet-robo-innovation-2nd/" }] },
  { date: "2026", outlet: "The Daily Star", headline: "CUET Students Secure 5th Place at NASA Mars Rover Rally 2025", links: [] },
  { date: "2026", outlet: "Prothom Alo", headline: "Bangladesh Wins Silver at World Invention and Innovation Exhibition", links: [] },
  { date: "2025", outlet: "CUET Official News", headline: "UGC Funds Open-Source Assistive Technology Research at CUET", links: [] },
];

const teaching = [
  ["2026 – 2027", "Vice Chair (Technical)", "IEEE Robotics and Automation Society (RAS), CUET Student Branch"],
  ["2026 – 2027", "Vice Chair (Technical)", "Robo Mechatronics Association"],
  ["2026 – 2027", "Robotics Secretary", "Andromeda Space and Research Organization"],
  ["2023 – Present", "Founder & Lead Robotics Engineer", "SINC Robotics"],
];


const skills = [
  ["Robotic perception", "Intel RealSense depth cameras, RPLIDAR A1, visual SLAM, object detection"],
  ["Robotics & autonomy", "ROS 2 (Jazzy), Nav2, SLAM Toolbox, Gazebo, URDF, TF, Behavior Trees"],
  ["Localization & sensor fusion", "LiDAR-based SLAM, AMCL localization, odometry, EKF, ZUPT"],
  ["Embedded & edge computing", "NVIDIA Jetson Orin Nano, Raspberry Pi 5, ESP32, Arduino"],
  ["Programming", "Python, C, C++, MATLAB"],
  ["Computer vision", "OpenCV, image segmentation, object detection, visual SLAM"],
  ["Machine learning", "TensorFlow, Keras, Scikit-learn, YOLOv5/v8, CNN, SVM, XGBoost"],
  ["Power & control electronics", "BLDC motors, LiPo BMS, solenoid driver circuits, H-bridge, power electronics"],
  ["Communication protocols", "UART, I2C, SPI, BLE, Wi-Fi (ESP32), MQTT, RF 900 MHz"],
  ["EDA & simulation", "Proteus, MATLAB Simulink, AutoCAD, PSpice"],
  ["Antenna & RF design", "ADS (Advanced Design System), AWR Microwave Office"],
  ["CAD & fabrication", "Autodesk Fusion 360, FDM 3D printing, PCB design and fabrication"],
  ["Development tools", "Git, GitHub, Docker, VS Code, Jupyter Notebook, Linux (Ubuntu 24.04)"],
];



type Workshop = { role: string; title: string; org: string; desc: string; img: string };

const workshops: Workshop[] = [
  { role: "Instructor", title: "DRONEX — A Hands-On Drone Technology Workshop", org: "ASRRO, CUET", desc: "Designed and delivered a 2-day hands-on drone workshop for 300+ engineering students, covering aerodynamics fundamentals and hands-on flight-control sessions.", img: teachDronex },
  { role: "Instructor", title: "Drone Workshop — UCTC University Industrial Tour", org: "IT Business Incubator (ITBI), CUET", desc: "Conducted a three-hour drone workshop for the participants of UCTC University's Industrial Tour, covering drone technology, components, and fundamentals.", img: teachItbi },
  { role: "Instructor", title: "Drone Workshop", org: "Robo Mechatronics Association, CUET", desc: "Delivered a hands-on drone technology workshop for CUET students, covering flight fundamentals and hardware assembly.", img: teachDroneRma },
  { role: "Instructor · 2024 – 2025", title: "Hands-On Arduino Workshop", org: "Robo Mechatronics Association, CUET", desc: "Taught sensor interfacing (I2C, SPI, UART), PWM motor control, interrupt-driven programming, and real-time embedded system design to 100+ undergraduate students over multiple workshop sessions.", img: teachArduino },
  { role: "Instructor · 2023 – Present", title: "Advanced Robotics Course", org: "Sinc Robotics", desc: "Designed and delivered an advanced robotics curriculum covering ROS 2, autonomous navigation, computer vision, and embedded AI to engineering students across Bangladesh.", img: teachSinc },
];

const highlights = [
  { k: "IROS 2026", v: "Paper accepted", href: "#publications" },
  { k: "CES 2027", v: "Bangladesh Innovates Pavilion", href: "#p-braille" },
  { k: "5th worldwide", v: "Mars Autonomous Rover Rally 2025", href: "#p-rover" },
  { k: "ICT Award 2026", v: "Champion, Bangladesh ICT & Innovation", href: "#awards" },
];

const nav = [
  ["publications", "Publications"], ["projects", "Projects"], ["experience", "Experience"], ["awards", "Awards"], ["press", "Press"], ["contact", "Contact"],
];

/* ---------- Page ---------- */

const Academic = () => {
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null);
  const [bib, setBib] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState("about");
  const [dark, setDark] = useState<boolean>(() => {
    try { return localStorage.getItem("ac-mode") === "dark"; } catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem("ac-mode", dark ? "dark" : "light"); } catch { /* storage unavailable */ }
  }, [dark]);

  useEffect(() => {
    if (!lb && !bib) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setLb(null); setBib(null); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [lb, bib]);

  useEffect(() => {
    const ids = nav.map(([id]) => id);
    const onScroll = () => {
      let cur = "about", best = -Infinity;
      for (const id of ids) {
        const t = document.getElementById(id)?.getBoundingClientRect().top;
        if (t !== undefined && t < 140 && t > best) { best = t; cur = id; }
      }
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const [menu, setMenu] = useState(false);
  const go = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setMenu(false);
    el.scrollIntoView({ behavior: "smooth" });
  };

  const copyBib = async () => {
    try { await navigator.clipboard.writeText(bib || ""); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); }
  };

  const Thumb = ({ src, alt }: { src: string; alt: string }) => (
    <button type="button" className="ac-thumb" style={src === gifWallclimb ? { aspectRatio: "2 / 1" } : undefined} onClick={() => setLb({ src, alt })} aria-label={`Enlarge image: ${alt}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </button>
  );

  const Btns = ({ links, bibtex }: { links?: { label: string; href: string }[]; bibtex?: string }) =>
    links || bibtex ? (
      <div className="ac-btns">
        {links?.map((l) =>
          l.href.startsWith("#")
            ? <a key={l.label} href={l.href} onClick={go(l.href.slice(1))}>{l.label}</a>
            : <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
        )}
        {bibtex && <button type="button" onClick={() => { setBib(bibtex); setCopied(false); }}>BibTeX</button>}
      </div>
    ) : null;

  const PubItem = ({ p }: { p: Pub }) => (
    <div className={p.img ? "ac-item" : "ac-item noimg"}>
      {p.img && <Thumb src={p.img} alt={p.title} />}
      <div>
        <p className="ac-title">{p.title}</p>
        {p.authors && (
          <p className="ac-auth">
            {p.authors.map((a, i) => (
              <Fragment key={a}>{i ? ", " : ""}{a === "Shourv Tarafder" ? <b>{a}</b> : a}</Fragment>
            ))}
          </p>
        )}
        <p className="ac-meta">
          <em>{p.venue}</em>
          <span className={p.status === "Accepted" ? "ac-badge ok" : "ac-badge"}>{p.status}</span>
        </p>
        <Btns links={p.links} bibtex={p.bib} />
      </div>
    </div>
  );

  return (
    <div className={dark ? "ac dark" : "ac"}>
      <Helmet>
        <title>Shourv Tarafder | Robotics Researcher · CUET</title>
        <meta name="description" content="Shourv Tarafder is a robotics researcher and final-year Electrical & Electronic Engineering student at CUET, Bangladesh. Publications at IROS 2026 and ICCIT 2026, the OpenBraille embosser selected for CES 2027, and CUET's Mars rover team." />
      </Helmet>

      <header className="ac-top">
        <div className="ac-wrap">
          <a className="ac-brand" href="#about" onClick={go("about")}>Shourv Tarafder</a>
          <nav className="ac-nav" aria-label="Sections">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? "on" : undefined}>{label}</a>
            ))}
            <a href="./cv.html" className="ac-cv">CV</a>
          </nav>
          <button type="button" className="ac-mode" onClick={() => setDark((d) => !d)} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
            {dark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            )}
          </button>
          <button type="button" className="ac-menu-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="ac-mobile-nav" aria-label={menu ? "Close menu" : "Open menu"}>
            {menu
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>}
          </button>
        </div>
        {menu && (
          <nav id="ac-mobile-nav" className="ac-mnav" aria-label="Sections">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? "on" : undefined}>{label}</a>
            ))}
            <a href="./cv.html" className="ac-cv">CV</a>
          </nav>
        )}
      </header>

      <main className="ac-wrap">
        {/* ---------- Intro ---------- */}
        <div className="ac-hero">
        <section id="about" className="ac-intro">
          <div className="ac-side">
            <img className="ac-photo" src={profilePhoto} alt="Portrait of Shourv Tarafder" />
            <p className="ac-edu">
              <b>B.Sc. in Electrical &amp; Electronic Engineering</b><br />
              Chittagong University of Engineering &amp; Technology (CUET)<br />
              <span>Jan 2023 – Feb 2027 (expected)</span>
            </p>
          </div>
          <div className="ac-main">
            <h1>Hey, I'm Shourv.</h1>
            <p className="ac-role">Undergraduate Researcher · Robotics Engineer · Electrical &amp; Electronic Engineering, CUET</p>
            <p>
              I am a final-year undergraduate in Electrical &amp; Electronic Engineering at the{" "}
              <b>Chittagong University of Engineering and Technology (CUET)</b>, Bangladesh, and an Undergraduate
              Research Assistant with Prof. Muhammad Ahsan Ullah. I build autonomous robots end to end, from
              mechanics and embedded control to perception and navigation, and I am interested in making robots
              that work reliably outside the lab.
            </p>
            <p>
              My thesis studies <b>execution-risk-aware adaptive global planner selection</b> for reliable navigation
              of a differential-drive robot. My work on an ultra-low-cost wall-climbing robot for infrastructure crack
              detection was <b>accepted at IROS 2026</b>, and our low-cost Braille embosser was selected for the{" "}
              <b>Bangladesh Innovates Pavilion at CES 2027</b>. I co-founded CUET's first Mars rover team, which placed{" "}
              <b>5th worldwide</b> at the Mars Autonomous Rover Rally Design Challenge 2025, and founded{" "}
              <b>SINC Robotics</b>.
            </p>
            <nav className="ac-links" aria-label="Profiles">
              {links.map((l) => (
                <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{l.label}</a>
              ))}
            </nav>
          </div>
        </section>

        <div className="ac-hls" role="list">
          {highlights.map((h) => (
            <a key={h.k} role="listitem" href={h.href} onClick={go(h.href.slice(1))}>
              <span className="k">{h.k}</span>
              <span className="v">{h.v}</span>
            </a>
          ))}
        </div>
        </div>

        <section id="news">
          <h2>News</h2>
          <ul className="ac-news">
            {news.map((n, i) => <li key={i}><span className="ac-date">{n.date}</span><span>{n.text}</span></li>)}
          </ul>
        </section>

        <section id="publications">
          <h2>Publications</h2>
          <h3>Conference papers</h3>
          {conferences.map((p) => <PubItem key={p.title} p={p} />)}
          <h3>Journal articles</h3>
          {journals.map((p) => <PubItem key={p.title} p={p} />)}
        </section>

        <section id="thesis">
          <h2>Thesis &amp; ongoing research</h2>
          <p className="ac-title" style={{ marginBottom: 6 }}>{thesis.title}</p>
          <p className="ac-meta" style={{ marginBottom: 8 }}>B.Sc. thesis · CUET · in progress</p>
          <ul className="ac-ul">{thesis.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {ongoing.map((o) => (
            <div key={o.title} style={{ marginTop: 22 }}>
              <p className="ac-title" style={{ marginBottom: 6 }}>{o.title}</p>
              <p className="ac-meta" style={{ marginBottom: 8 }}>{o.meta}</p>
              <p style={{ margin: 0 }}>{o.desc}</p>
            </div>
          ))}
        </section>

        <section id="projects">
          <h2>Systems &amp; projects</h2>
          {projects.map((p) => (
            <article id={p.id} className={p.img ? "ac-big ac-proj" : "ac-big ac-proj noimg"} key={p.title}>
              {p.video ? (
                <div className="ac-bigimg ac-vid">
                  <video src={p.video} poster={p.img} autoPlay muted loop playsInline preload="metadata" aria-label={`Video: ${p.title}`} />
                </div>
              ) : p.img && (
                <button type="button" className="ac-bigimg" onClick={() => setLb({ src: p.img!, alt: p.title })} aria-label={`Enlarge image: ${p.title}`}>
                  <img src={p.img} alt={p.title} loading="lazy" decoding="async" />
                </button>
              )}
              <div>
                <p className="ac-kick">{p.role}</p>
                <h4 className="ac-bt">{p.title}</h4>
                {p.hl && <p className="ac-hl">{p.hl}</p>}
                <p className="ac-desc">{p.desc}</p>
                <dl className="ac-spec">
                  {p.spec.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
                </dl>
                {p.fig && (
                  <figure className="ac-fig">
                    <button type="button" onClick={() => setLb({ src: p.fig!.src, alt: p.fig!.cap })} aria-label="Enlarge figure">
                      <img src={p.fig.src} alt={p.fig.cap} loading="lazy" decoding="async" />
                    </button>
                    <figcaption>{p.fig.cap}</figcaption>
                  </figure>
                )}
                <p className="ac-tags">{p.tags.join(" · ")}</p>
                <Btns links={p.links} />
              </div>
            </article>
          ))}
          <h3>Undergraduate projects</h3>
          <ul className="ac-list ac-ug">
            {otherProjects.map((o) => (
              <li key={o.title}>
                <span className="d">{o.year}</span>
                <span>
                  {o.desc ? (
                    <details>
                      <summary>{o.title} <span className="s">· {o.cat}</span></summary>
                      <div className="ac-ugb">
                        {o.img && <Thumb src={o.img} alt={o.title} />}
                        <div>
                          {o.role && <p className="ac-meta">{o.role}</p>}
                          {o.hl && <p className="ac-hl">{o.hl}</p>}
                          <p className="ac-desc">{o.desc}</p>
                          {o.spec && <dl className="ac-spec">{o.spec.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>}
                          <Btns links={o.links} />
                        </div>
                      </div>
                    </details>
                  ) : (
                    <>{o.title} <span className="s">· {o.cat}</span></>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills">
          <h2>Technical skills</h2>
          <dl className="ac-skills">
            {skills.map(([t, s]) => <Fragment key={t}><dt>{t}</dt><dd>{s}</dd></Fragment>)}
          </dl>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {experience.map((x) => (
            <div className="ac-row" key={x.title + x.date}>
              <div><div className="t">{x.title}</div><div className="o">{x.org}</div></div>
              <div className="r">{x.date}</div>
              <ul>{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="awards">
          <h2>Awards &amp; honors</h2>
          <div className="ac-cards ac-cards-sm">
            {awards.map((a) => (
              <article className="ac-card" key={a.title}>
                {a.img
                  ? <button type="button" className="ac-card-img" onClick={() => setLb({ src: a.img!, alt: a.title })} aria-label={`Enlarge photo: ${a.title}`}><img src={a.img} alt={a.title} loading="lazy" decoding="async" /></button>
                  : <div className="ac-card-img ac-card-noimg"><span>{a.rank}</span></div>}
                <div className="ac-card-body">
                  <p className="ac-card-k">{a.rank}{a.year && <> · {a.year}</>}</p>
                  <p className="ac-card-t">{a.title}</p>
                  <p className="ac-card-o">{a.org}</p>
                  {a.desc && <p className="ac-card-d">{a.desc}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="teaching">
          <h2>Leadership &amp; teaching</h2>
          {teaching.map(([d, t, o]) => (
            <div className="ac-row" key={t + o}>
              <div><div className="t">{t}</div><div className="o">{o}</div></div>
              <div className="r">{d}</div>
            </div>
          ))}
          <h3>Workshops &amp; training</h3>
          <div className="ac-cards">
            {workshops.map((w) => (
              <article className="ac-card" key={w.title}>
                <button type="button" className="ac-card-img" onClick={() => setLb({ src: w.img, alt: w.title })} aria-label={`Enlarge photo: ${w.title}`}><img src={w.img} alt={w.title} loading="lazy" decoding="async" /></button>
                <div className="ac-card-body">
                  <p className="ac-card-k">{w.role}</p>
                  <p className="ac-card-t">{w.title}</p>
                  <p className="ac-card-o">{w.org}</p>
                  <p className="ac-card-d">{w.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="press">
          <h2>Press &amp; media</h2>
          <ul className="ac-list ac-press">
            {press.map((p) => (
              <li key={p.outlet + p.headline}>
                <span className="d">{p.date}</span>
                <span>
                  <span className="ac-po">{p.outlet}</span>
                  <span className="ac-ph" lang={/[\u0980-\u09FF]/.test(p.headline) ? "bn" : "en"}>{p.headline}</span>
                  {p.en && <span className="ac-pe">{p.en}</span>}
                  {p.links.length > 0 && (
                    <span className="ac-pl">
                      {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p style={{ margin: "0 0 14px" }}>Have a project in mind or want to collaborate? Feel free to reach out!</p>
          <dl className="ac-contact">
            <dt>Email</dt><dd><a href="mailto:u2102090@student.cuet.ac.bd">u2102090@student.cuet.ac.bd</a></dd>
            <dt>Email (Personal)</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
            <dt>Phone</dt><dd><a href="tel:+8801521726175">+880 1521 726175</a></dd>
            <dt>Location</dt><dd>Chittagong, Bangladesh</dd>
          </dl>
          <p className="ac-find">Find me online</p>
          <div className="ac-btns">
            <a href="https://github.com/shourv2003" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/shourvtarafder" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://scholar.google.com/citations?user=jKD6HnAAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>
          </div>
        </section>

        <footer className="ac-foot">© {new Date().getFullYear()} Shourv Tarafder · Last updated December 2026</footer>
      </main>

      {lb && (
        <figure className="ac-lb" role="dialog" aria-modal="true" aria-label={lb.alt} onClick={() => setLb(null)}>
          <img src={lb.src} alt={lb.alt} />
          <figcaption>{lb.alt} · press Esc or click to close</figcaption>
        </figure>
      )}

      {bib && (
        <div className="ac-lb" role="dialog" aria-modal="true" aria-label="BibTeX citation" onClick={() => setBib(null)}>
          <div className="ac-bib" onClick={(e) => e.stopPropagation()}>
            <div className="ac-bib-h">
              <b>BibTeX</b>
              <span>
                <button type="button" onClick={copyBib}>{copied ? "Copied" : "Copy"}</button>
                <button type="button" onClick={() => setBib(null)}>Close</button>
              </span>
            </div>
            <pre>{bib}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default Academic;
