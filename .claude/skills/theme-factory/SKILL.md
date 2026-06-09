---
name: theme-factory
description: >
  Toolkit for styling artifacts with professional themes. Apply consistent color palettes and
  font pairings to any artifact — slides, docs, reports, HTML landing pages, dashboards, and more.
  Includes 10 pre-set themes and the ability to generate custom themes on-the-fly. Use this skill
  whenever the user asks to style, theme, or brand an artifact, mentions wanting a "color scheme",
  "font pairing", "visual identity", or "theme" for any deliverable, or when the user wants to
  change the look-and-feel of an existing artifact. Also trigger when the user says things like
  "make it look more professional", "give it a modern style", "apply branding", or "change the
  colors/fonts". Even if the user doesn't say "theme" explicitly, if they're asking for consistent
  visual styling across an artifact, this is the right skill.
---

# Theme Factory

A curated collection of professional themes, each with carefully selected color palettes and font
pairings. Once a theme is chosen, it can be applied to any artifact — slide decks, documents,
reports, HTML pages, dashboards, and more.

## What Each Theme Includes

- A cohesive color palette with hex codes (primary, secondary, accent, background, text colors)
- Complementary font pairings for headers and body text
- A distinct visual identity suitable for different contexts and audiences

## Workflow

Follow these steps whenever a user wants to apply a theme:

### Step 1: Show the Theme Showcase

Present the `theme-showcase.pdf` file (located in this skill's directory) to the user so they
can visually browse all 10 available themes. Do not modify this file — simply display it for
viewing. Use `present_files` to share it.

### Step 2: Ask for Their Choice

Ask the user which theme they'd like to apply. Present the list of available themes:

1. **Ocean Depths** — Professional and calming maritime theme
2. **Sunset Boulevard** — Warm and vibrant sunset colors
3. **Forest Canopy** — Natural and grounded earth tones
4. **Modern Minimalist** — Clean and contemporary grayscale
5. **Golden Hour** — Rich and warm autumnal palette
6. **Arctic Frost** — Cool and crisp winter-inspired theme
7. **Desert Rose** — Soft and sophisticated dusty tones
8. **Tech Innovation** — Bold and modern tech aesthetic
9. **Botanical Garden** — Fresh and organic garden colors
10. **Midnight Galaxy** — Dramatic and cosmic deep tones

If none of these fit, offer to create a custom theme (see "Creating a Custom Theme" below).

### Step 3: Wait for Selection

Get explicit confirmation about the chosen theme before proceeding.

### Step 4: Apply the Theme

1. Read the corresponding theme file from the `themes/` directory (e.g., `themes/ocean-depths.md`)
2. Apply the specified colors and fonts consistently throughout the artifact
3. Ensure proper contrast and readability — check that text colors work against background colors
4. Maintain the theme's visual identity across all elements (slides, sections, components, etc.)

When applying themes to different artifact types:

- **Slide decks (PPTX):** Apply background color, heading/body fonts, accent colors for
  highlights, and ensure slide master consistency.
- **HTML/React artifacts:** Use CSS variables or inline styles with the theme's palette. Apply
  font imports for Google Fonts.
- **Word documents (DOCX):** Set heading styles, body font, accent colors for tables/charts.
- **PDFs:** Use the color palette in reportlab or equivalent when generating.
- **Markdown:** Add frontmatter or style hints noting the theme for downstream rendering.

## Creating a Custom Theme

When none of the existing themes fit, generate a new one:

1. Ask the user for a brief description of what they're going for (mood, industry, brand colors,
   inspiration, etc.)
2. Generate a theme with the same structure as the existing ones — give it a creative name that
   describes the font/color combination
3. Show the theme to the user for review before applying it
4. Once approved, apply it using the same process as a pre-set theme

A custom theme should include all the same fields as the pre-set themes: name, description,
color palette (primary, secondary, accent, background, surface, text, text-light), header font,
body font, and usage notes.

## Theme File Location

All theme definition files live in the `themes/` subdirectory of this skill:

- `themes/ocean-depths.md`
- `themes/sunset-boulevard.md`
- `themes/forest-canopy.md`
- `themes/modern-minimalist.md`
- `themes/golden-hour.md`
- `themes/arctic-frost.md`
- `themes/desert-rose.md`
- `themes/tech-innovation.md`
- `themes/botanical-garden.md`
- `themes/midnight-galaxy.md`

The showcase PDF is at: `theme-showcase.pdf` (in the skill root directory).
