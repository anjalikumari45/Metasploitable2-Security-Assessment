
export const projectInfo = {
  title: "Metasploitable 2",
  subtitle: "Security Assessment",
  tagline: "Identifying vulnerabilities. Understanding risks. Improving security.",

  description:
    "A practical cybersecurity mini-project focused on assessing a deliberately vulnerable virtual machine using reconnaissance, network scanning, and vulnerability analysis.",

  target: "Metasploitable 2",
  targetIP: "192.168.56.101",
  attackerMachine: "Kali Linux",
  environment: "VirtualBox Host-Only Network",

  technologies: [
    "Kali Linux",
    "Metasploitable 2",
    "Nmap",
    "Wireshark",
    "SearchSploit",
    "Linux",
  ],

  status: "Completed Assessment",
};

export const projectStats = [
  { value: "30", label: "Open TCP Ports" },
  { value: "3", label: "Assessment Stages" },
  { value: "2", label: "Virtual Machines" },
  { value: "1", label: "Security Assessment" },
];

export const methodology = [
  {
    number: "01",
    title: "Reconnaissance",
    description:
      "Collected initial information about the assessment target and its network environment.",
  },
  {
    number: "02",
    title: "Scanning",
    description:
      "Used network scanning techniques to identify active services and open ports.",
  },
  {
    number: "03",
    title: "Vulnerability Analysis",
    description:
      "Reviewed exposed services and configuration weaknesses to understand potential security risks.",
  },
];

export const openPorts = [
  { port: 21, service: "FTP" },
  { port: 22, service: "SSH" },
  { port: 23, service: "Telnet" },
  { port: 25, service: "SMTP" },
  { port: 53, service: "DNS" },
  { port: 80, service: "HTTP" },
  { port: 111, service: "RPCBind" },
  { port: 139, service: "NetBIOS" },
  { port: 445, service: "SMB" },
  { port: 512, service: "Exec" },
  { port: 513, service: "Login" },
  { port: 514, service: "Shell" },
  { port: 1099, service: "RMI Registry" },
  { port: 1524, service: "Ingreslock" },
  { port: 2049, service: "NFS" },
  { port: 2121, service: "FTP" },
  { port: 3306, service: "MySQL" },
  { port: 3632, service: "DistCC" },
  { port: 5432, service: "PostgreSQL" },
  { port: 5900, service: "VNC" },
  { port: 6000, service: "X11" },
  { port: 6667, service: "IRC" },
  { port: 6697, service: "IRCS" },
  { port: 8009, service: "AJP13" },
  { port: 8180, service: "HTTP / Unknown" },
  { port: 8787, service: "Msgsrvr" },
  { port: 33618, service: "Unknown" },
  { port: 36969, service: "Unknown" },
  { port: 40364, service: "Unknown" },
  { port: 57831, service: "Unknown" },
];

export const findings = [
  {
    id: "F01",
    title: "Anonymous FTP Access",
    service: "FTP",
    port: 21,
    description:
      "The FTP assessment indicated that anonymous access was permitted.",
    severity: "High",
    recommendation:
      "Disable anonymous FTP access unless it is explicitly required.",
  },
  {
    id: "F02",
    title: "Telnet Service Exposed",
    service: "Telnet",
    port: 23,
    description:
      "The Telnet service was found exposed during the network assessment.",
    severity: "High",
    recommendation:
      "Disable Telnet and use secure remote administration such as SSH.",
  },
  {
    id: "F03",
    title: "NFS Export Exposure",
    service: "NFS",
    port: 2049,
    description:
      "The NFS assessment indicated that the root export was available to a broad client range.",
    severity: "High",
    recommendation:
      "Restrict NFS exports to authorized hosts and apply appropriate permissions.",
  },
  {
    id: "F04",
    title: "Legacy Software Versions",
    service: "Multiple",
    port: null,
    description:
      "The assessment identified legacy service versions that require further security review.",
    severity: "Medium",
    recommendation:
      "Upgrade unsupported services and verify security patches.",
  },
  {
    id: "F05",
    title: "VNC Remote Access",
    service: "VNC",
    port: 5900,
    description:
      "VNC remote access was exposed. Authentication and access controls should be reviewed.",
    severity: "Medium",
    recommendation:
      "Restrict VNC access to trusted hosts and use secure remote access controls.",
  },
];
