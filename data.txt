// Edit this file to update the portfolio. Keep empty strings for unknown links.
const profile = {
  email: "", linkedin: "", github: "https://github.com/Berta385/cybersecurity-journey",
  photo: "", cv: "" // e.g. assets/images/profile.jpg and assets/cv/cv.pdf
};
const skills = [
  ["◈", "Cybersecurity fundamentals"], ["◎", "SOC fundamentals"], ["⌘", "Networking"],
  ["▣", "Linux"], ["⊞", "Windows fundamentals"], ["⌁", "Wireshark"],
  ["▤", "Cisco Packet Tracer"], ["⌨", "Python (Beginner)"], ["⑂", "Git and GitHub"],
  ["≡", "Log analysis"], ["⌕", "OSINT fundamentals"]
];
// Add your own image and repository URL to each project when ready.
const projects = [
  {title:"Mini Log Analyzer", description:"A beginner project exploring how to review and filter log entries using Linux tools.", tools:"Ubuntu, Linux command line", skills:"Log analysis, command-line skills", image:"", repo:""},
  {title:"Wireshark Network Traffic Analysis", description:"A learning exercise examining network traffic and understanding common protocols.", tools:"Wireshark", skills:"Traffic analysis, networking", image:"", repo:""},
  {title:"TryHackMe Advent of Cyber 2026", description:"Completed the Advent of Cyber 2026 learning challenge, exploring a range of cybersecurity topics.", tools:"TryHackMe", skills:"Security awareness, practical learning", image:"", repo:""},
  {title:"Cybersecurity Practical Labs", description:"A collection of beginner cybersecurity exercises and learning notes.", tools:"TryHackMe, Linux", skills:"Security fundamentals, documentation", image:"", repo:""},
  {title:"Network Simulation Using Cisco Packet Tracer", description:"A learning project for building and exploring simulated network topologies.", tools:"Cisco Packet Tracer", skills:"Network design, IP addressing", image:"", repo:""}
];
// Add certificate image paths to the certificates arrays. Use only certificates you hold.
const training = [
  {name:"TryHackMe", detail:"Advent of Cyber 2026 and introductory security learning", certificates:[]},
  {name:"Cisco Networking Academy", detail:"Introductory cybersecurity and networking training", certificates:[]},
  {name:"Ubuntu Bridge Initiative (UBI)", detail:"Cohort 1 internship programme", certificates:[]},
  {name:"TS Academy", detail:"Cybersecurity and networking training", certificates:[]}
];
const experience = [
  ["NFCS Assistant Secretary General", "Supported society administration, coordination and communication."],
  ["Academic coordination", "Assisted with academic coordination and student engagement."],
  ["Project management", "Contributed to planning and organising NFCS projects."],
  ["Leadership conference organisation", "Coordinated the organisation of a leadership conference."],
  ["Community engagement", "Supported student outreach and organised a picnic for girls."],
  ["Sports leadership and development", "Led efforts to develop girls’ sports participation and supported team activities."]
];
