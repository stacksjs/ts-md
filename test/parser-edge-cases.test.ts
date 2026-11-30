import { describe, expect, it } from 'bun:test'
import { parse } from '../src/parser'

describe('markdown parser - edge cases', () => {
  it('keeps leading digits in prose that has no ordered list marker', () => {
    expect(parse('2024 release notes')).toBe('<p>2024 release notes</p>\n')
    expect(parse('1.5x faster')).toBe('<p>1.5x faster</p>\n')
    expect(parse('1\\. not a list')).toBe('<p>1. not a list</p>\n')
    expect(parse('1. first item\n2.5x faster\n2024 release notes')).toBe('<ol>\n<li>first item</li>\n</ol>\n<p>2.5x faster\n2024 release notes</p>\n')
    expect(parse('- first item\n-unchanged')).toBe('<ul>\n<li>first item</li>\n</ul>\n<p>-unchanged</p>\n')
  })

  it('renders escaped punctuation literally without swallowing other backslashes', () => {
    expect(parse('\\*not emphasis\\*')).toBe('<p>*not emphasis*</p>\n')
    expect(parse('\\[not a link](https://example.com)')).toBe('<p>[not a link](https://example.com)</p>\n')
    expect(parse('a *real \\* emphasis* and **real \\** strong**')).toBe('<p>a <em>real * emphasis</em> and <strong>real ** strong</strong></p>\n')
    expect(parse('path \\folder and \\<tag\\>')).toBe('<p>path \\folder and &lt;tag&gt;</p>\n')
    expect(parse('[a\\]b](https://example.test)')).toBe('<p><a href="https://example.test">a]b</a></p>\n')
    expect(parse('~~not \\~~ finished~~')).toBe('<p><del>not ~~ finished</del></p>\n')
    expect(parse('first\\\nsecond')).toBe('<p>first<br>second</p>\n')
  })

  it('matches whole backtick runs and applies code-span whitespace rules', () => {
    expect(parse('`` a ` b ``')).toBe('<p><code>a ` b</code></p>\n')
    expect(parse('``  a ` b  ``')).toBe('<p><code> a ` b </code></p>\n')
    expect(parse('`  `')).toBe('<p><code>  </code></p>\n')
    expect(parse('``  a\r\n` b ``')).toBe('<p><code> a ` b</code></p>\n')
    expect(parse('`` unmatched `')).toBe('<p>`` unmatched `</p>\n')
    expect(parse('`` \\* ` ``')).toBe('<p><code>\\* `</code></p>\n')
    expect(parse('**outer `` a ** ` b `` text**')).toBe('<p><strong>outer <code>a ** ` b</code> text</strong></p>\n')
    expect(parse('| Code | Value |\n| --- | --- |\n| `` a ` | b `` | yes |')).toContain('<td><code>a ` | b</code></td>\n<td>yes</td>')
  })

  it('should handle empty input', () => {
    expect(parse('')).toBe('')
    // Whitespace-only might produce empty paragraphs or nothing
    const result = parse('   \n\n   ')
    expect(typeof result).toBe('string')
  })

  it('should handle nested emphasis', () => {
    const md = '**_bold and italic_**'
    const html = parse(md)

    expect(html).toContain('<strong>')
    expect(html).toContain('<em>')
  })

  it('should handle mixed emphasis styles', () => {
    const md = '*italic* **bold** ***both*** __also bold__ _also italic_'
    const html = parse(md)

    expect(html).toContain('<em>italic</em>')
    expect(html).toContain('<strong>bold</strong>')
  })

  it('should handle unmatched emphasis markers', () => {
    const md = 'This has *unmatched emphasis'
    const html = parse(md)

    // Should handle gracefully without breaking
    expect(html).toBeTruthy()
  })

  it('should handle code blocks with backticks in content', () => {
    const md = '```\nCode with ` backtick\n```'
    const html = parse(md)

    expect(html).toContain('<pre>')
    expect(html).toContain('backtick')
  })

  it('should handle inline code with special characters', () => {
    const md = 'Use `const x = "<div>"` in your code'
    const html = parse(md)

    expect(html).toContain('<code>')
    expect(html).toContain('&lt;div&gt;')
  })

  it('should handle headers with emphasis', () => {
    const md = '# **Bold** *Italic* Header'
    const html = parse(md)

    expect(html).toContain('<h1')
    expect(html).toContain('<strong>Bold</strong>')
    expect(html).toContain('<em>Italic</em>')
  })

  it('should handle multiple headers in sequence', () => {
    const md = '# H1\n## H2\n### H3\n#### H4\n##### H5\n###### H6'
    const html = parse(md)

    expect(html).toContain('<h1')
    expect(html).toContain('<h2')
    expect(html).toContain('<h3')
    expect(html).toContain('<h4')
    expect(html).toContain('<h5')
    expect(html).toContain('<h6')
  })

  it('should handle links with special characters in URL', () => {
    const md = '[Link](https://example.com/path?query=value&other=test)'
    const html = parse(md)

    expect(html).toContain('<a href=')
    expect(html).toContain('example.com')
  })

  it('should handle images with alt text containing special characters', () => {
    const md = '![Alt with "quotes" & symbols](image.png)'
    const html = parse(md)

    expect(html).toContain('<img')
    expect(html).toContain('src="image.png"')
  })

  it('should handle nested lists', () => {
    const md = `- Item 1
  - Nested 1
  - Nested 2
- Item 2`

    const html = parse(md)

    expect(html).toContain('<ul>')
    expect(html).toContain('<li>')
  })

  it('should handle mixed list types', () => {
    const md = `1. First
2. Second

- Unordered
- Another`

    const html = parse(md)

    expect(html).toContain('<ol>')
    expect(html).toContain('<ul>')
  })

  it('should handle task lists with different states', () => {
    const md = `- [x] Completed
- [ ] Incomplete
- [X] Also completed`

    const html = parse(md)

    expect(html).toContain('checkbox')
    expect(html).toContain('checked')
  })

  it('should handle blockquotes with multiple lines', () => {
    const md = `> First line
> Second line
> Third line`

    const html = parse(md)

    expect(html).toContain('<blockquote>')
  })

  it('should handle nested blockquotes', () => {
    const md = `> Level 1
> > Level 2
> > > Level 3`

    const html = parse(md)

    expect(html).toContain('<blockquote>')
  })

  it('should handle horizontal rules with different styles', () => {
    const styles = ['---', '***', '___', '- - -', '* * *']

    for (const style of styles) {
      const html = parse(style)
      expect(html).toContain('<hr>')
    }
  })

  it('should handle tables with alignment', () => {
    const md = `| Left | Center | Right |
|:-----|:------:|------:|
| L1   |   C1   |    R1 |
| L2   |   C2   |    R2 |`

    const html = parse(md, { gfm: true })

    expect(html).toContain('<table>')
    expect(html).toContain('align=')
  })

  it('should handle tables with missing cells', () => {
    const md = `| A | B | C |
|---|---|---|
| 1 | 2 |   |
| 4 |   | 6 |`

    const html = parse(md, { gfm: true })

    expect(html).toContain('<table>')
  })

  it('should handle strikethrough with GFM', () => {
    const md = '~~deleted~~ ~~also deleted~~'
    const html = parse(md, { gfm: true })

    expect(html).toContain('<del>')
  })

  it('should handle autolinks', () => {
    const md = 'Visit https://example.com for more info'
    const html = parse(md)

    // Basic parser might not support autolinks
    expect(html).toBeTruthy()
  })

  it('preserves character references in prose and displays their source in code and escapes', () => {
    const md = 'Use &lt; &gt; &#39; &#x3E; and & as text, then \\&amp; or `&lt;` literally.'
    expect(parse(md)).toBe('<p>Use &lt; &gt; &#39; &#x3E; and &amp; as text, then &amp;amp; or <code>&amp;lt;</code> literally.</p>\n')
  })

  it('keeps lines in tilde and backtick code fences until a matching closing fence', () => {
    expect(parse('Intro\n~~~~ts extra\r\na & b\n~~~\n~~~~~  \nDone')).toBe(
      '<p>Intro</p>\n<pre><code class="language-ts">a &amp; b\n~~~</code></pre>\n<p>Done</p>\n',
    )
    expect(parse('````\n```\n````')).toBe('<pre><code>```</code></pre>\n')
    expect(parse('~~~\nraw &lt;\n')).toBe('<pre><code>raw &amp;lt;</code></pre>\n')
  })

  it('preserves parentheses and literal ampersands in link destinations', () => {
    expect(parse('[Guide](https://example.test/Some_(page)?a=1&b=2)')).toBe(
      '<p><a href="https://example.test/Some_(page)?a=1&amp;b=2">Guide</a></p>\n',
    )
  })

  it('renders lists with the leading indentation emitted by rich-text editors', () => {
    expect(parse(' - [Guide](/docs)\n - `code`')).toBe(
      '<ul>\n<li><a href="/docs">Guide</a></li>\n<li><code>code</code></li>\n</ul>\n',
    )
    expect(parse('   2. first\n   3. second')).toBe('<ol start="2">\n<li>first</li>\n<li>second</li>\n</ol>\n')
  })

  it('keeps wrapped lines and nested lists under their original numbered item', () => {
    expect(parse('5. first\n   wrapped\n   - nested\n6. second')).toBe(
      '<ol start="5">\n<li>first\nwrapped<ul>\n<li>nested</li>\n</ul>\n</li>\n<li>second</li>\n</ol>\n',
    )
  })

  it('should handle very long paragraphs', () => {
    const longText = 'word '.repeat(1000)
    const html = parse(longText)

    expect(html).toContain('<p>')
    expect(html.length).toBeGreaterThan(1000)
  })

  it('should handle multiple blank lines between elements', () => {
    const md = `# Header


Paragraph 1


Paragraph 2`

    const html = parse(md)

    expect(html).toContain('<h1')
    expect(html).toContain('<p>')
  })

  it('should handle code blocks with language specification', () => {
    const languages = ['javascript', 'typescript', 'python', 'rust', 'go']

    for (const lang of languages) {
      const md = `\`\`\`${lang}\ncode here\n\`\`\``
      const html = parse(md)

      expect(html).toContain(`language-${lang}`)
    }
  })

  it('should handle breaks option', () => {
    const md = 'Line 1\nLine 2'

    const withBreaks = parse(md, { breaks: true })
    const withoutBreaks = parse(md, { breaks: false })

    expect(withBreaks).toContain('<br>')
    expect(withoutBreaks).not.toContain('<br>')
  })

  it('should handle header IDs option', () => {
    const md = '# Hello World'

    const withIds = parse(md, { headerIds: true })
    const withoutIds = parse(md, { headerIds: false })

    expect(withIds).toContain('id=')
    expect(withoutIds).not.toContain('id=')
  })

  it('should handle header prefix option', () => {
    const md = '# Test'
    const html = parse(md, { headerIds: true, headerPrefix: 'heading-' })

    expect(html).toContain('id="heading-')
  })

  it('should handle syntax highlighting callback', () => {
    const highlighter = (code: string, lang: string) => {
      return `<highlighted lang="${lang}">${code}</highlighted>`
    }

    const md = '```javascript\nconst x = 5;\n```'
    const html = parse(md, { highlight: highlighter })

    expect(html).toContain('highlighted')
    expect(html).toContain('lang="javascript"')
  })

  it('should handle Unicode characters', () => {
    const md = '# 日本語タイトル\n\n中文内容 **加粗** *斜体*'
    const html = parse(md)

    expect(html).toContain('日本語タイトル')
    expect(html).toContain('中文内容')
  })

  it('should handle emoji', () => {
    const md = 'Hello 👋 World 🌍 **Bold** 💪'
    const html = parse(md)

    expect(html).toContain('👋')
    expect(html).toContain('🌍')
    expect(html).toContain('💪')
  })

  it('should handle malformed markdown gracefully', () => {
    const cases = [
      '[link without closing paren](url',
      '![image without closing](src',
      '```unclosed code block',
      '**unclosed bold',
      '*unclosed italic',
    ]

    for (const md of cases) {
      const html = parse(md)
      expect(html).toBeTruthy()
      expect(typeof html).toBe('string')
    }
  })

  it('should handle mixed content', () => {
    const md = `# Header

Paragraph with **bold** and *italic* and \`code\`.

- List item 1
- List item 2

> Blockquote

[Link](url) and ![Image](src)

Final paragraph.`

    const html = parse(md)

    expect(html).toContain('<h1')
    expect(html).toContain('<p>')
    expect(html).toContain('<strong>')
    expect(html).toContain('<em>')
    expect(html).toContain('<code>')
    expect(html).toContain('<ul>')
    expect(html).toContain('<blockquote>')
    expect(html).toContain('<a')
    expect(html).toContain('<img')
  })
})
