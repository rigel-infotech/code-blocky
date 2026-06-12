"use client";

import { useEffect, useRef } from "react";
import * as Blockly from "blockly";
import { toolbox } from "@/lib/toolbox";
import { javascriptGenerator } from "blockly/javascript";
import { pythonGenerator } from "blockly/python";

type BlocklyEditorProps = {
  onGenerateCode: (
    code: string,
    language: string
  ) => void;

  setOutput: React.Dispatch<
    React.SetStateAction<string>
  >;
};
export default function BlocklyEditor({
  onGenerateCode,
  setOutput,
}: BlocklyEditorProps) {
  const blocklyDiv = useRef<HTMLDivElement | null>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);

useEffect(() => {
  if (!blocklyDiv.current) return;

  workspaceRef.current = Blockly.inject(
    blocklyDiv.current,
    {
      toolbox,
    }
  );

  setTimeout(() => {
    Blockly.svgResize(
      workspaceRef.current!
    );
  }, 100);

  return () => {
    workspaceRef.current?.dispose();
  };
}, []);

  const generateJavaScript = () => {
    if (!workspaceRef.current) return;

    const code = javascriptGenerator.workspaceToCode(workspaceRef.current);

    onGenerateCode(code, "JavaScript");
  };

  const generatePython = () => {
    if (!workspaceRef.current) return;

    const code = pythonGenerator.workspaceToCode(workspaceRef.current);

    onGenerateCode(code, "Python");
  };

const runCode = () => {
  if (!workspaceRef.current) return;

  const executableCode =
    javascriptGenerator
      .workspaceToCode(
        workspaceRef.current
      )
      .replaceAll(
        "window.alert",
        "console.log"
      );

  let logs: string[] = [];

  const originalConsoleLog =
    console.log;

  console.log = (...args) => {
    logs.push(args.join(" "));
  };

  try {
    new Function(executableCode)();

    setOutput(logs.join("\n"));
  } catch (error) {
    setOutput(
      `Error: ${
        error instanceof Error
          ? error.message
          : String(error)
      }`
    );
  }

  console.log = originalConsoleLog;
};

 return (
  <div className="rounded-3xl overflow-hidden bg-white/70 backdrop-blur-lg border border-white shadow-xl">

    <div className="px-6 py-4 border-b bg-white/60">
      <h2 className="text-xl font-bold">
        🎨 Blockly Workspace
      </h2>
    </div>
<div className="p-2 bg-white">
  <div
    ref={blocklyDiv}
    className="h-[600px] w-full rounded-xl overflow-hidden"
  />
</div>

    <div className="p-6 flex flex-wrap gap-3 bg-white/50">

      <button
        onClick={generateJavaScript}
        className="px-5 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg hover:scale-105 transition"
      >
        Generate JavaScript
      </button>

      <button
        onClick={generatePython}
        className="px-5 py-3 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:scale-105 transition"
      >
        Generate Python
      </button>

      <button
        onClick={runCode}
        className="px-5 py-3 rounded-xl font-semibold bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg hover:scale-105 transition"
      >
        ▶ Run Program
      </button>

    </div>
  </div>
);
}
