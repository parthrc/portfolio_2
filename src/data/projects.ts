import { Project } from "../types";

export const AllProjects: Project[] = [
  {
    slug: "kanban-board",
    title: "Kanban Board",
    imageUrl: "/kanban-demo-gif-main.gif",
    demoUrl: "https://kanban-board-wheat-chi.vercel.app/",
    githubUrl: "https://github.com/parthrc/kanban-board",
    description: "A Kanban productivity board for task management.",
    isPublished: true,
  },
  {
    slug: "notion-clone",
    title: "Protion - A note taking app (Notion clone)",
    imageUrl: "/notion-clone.gif",
    demoUrl: "https://protion-note-taking-app.vercel.app/",
    githubUrl: "https://github.com/parthrc/notion-clone",
    description: "A Notion-style collaborative note taking application.",
    isPublished: true,
  },
  {
    slug: "chat-app-mern",
    title: "Chat APP - MERN stack",
    imageUrl: "/chat-app-gif.gif",
    demoUrl: "https://github.com/parthrc/mern-chat-app",
    githubUrl: "https://github.com/parthrc/mern-chat-app",
    description: "A real-time chat application built using MERN stack.",
    isPublished: true,
  },
];
