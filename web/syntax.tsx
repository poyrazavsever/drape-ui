import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";
import css from "highlight.js/lib/languages/css";
import json from "highlight.js/lib/languages/json";
import xml from "highlight.js/lib/languages/xml";
import bash from "highlight.js/lib/languages/bash";

for (const [name, language] of Object.entries({ typescript, css, json, xml, bash }))
  hljs.registerLanguage(name, language);
export function Syntax({
  code,
  lang = "tsx",
  dark = false,
}: {
  code: string;
  lang?: string;
  dark?: boolean;
}) {
  const language = /^(tsx?|jsx?|javascript)$/.test(lang) ? "typescript" : lang;
  const className = "dw-syntax" + (dark ? " dw-night" : "");
  if (/^(\$ )?(npm|npx|yarn|pnpm|bun)\s/.test(code) && !code.includes("\n")) {
    const [, prompt, command, args] = code.match(/^(\$ )?(\S+)(.*)$/)!;
    return (
      <span className={className}>
        {prompt}
        <span className="hljs-keyword">{command}</span>
        <span className="hljs-string">{args}</span>
      </span>
    );
  }
  const html = hljs.highlight(code, {
    language: hljs.getLanguage(language) ? language : "typescript",
  }).value;
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
