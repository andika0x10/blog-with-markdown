import bash from "highlight.js/lib/languages/bash";

/**
 * The built-in bash grammar only colors commands from a fixed list, so `git`,
 * `zip`, `npm`, etc. stay plain. This also colors any word in command position,
 * plus option flags.
 */
export default function highlightBash(hljs) {
  const language = bash(hljs);
  const reserved = [...language.keywords.keyword, ...language.keywords.literal];

  language.contains.push(
    {
      // First word of a line (unless the line continues the previous one),
      // or the word after | ; &
      scope: "built_in",
      begin: /(?<=(?:(?<!\\\n)^|[|;&])[ \t]*)[A-Za-z_][\w.-]*(?![\w.\-=+\/])/,
      "on:begin": (match, response) => {
        if (reserved.includes(match[0])) response.ignoreMatch();
      },
    },
    {
      // -x, --long-option, -@
      scope: "attr",
      begin: /(?<=[ \t])--?[A-Za-z0-9@][\w-]*/,
    }
  );

  return language;
}
