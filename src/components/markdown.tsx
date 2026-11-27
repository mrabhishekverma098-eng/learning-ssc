import katex from "katex";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import type { Lang } from "@/lib/types";
import { Diagram } from "./diagrams";

type HastNode = { type: string; tagName?: string; value?: string; properties?: { className?: string[] }; children?: HastNode[] };

/**
 * Renders lesson Markdown with GFM tables, KaTeX math ($…$ and $$…$$) and diagrams
 * (a ```diagram block whose body is a diagram id). Raw HTML is not allowed.
 */
export function Markdown({ children, className = "", lang = "en" }: { children: string; className?: string; lang?: Lang }) {
  return (
    <div className={`prose ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: "ignore" }]]}
        components={{
          a: ({ href, children }) => {
            const external = href?.startsWith("http");
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                {children}
              </a>
            );
          },
          pre: ({ node, children }) => {
            const code = (node as HastNode | undefined)?.children?.[0];
            if (code?.tagName === "code" && code.properties?.className?.includes("language-diagram")) {
              const id = (code.children?.[0]?.value ?? "").trim();
              return <Diagram id={id} lang={lang} />;
            }
            return <pre>{children}</pre>;
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** Server-rendered display formula. */
export function Formula({ latex }: { latex: string }) {
  const html = katex.renderToString(latex, { displayMode: true, throwOnError: false, strict: "ignore", trust: false });
  return <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
}
