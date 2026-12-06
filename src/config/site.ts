/**
 * Single source of truth for everything you will want to edit later:
 * contact link, copy, skills, projects, services and principles.
 */

/** Every contact button in the site reads this constant (see DiscordLink). */
export const DISCORD_URL = "https://discord.com/users/1508009721758486649";

export const BRAND = {
  name: "ScarDev",
  wordmark: "SCARDEV",
  tagline: "Crafting Digital Worlds.",
  intro: "Building Powerful Minecraft Experiences & Digital Solutions.",
  roles: ["Minecraft Server Developer", "Discord Developer"],
  heroDescription:
    "I build powerful Minecraft server experiences, optimize gaming environments, and develop modern digital solutions.",
  /** Text of the small badge in the hero. */
  availability: "Open to new projects",
  year: 2026,
} as const;

export type IconName =
  | "server"
  | "blocks"
  | "plug"
  | "gauge"
  | "bot"
  | "chat"
  | "code"
  | "terminal"
  | "shield"
  | "cube"
  | "gem"
  | "cloud"
  | "arrow"
  | "menu"
  | "close";

export interface NavItem {
  id: string;
  label: string;
}

export const NAV: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Hey! I'm ScarDev, a passionate Minecraft Server Developer who loves creating powerful and engaging gaming experiences.",
  "I specialize in Minecraft server development, server configuration, plugin management, optimization, and Discord development.",
  "My goal is to transform creative ideas into professional, reliable, and memorable digital experiences.",
];

export interface SkillGroup {
  id: string;
  title: string;
  icon: IconName;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "minecraft",
    title: "MINECRAFT DEVELOPMENT",
    icon: "blocks",
    items: [
      "Minecraft Server Development",
      "Paper",
      "Spigot",
      "Purpur",
      "Plugin Configuration",
      "Server Optimization",
      "Skript Development",
    ],
  },
  {
    id: "discord",
    title: "DISCORD DEVELOPMENT",
    icon: "bot",
    items: [
      "Discord Bot Development",
      "Discord Server Setup",
      "Bot Configuration",
      "Python",
      "JavaScript",
    ],
  },
  {
    id: "server",
    title: "SERVER MANAGEMENT",
    icon: "server",
    items: ["Server Setup", "Hosting Management", "Performance Optimization"],
  },
];

export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  /** Edit these to match what each project really uses. */
  tech: string[];
  /** Pixel monogram drawn as the project logo. */
  monogram: "D" | "C" | "A";
  accent: [string, string];
  /** Optional. When set, the project dialog shows an "Open project" link. */
  url?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "driftmc",
    index: "01",
    name: "DriftMC",
    category: "Minecraft Server",
    description:
      "A Minecraft server project focused on delivering an engaging and enjoyable multiplayer experience.",
    tech: ["Minecraft", "Paper", "Plugins"],
    monogram: "D",
    accent: ["#8B5CF6", "#00D4FF"],
  },
  {
    id: "cloudmc",
    index: "02",
    name: "CloudMC",
    category: "Minecraft Network",
    description:
      "A Minecraft network project built around multiplayer gameplay and server management.",
    tech: ["Minecraft", "Server Management", "Networking"],
    monogram: "C",
    accent: ["#00D4FF", "#A78BFA"],
  },
  {
    id: "apex",
    index: "03",
    name: "APEX",
    category: "Discord Bot",
    description:
      "A feature-rich Discord bot project focused on server management, moderation, automation, and community experience.",
    tech: ["Discord", "Python", "JavaScript"],
    monogram: "A",
    accent: ["#A78BFA", "#8B5CF6"],
  },
];

export interface Service {
  id: string;
  title: string;
  icon: IconName;
  description: string;
}

export const SERVICES: Service[] = [
  {
    id: "mc-dev",
    title: "Minecraft Server Development",
    icon: "blocks",
    description:
      "Custom server experiences built around your gameplay idea, from the first prototype to the features players keep coming back for.",
  },
  {
    id: "mc-setup",
    title: "Minecraft Server Setup",
    icon: "server",
    description:
      "A clean Paper, Spigot or Purpur server, configured properly and ready for players.",
  },
  {
    id: "plugins",
    title: "Plugin Configuration",
    icon: "plug",
    description:
      "Plugins set up to work together, with permissions, commands and settings tuned for your community.",
  },
  {
    id: "optimize",
    title: "Server Optimization",
    icon: "gauge",
    description:
      "Careful configuration that keeps gameplay smooth and resource use low, even when the server is busy.",
  },
  {
    id: "bot-dev",
    title: "Discord Bot Development",
    icon: "bot",
    description:
      "Bots written in Python or JavaScript for moderation, automation and community features.",
  },
  {
    id: "dc-setup",
    title: "Discord Server Setup",
    icon: "chat",
    description:
      "Organized channels, roles and bot configuration that make a community easy to join and easy to run.",
  },
];

export interface Principle {
  id: string;
  title: string;
  icon: IconName;
  text: string;
}

export const PRINCIPLES: Principle[] = [
  {
    id: "performance",
    title: "Performance First",
    icon: "gauge",
    text: "Smooth gameplay comes first. Every setting and plugin has to justify what it costs the server.",
  },
  {
    id: "config",
    title: "Clean Configuration",
    icon: "terminal",
    text: "Readable, well-organized settings that are easy to hand over, update and fix.",
  },
  {
    id: "reliable",
    title: "Reliable Systems",
    icon: "shield",
    text: "Setups built to keep running, with sensible defaults and fewer surprises.",
  },
  {
    id: "creative",
    title: "Creative Development",
    icon: "cube",
    text: "Room for ideas that make a server or a bot feel different from the next one.",
  },
  {
    id: "quality",
    title: "Professional Quality",
    icon: "gem",
    text: "Careful work, clear communication and a finished result you can rely on.",
  },
];
