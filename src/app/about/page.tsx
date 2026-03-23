import Image from "next/image";

export default function About() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl mx-auto py-16 px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              className="rounded-lg shadow-lg"
              src="/about-image.jpg" // Add your about image to public folder
              alt="About me"
              width={400}
              height={400}
              priority
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-black dark:text-white mb-6">
              About Me
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
              I&apos;m a passionate software developer with 5 years of experience in creating
              innovative web and hardware applications. My journey in tech started during my final year of university when I built my first web app,
              and I&apos;ve been hooked ever since.
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
              I specialize in full-stack development, with expertise in modern JavaScript
              frameworks like React and Next.js. I love solving complex problems and
              turning ideas into reality through clean, efficient code.
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
              When I&apos;m not coding, you can find me reading about hard stacks.
              I&apos;m always eager to learn new technologies and collaborate on exciting projects.
            </p>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-black dark:text-white mb-4">
                Education
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-black dark:text-white">
                    Msc in CS (Software Engineering)
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    GMCST / Woolf University, 2025-2026
                  </p>
                </div>
                {/* Add more education items as needed */}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}