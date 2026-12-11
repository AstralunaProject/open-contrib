// The roadmap is model output built from text anyone can write in an issue, and it is posted as a
// comment. A stray @name in it would notify that person or team, so mentions outside code are
// wrapped in backticks. Code spans and fenced blocks are left alone: GitHub never notifies from
// code, and inserting characters there would break commands like `npm i @types/node`.
const SPAN_OR_MENTION = /(`+)[\s\S]*?\1(?!`)|(^|[^\w`])@([a-z\d](?:[a-z\d-]{0,38})(?:\/[\w.-]+)?)/gi;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;

export function neutralizeMentions(markdown: string): string {
  let open: string | undefined;
  return markdown
    .split('\n')
    .map((line) => {
      const match = FENCE.exec(line);
      const fence = match?.[1];
      if (open) {
        const closes =
          fence !== undefined && fence[0] === open[0] && fence.length >= open.length && !line.slice(match?.[0].length).trim();
        if (closes) open = undefined;
        return line;
      }
      if (fence) {
        open = fence;
        return line;
      }
      return line.replace(SPAN_OR_MENTION, (match, ticks: string | undefined, before: string, name: string) =>
        ticks ? match : `${before}\`@${name}\``,
      );
    })
    .join('\n');
}
