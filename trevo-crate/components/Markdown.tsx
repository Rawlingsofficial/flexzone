import ReactMarkdown from "react-markdown";

export function Markdown({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div
      className={`prose prose-sm sm:prose-base max-w-none prose-headings:font-heading prose-headings:uppercase prose-headings:tracking-tight prose-a:text-ink prose-a:underline hover:prose-a:text-brand ${className}`}
    >
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
