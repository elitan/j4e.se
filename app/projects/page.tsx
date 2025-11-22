interface Project {
  name: string;
  description: string;
  url?: string;
}

const projects: Project[] = [
  {
    name: "Example Project 1",
    description: "A cool project I built",
    url: "https://github.com/yourusername/project1",
  },
  {
    name: "Example Project 2",
    description: "Another interesting project",
    url: "https://github.com/yourusername/project2",
  },
];

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Projects</h1>

      <ul className="space-y-4">
        {projects.map((project) => (
          <li key={project.name} className="border-b border-gray-300 pb-4">
            <h2 className="font-bold">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {project.name}
                </a>
              ) : (
                project.name
              )}
            </h2>
            <p className="text-sm mt-1">{project.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
