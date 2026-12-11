import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { neutralizeMentions } from '../src/core/mentions.js';

describe('neutralizeMentions', () => {
  it('wraps mentions in prose so GitHub does not notify', () => {
    assert.equal(neutralizeMentions('Ask @octocat or @acme/core first.'), 'Ask `@octocat` or `@acme/core` first.');
    assert.equal(neutralizeMentions('- @ana\n(@bob)'), '- `@ana`\n(`@bob`)');
  });

  it('leaves email addresses and inline code alone', () => {
    const text = 'Mail dev@acme.dev and run `npm i @types/node`.';
    assert.equal(neutralizeMentions(text), text);
  });

  it('leaves fenced code blocks alone, including longer fences', () => {
    const text = ['```sh', 'npm i @octokit/rest', '```', '````md', '```', '@inside', '```', '````', 'then @after'].join('\n');
    const expected = text.replace('then @after', 'then `@after`');
    assert.equal(neutralizeMentions(text), expected);
  });
});
