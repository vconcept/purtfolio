import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Project One",
    description: "A full-stack web application built with React and Node.js. Features include user authentication, real-time updates, and responsive design.",
    image: "/alphabet.jpg", // Add project images to public folder
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    githubUrl: "https://skillcrush.com/blog/html-css-projects/",
    liveUrl: "https://skillcrush.com/blog/html-css-projects/"
  },
  {
    id: 2,
    title: "Project Two",
    description: "An e-commerce platform with payment integration, inventory management, and admin dashboard. Built using Next.js and Stripe.",
    image: "/kiddy.jpg",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://skillcrush.com/blog/html-css-projects/",
    liveUrl: "https://skillcrush.com/blog/html-css-projects/"
  },
  {
    id: 3,
    title: "Project Three",
    description: "A mobile-responsive portfolio website showcasing creative work. Features smooth animations and optimized performance.",
    image: "/palli.jpg",
    technologies: ["React", "Framer Motion", "CSS Modules", "Vite"],
    githubUrl: "https://skillcrush.com/blog/html-css-projects/",
    liveUrl: "https://skillcrush.com/blog/html-css-projects/"
  }
];

export default function Projects() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black">
      <main className="flex flex-1 w-full max-w-6xl mx-auto py-16 px-8">
        <div className="w-full">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-12 text-center">
            My Projects
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-black dark:text-white mb-3">
                    {project.title}
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                    {project.description}
                  </p>
                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-black dark:text-white mb-2">
                      Technologies:
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
                    >
                      GitHub
                    </Link>
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                    >
                      Live Demo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}