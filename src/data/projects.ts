import { Project } from "../types";

export const AllProjects: Project[] = [
  {
    slug: "training-platform",
    title: "Training content platform",
    description:
      "Led a three-person team that took a training platform from build to launch in 12 months.",
    kind: "Client work",
    stack: ["React", "Django", "Redis", "Celery", "AWS", "OpenAI API"],
    sections: [
      {
        heading: "What it is",
        body: "It's a content management platform that companies use to create, share and manage training.",
      },
      {
        heading: "My role",
        body: "I led a team of three: a frontend developer, a backend developer and a QA tester. I spoke with the client every day, planned and assigned the work, reviewed code and built features myself.",
      },
      {
        heading: "Result",
        body: "We took it to market in 12 months. It is live and used by large companies in Australia.",
      },
    ],
    isFeatured: true,
    isPublished: true,
  },
  {
    slug: "ai-platform-for-lawyers",
    title: "AI platform for lawyers",
    description:
      "Replaced manual paperwork with AI-generated forms, summaries and analytics.",
    kind: "Client work",
    stack: ["React", "Django", "Redis", "Celery", "AWS", "OpenAI API", "Gemini API"],
    sections: [
      {
        heading: "The problem",
        body: "The lawyers gathered client information by hand, which meant a lot of paperwork.",
      },
      {
        heading: "What I built",
        body: "The platform uses AI to create dynamic forms that ask for the information a lawyer needs. A drag-and-drop builder lets them design their own questionnaires. Once a client has filled in a form, the platform gives the lawyer an overview, a summary and analytics.",
      },
      {
        heading: "Result",
        body: "Collecting information takes lawyers less time, and the forms are easier for their clients to fill in.",
      },
    ],
    isFeatured: true,
    isPublished: true,
  },
  {
    slug: "custom-content-editor",
    title: "Custom content editor",
    description:
      "Combined Craft.js and Tiptap into one editor for layout and rich text.",
    kind: "Client work",
    stack: ["React", "Craft.js", "Tiptap"],
    sections: [
      {
        heading: "The problem",
        body: "The client needed an editor with features that no single library covered. Craft.js handles drag-and-drop layout, and Tiptap handles rich text.",
      },
      {
        heading: "What I built",
        body: "I replaced the existing editor with a custom one that combines the two, so people can arrange a page and write formatted text in the same place.",
      },
      {
        heading: "The hard part",
        body: "There was no documentation for using these libraries together, so I had to work out the integration myself.",
      },
    ],
    isPublished: true,
  },
  {
    slug: "notion-clone",
    title: "Protion: a Notion-style notes app",
    description:
      "Notes with nested pages, publishing and image uploads.",
    kind: "Personal project",
    stack: ["Next.js", "TypeScript", "Convex", "Clerk", "EdgeStore", "Tailwind CSS"],
    sections: [
      {
        heading: "What it does",
        body: "You can create pages inside pages to any depth, upload images, archive pages, and publish a page to share it on the web. It also has search and a dark mode.",
      },
      {
        heading: "How it works",
        body: "Convex provides a live database, so changes are saved and shown straight away. Clerk handles sign-in, EdgeStore keeps the images, and the editor is built with BlockNote.",
      },
    ],
    imageUrl: "/notion-clone.gif",
    siteUrl: "https://protion-note-taking-app.vercel.app/",
    siteLabel: "Visit demo",
    githubUrl: "https://github.com/parthrc/notion-clone",
    isFeatured: true,
    isPublished: true,
  },
  {
    slug: "kanban-board",
    title: "Kanban board",
    description: "A task board with full drag and drop.",
    kind: "Personal project",
    stack: ["Next.js", "TypeScript", "dnd-kit", "Tailwind CSS"],
    sections: [
      {
        heading: "What it does",
        body: "You can add, rename and delete columns, add and edit tasks, and drag both columns and tasks into a new order.",
      },
      {
        heading: "How it works",
        body: "Drag and drop is built with dnd-kit. A copy of the column or task follows the cursor while you drag, so you can see where it will land.",
      },
    ],
    imageUrl: "/kanban-demo-gif-main.gif",
    siteUrl: "https://kanban-board-wheat-chi.vercel.app/",
    siteLabel: "Visit demo",
    githubUrl: "https://github.com/parthrc/kanban-board",
    isPublished: true,
  },
  {
    slug: "chat-app-mern",
    title: "Real-time chat app",
    description: "One-to-one chat with live messages and online status.",
    kind: "Personal project",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO"],
    sections: [
      {
        heading: "What it does",
        body: "People can register, search for other users and send messages that arrive instantly. A marker shows who is online.",
      },
      {
        heading: "How it works",
        body: "Socket.IO delivers messages and online status in real time, and MongoDB stores the conversations. Sign-in uses JSON Web Tokens, with passwords hashed by bcrypt.",
      },
    ],
    imageUrl: "/chat-app-gif.gif",
    githubUrl: "https://github.com/parthrc/mern-chat-app",
    isPublished: true,
  },
];
