import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl mx-auto flex-col items-center justify-center py-16 px-8">
        <div className="text-center mb-12">
          <Image
            className="rounded-full mx-auto mb-6"
            src="/profile.jpg"
            alt="Profile picture"
            width={150}
            height={150}
            priority
          />
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            Welcome to My Portfolio
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Hi, I&apos;m Victor, a passionate engineer specializing in Robotics and Software engineering.
            I love creating innovative solutions and bringing ideas to life through code.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">Skills</h2>
            <ul className="text-zinc-600 dark:text-zinc-400">
              <li>• JavaScript/TypeScript</li>
              <li>• React/Next.js</li>
              <li>• Node.js</li>
              <li>• Python</li>
            </ul>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">Experience</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              5 years of experience in software development and automation, working on various projects
              from web applications to mobile apps and to robotic systems.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">Passion</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              I enjoy learning new technologies and solving complex problems.
              Let&apos;s build something amazing together!
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
