import { useState } from "react";

export default function InlineCopyButton() {
  const [copied, setCopied] = useState(false);
  const textToCopy = "npm install @example/package";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl w-full space-y-8">
        {/* Example 1: Command line style */}
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
          <div className="flex items-center justify-between gap-2">
            <span>{textToCopy}</span>
            <button
              onClick={handleCopy}
              className="flex-shrink-0 p-1.5 rounded hover:bg-gray-700 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <span>Check</span> : <span>copy</span>}
            </button>
          </div>
        </div>

        {/* Example 2: Inline with paragraph text */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-gray-700">
            To get started, run the command{" "}
            <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded font-mono text-sm">
              {textToCopy}
              <button
                onClick={handleCopy}
                className="inline-flex p-0.5 rounded hover:bg-gray-200 transition-colors"
                title="Copy to clipboard"
              >
                {copied ? <span>Check</span> : <span>copy</span>}
              </button>
            </span>{" "}
            in your terminal.
          </p>
        </div>

        {/* Example 3: Minimal inline button */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-mono text-sm">
              {textToCopy}
            </span>
            <button
              onClick={handleCopy}
              className="p-1 rounded hover:bg-gray-100 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <span>Check</span> : <span>copy</span>}
            </button>
          </div>
        </div>

        {/* Example 4: With label */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <code className="text-sm text-gray-700">{textToCopy}</code>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
