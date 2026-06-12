"use client";

import { useState } from "react";
import BlocklyEditor from "@/components/BlocklyEditor";
import CodePreview from "@/components/CodePreview";
import OutputConsole from "@/components/OutputConsole";

export default function Home() {
  const [generatedCode, setGeneratedCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [output, setOutput] = useState("");

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-100 to-cyan-100 p-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-6xl font-black bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
            Mini Blockly Studio
          </h1>

          <p className="mt-3 text-lg text-slate-600">
            Build programs visually using drag-and-drop blocks and generate real JavaScript or Python code.
          </p>
        </div>

        <div className="grid lg:grid-cols-[320px_1fr] gap-6 mb-6">

          <div className="rounded-3xl bg-white/70 backdrop-blur-lg border border-white p-6 shadow-xl">

            <h2 className="text-xl font-bold mb-4">
              🚀 Quick Guide
            </h2>

            <div className="space-y-4">

              <div className="rounded-2xl bg-violet-100 p-4">
                <p className="font-semibold">
                  1. Drag Blocks
                </p>
                <p className="text-sm text-slate-600">
                  Drag Repeat, Print, Text and Number blocks into the workspace.
                </p>
              </div>

              <div className="rounded-2xl bg-blue-100 p-4">
                <p className="font-semibold">
                  2. Connect Logic
                </p>
                <p className="text-sm text-slate-600">
                  Snap blocks together like LEGO pieces.
                </p>
              </div>

              <div className="rounded-2xl bg-cyan-100 p-4">
                <p className="font-semibold">
                  3. Generate Code
                </p>
                <p className="text-sm text-slate-600">
                  Convert visual logic into JavaScript or Python.
                </p>
              </div>

              <div className="rounded-2xl bg-green-100 p-4">
                <p className="font-semibold">
                  4. Run Program
                </p>
                <p className="text-sm text-slate-600">
                  Execute your generated code and see the output.
                </p>
              </div>

            </div>
          </div>

          <BlocklyEditor
            onGenerateCode={(code, lang) => {
              setGeneratedCode(code);
              setLanguage(lang);
            }}
            setOutput={setOutput}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <CodePreview
            code={generatedCode}
            language={language}
          />

          <OutputConsole
            output={output}
          />
        </div>

      </div>
    </main>
  );
}