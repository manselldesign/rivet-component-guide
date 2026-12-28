# Form (internal use only)

## What it is
A panel that gathers the details an office needs, like a parking permit request, in titled sections with a button to send them.

- Parking permit and ID card requests
- Event and orientation registration
- Scholarship and award applications
- Contact forms for a department or office

## When to use it
- Several details sent at once, like an event registration
- Questions that fall into groups, like contact details and program choices
- The same details needed from everyone, like a parking permit request

## When not to use it
- One quick decision or a short note. Use a [dialog](#dialog) instead
- A single search box. Use an [input group](#input-group) instead
- A long application split over several pages. Show progress with [steps](#steps) instead

## Plain or Filled?
Ask one question: **Is the form the main thing on the page?** If it is, use Filled. If it sits on a page with its own hero or heading, use Plain.

| Behind the form | Examples | Use |
| :--- | :--- | :--- |
| A page that exists only for the form | Parking permit request | Filled |
| A stand-alone application | Study abroad scholarship application | Filled |
| A campus-wide sign-up | Welcome Week volunteer sign-up | Filled |
| A short form at the end of a program page | Request information about the MBA program | Plain |
| A form below a hero that already sets the scene | Orientation registration on the New Students page | Plain |
| A form on an event page | RSVP for the Jacobs School spring recital | Plain |

## Types

### Header
- **Plain:** Title and description on the page, with a thin line below. Use it when the page already has a hero or heading
- **Filled:** Title and description on a color band, crimson on Light pages. Use it when the form is the page's main content

### Field types
Each section holds any mix of these. Every field has its own page.

| Type | Use it for |
| :--- | :--- |
| [Text input](#text-input) | Short answers, like a name or student ID |
| [Select input](#select-input) | One choice from a long list, like a campus or major |
| [Textarea](#textarea) | Longer answers, like the reason for a request |
| [Checkbox](#checkbox) | Any number of choices, or one agreement |
| [Radio](#radio) | Exactly one choice from two to six options |
| [File input](#file-input) | Attaching a document, like a transcript |
| [Input group](#input-group) | A field joined to a button, like a search box |
| [Switch](#switch) | A setting that turns on or off right away |

### Optional parts
- **Sticker:** Only when it matches the topic, like a parking pass on a permit form
- **Description:** Who the form is for and what to have ready
- **Alert:** News for everyone filling it in, like a new deadline
- **Section note:** A promise or explanation, like how contact details are used
- **Required-field note:** Once, in the first section, when any field is required
- **Subsection title:** Only when a section holds two or more groups of fields
- **Secondary button:** A real second choice, like Save draft or Cancel

## Writing tips
- **Form title:** Name the task, like "Request a parking permit"
- **Description:** One or two sentences. Say who it's for and what to have ready
- **Section titles:** Say what's inside, like "Your vehicle"
- **Labels:** One question per field. Mark required fields with an asterisk
- **Helper text:** Formats and limits, like "8 characters, no spaces"
- **Errors:** Say what went wrong and how to fix it, like "Choose your campus"
- **Buttons:** Name the result, like "Submit request", not "Submit"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Labels, borders and messages pass contrast in Light, Dark and Crimson
- **Content:** Every field has a visible label. Placeholder text never replaces it
- **Content:** The form says once, at the top, what the asterisk means
- **Content:** Error messages say how to fix the problem
- **Developer:** Each section is a `fieldset` with its title as the `legend`
- **Developer:** Messages are tied to their field (`aria-describedby`) and announced when the form is sent
- **Developer:** Tab order follows the page, top to bottom. Nothing sends on its own

---

## Developer spec checklist

States: every field and button keeps its own hover, focus and disabled looks, as on its own page (see Field types above and [Button](#button)). The form itself has no hover, focus or disabled state. See [States](#states) and [Read-only values](#form-fields) in Foundations.

**Shared rules**

- **Structure:** header, optional alert, sections, then buttons. Each section has a title, an optional note and required-field note, an optional subsection title, then its fields
- **Surface:** `background/raised` fill, `shadow/lg`, no radius
- **Width:** fields fill the form column, up to 640px. See [Form fields](#form-fields) in Foundations. Switch keeps its own size
- **Spacing:** set as gaps between parts, so fields and sections can be added, removed or reordered without new spacing. A hidden part takes its gap with it
- **Mobile:** header and body sides drop to `spacing/24`; buttons wrap instead of sitting side by side

| Header | Background | Title | Description | Divider |
| --- | --- | --- | --- | --- |
| Plain | None | `text/strong` | `text/default` | 1px `border/default` below |
| Filled | `component/hero/background` | `text/on-brand-fixed` | `text/on-brand-fixed` | None |

| Element | Desktop | Mobile |
| --- | --- | --- |
| Header padding | `spacing/responsive/2xl` top and sides (64px), `spacing/responsive/lg` bottom (48px) | `spacing/responsive/2xl` top (48px), `spacing/24` sides (24px), `spacing/responsive/lg` bottom (36px) |
| Sticker | 80px, `spacing/16` below (16px) | 64px |
| Form title | `display/md/strong` (42 / 48px) | (23 / 28px) |
| Title to description | `spacing/24` (24px) | Same |
| Form description | `body/base/regular` (18 / 28px) | (16 / 24px) |
| Body padding | `spacing/responsive/2xl` all sides (64px) | `spacing/responsive/2xl` top and bottom (48px), `spacing/24` sides (24px) |
| Alert | [Alert](#alert), Default type, fills the column; `spacing/responsive/lg` below (48px) | 36px below |
| Between sections | `spacing/responsive/2xl` (64px) | (48px) |
| Section title | `heading/2xl/strong` (29 / 36px), `text/strong` | (23 / 32px) |
| Title to note | `spacing/16` (16px) | Same |
| Section note | `body/base/regular` (18 / 28px), `text/default` | (16 / 24px) |
| Note to required-field note | `spacing/8` (8px) | Same |
| Required-field note | Asterisk `body/xs/strong` (14 / 20px), `text/required`; text `component/required-field` (14px, bold italic), `text/strong` | Same |
| Section header to subsection | `spacing/24` (24px) | Same |
| Subsection title | `heading/md/strong` (20 / 24px), `text/strong` | Same |
| Subsection title to first field | `spacing/16` (16px) | Same |
| Fields | Each as on its own page; every label `heading/sm/strong` (16 / 20px) | Same |
| Between fields | `spacing/responsive/xs` (32px) | (24px) |
| Last section to buttons | `spacing/responsive/lg` (48px) | (36px) |
| Buttons | [Button](#button) Large (`component/button/height-large`, 48px): primary (strong) then secondary (normal), `spacing/16` apart | Each hugs its label and wraps to a new line, `spacing/16` apart |
