type CodePreviewProps = {
  code: string;
  language: string;
};

export default function CodePreview({
  code,
  language,
}: CodePreviewProps) {
  return (
    <section className="rounded-3xl overflow-hidden bg-white/70 backdrop-blur-lg border border-white shadow-xl">

      <div className="px-6 py-4 border-b bg-white/60">
        <h2 className="text-xl font-bold">
          💻 Generated {language}
        </h2>
      </div>

      <pre className="bg-slate-950 text-green-400 p-6 min-h-[280px] overflow-x-auto text-sm">
        {code || "// Generate code to see output"}
      </pre>

    </section>
  );
}