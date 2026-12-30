import { Marked, Token } from 'marked';

/** Blocks (paragraphs, lists, headings) shown before "show more". */
const INTRO_BLOCKS = 5;
/** The section title above is an h2. */
const TOP_HEADING = 3;

const marked = new Marked();

export interface RenderedMarkdown {
  introHtml: string;
  /** Empty when the text is short. */
  restHtml: string;
}

/** The HTML is not safe yet: bind it with [innerHTML], where Angular sanitizes it. */
export function renderMarkdown(markdown: string): RenderedMarkdown {
  const blocks = marked.lexer(markdown).filter((token) => token.type !== 'space');
  const introLength = blocks.length > INTRO_BLOCKS + 1 ? findIntroLength(blocks) : blocks.length;
  return {
    introHtml: toHtml(blocks.slice(0, introLength)),
    restHtml: toHtml(blocks.slice(introLength)),
  };
}

/** Does not end the intro with a heading whose text would be hidden. */
function findIntroLength(blocks: readonly Token[]): number {
  return blocks[INTRO_BLOCKS - 1].type === 'heading' ? INTRO_BLOCKS - 1 : INTRO_BLOCKS;
}

function toHtml(blocks: Token[]): string {
  marked.walkTokens(blocks, lowerHeading);
  return marked.parser(blocks);
}

function lowerHeading(token: Token): void {
  if (token.type === 'heading') {
    token['depth'] = Math.min(6, Math.max(TOP_HEADING, token['depth'] + 1));
  }
}
