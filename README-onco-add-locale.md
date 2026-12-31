# onco-add-locale.mjs

Standalone, zero-dependency CLI script to audit, scaffold, extend, and translate OnCo's i18n JSON files across arbitrary nested hierarchies.

## Features
- **Schema-agnostic traversal:** Automatically discovers the locales directory (public/locales, locales, src/locales, messages, or --locales-dir) and handles both multi-file directories (en/*.json) and single-file (en.json) layouts at any nesting depth.
- **Incremental sync:** Preserves existing human translations and only translates missing keys or untranslated English strings (unless --overwrite is passed).
- **Placeholder & script validation:** Preserves {{variable}} / {variable} interpolations, HTML tags, URLs, gene/protein symbols, and clinical trial IDs, with automatic retry/model fallback and script-bleed checks.
- **Zero dependencies:** Uses Node.js built-ins (node:fs, node:path, fetch) only.

## Usage

    node scripts/onco-add-locale.mjs --audit
    GEMINI_API_KEY=your_key node scripts/onco-add-locale.mjs es --name "Spanish"
    node scripts/onco-add-locale.mjs ja --skip-translate
    GEMINI_API_KEY=your_key node scripts/onco-add-locale.mjs --sync

## CLI Flags
- --audit [code]: Audit all discovered locales (or a single locale code) against the source locale.
- --sync: Extend and translate all existing non-source locales incrementally.
- --name "<Language>": Human-readable target language name passed to the translation prompt.
- --locales-dir <path>: Explicitly specify the locales directory if not in a standard path.
- --source <code>: Source locale code (defaults to en).
- --skip-translate: Copy/backfill keys from the source locale without calling the Gemini API.
- --overwrite: Re-translate all keys even if a translation already exists.
- --model <model>: Override the default Gemini model (gemini-2.5-flash-lite).
