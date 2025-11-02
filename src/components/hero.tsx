export default function Hero() {
  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-[#F596D3] to-[#D247BF] text-transparent bg-clip-text">
              infinall.ai
            </span>{" "}
            is the mind that does
          </h1>{" "}
          for{" "}
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-[#61DAFB] via-[#1fc0f1] to-[#03a3d7] text-transparent bg-clip-text">
              Everyone
            </span>{" "}
          </h2>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          The world’s first End-to-End AI Execution Ecosystem — where human imagination connects directly to automated creation.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <button className="w-full md:w-1/3 bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2">
            Get Started
          </button>
        </div>
      </div>

      {/* Hero cards sections */}
      <div className="z-10">
        <div className="-space-y-4">
            <div className="w-full">
                <div className="w-full h-full bg-gradient-to-r from-primary to-secondary rounded-lg p-4">
                    <pre>
                        <code className="text-white">
{`{
  "project_name": "My Awesome App",
  "description": "A web app that does amazing things.",
  "technologies": ["React", "Node.js", "MongoDB"],
  "features": [
    "User authentication",
    "Real-time updates",
    "Interactive dashboard"
  ]
}`}
                        </code>
                    </pre>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full h-full bg-gradient-to-r from-primary to-secondary rounded-lg p-4">
                    <pre>
                        <code className="text-white">
{`{
  "project_name": "My Awesome App",
  "description": "A web app that does amazing things.",
  "technologies": ["React", "Node.js", "MongoDB"],
  "features": [
    "User authentication",
    "Real-time updates",
    "Interactive dashboard"
  ]
}`}
                        </code>
                    </pre>
                </div>
            </div>
        </div>
      </div>

      {/* Shadow effect */}
      <div className="shadow"></div>
    </section>
  );
}
