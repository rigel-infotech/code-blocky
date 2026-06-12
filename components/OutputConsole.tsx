type OutputConsoleProps = {
  output: string;
};

export default function OutputConsole({
  output,
}: OutputConsoleProps) {
  return (
    <section className="rounded-3xl overflow-hidden bg-white/70 backdrop-blur-lg border border-white shadow-xl">

      <div className="px-6 py-4 border-b bg-white/60">
        <h2 className="text-xl font-bold">
          🖥 Program Output
        </h2>
      </div>

      <pre className="bg-slate-950 text-cyan-400 p-6 min-h-[280px] overflow-x-auto text-sm">
        {output || "Run your program to see output"}
      </pre>

    </section>
  );
}