# AI Agent Instructions — boodoo-starter-html

- **Framework**: Boodoo Framework (`boodoo`), zero-dependency CSS & vanilla JS.
- **Docs**: https://boodooframework.com/llms.txt
- **Rules**:
  - Always include `id` or `name` on `<input>`, `<select>`, and `<textarea>` elements.
  - Wrap all text in semantic elements (`<p>`, `<span>`, `<h1>`–`<h6>`, `<label>`), never naked inside `<div>` or `<section>`.
  - Use `var(--boodoo-*)` tokens for custom styles.
  - Use `bg-*-subtle` utilities (`bg-primary-subtle`, `bg-secondary-subtle`, `bg-success-subtle`, `bg-danger-subtle`, `bg-warning-subtle`, `bg-info-subtle`) instead of `bg-soft-*`.
  - **Icons**: Always use `haticons` (`<i class="hi-..." aria-hidden="true"></i>`, https://www.npmjs.com/package/haticons) instead of inline `<svg>` or other icon libraries.
