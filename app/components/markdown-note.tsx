import ReactMarkdown from "react-markdown";

export function MarkdownNote({ content }: { content: string }) {
  return (
    <div className="text-sm text-gray-700 bg-amber-50 border border-amber-100 rounded-lg p-3">
      <ReactMarkdown
        components={{
          p: ({ children }) => (
            <p className="mb-2 whitespace-pre-wrap leading-relaxed last:mb-0">
              {children}
            </p>
          ),
          h1: ({ children }) => (
            <h1 className="mb-2 text-xl font-bold">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-2 text-lg font-bold">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-2 text-base font-semibold">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="mb-2 text-sm font-semibold">{children}</h4>
          ),
          h5: ({ children }) => (
            <h5 className="mb-2 text-sm font-medium">{children}</h5>
          ),
          h6: ({ children }) => (
            <h6 className="mb-2 text-xs font-medium">{children}</h6>
          ),
          ul: ({ children }) => (
            <ul className="my-2 list-disc space-y-1 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 list-decimal space-y-1 pl-5">{children}</ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          a: ({ children, href }) => (
            <a
              href={href}
              className="underline underline-offset-2"
              rel="noreferrer"
              target="_blank"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
