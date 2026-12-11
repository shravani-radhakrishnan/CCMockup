# Portal design system

`portal-design-system.css` owns the shared light/dark palette, typography, spacing,
radii, motion tokens, and component styles. Admin, consultant, client, and vendor
use the same button, card, and badge geometry. Vendor redirects to the client file.

Edit shared foundations here instead of copying rules into a portal. Use
`--font-body`, `--font-heading`, `--space-*`, `--radius-*`, and semantic color
variables in new feature styles. Optional selectable palettes remain centralized
in `theme-picker.js`. Feature styles own layout; they should not override component
sizes or states. The shared stylesheet must never receive a `data-for` attribute
because account switching disables nonmatching role styles.

## Buttons

All buttons use `.btn` and a solid background. Default and `.secondary` buttons
use a surface background and border. `.primary` and the existing `.p` alias share
the same primary treatment in every portal.

| Size | Class | Height | Text | Horizontal padding |
| --- | --- | --- | --- | --- |
| Small | `.sm` | 30px | 12px / 600 | 11px |
| Default | — | 38px | 13px / 600 | 16px |
| Large | `.lg` | 44px | 14px / 600 | 20px |

Buttons share a 10px corner radius, 1px border, and 3px keyboard focus outline.
`.danger`, `.dg`, and `.dng` are destructive outline variants; `.danger-primary`
and `.dgp` are filled destructive variants. `.ghost`, `.light` (for dark surfaces),
and `.sent` provide explicit additional treatments.

Prefer native `disabled` when an action is unavailable. `aria-disabled="true"`
uses the same visual treatment while retaining keyboard focus. For loading, keep
the button's accessible text and set `aria-busy="true"`; the spinner replaces its
visible content without changing its width. The legacy `.loading` appearance is
also supported. `portal-accessibility.js` prevents pointer and keyboard activation
of busy or aria-disabled buttons. Disabled and busy buttons retain their base
colors on hover. Reduced-motion users receive a static loading indicator.

## Cards

All cards use `.card`: 16px corners, 20px padding, a 1px semantic border, and a
subtle shared elevation that adapts to the theme.

| Variant | Effect |
| --- | --- |
| `.card--compact` | 16px padding |
| `.card--flush` | No padding; for edge-to-edge tables and sectioned content |
| `.card--flat` | No elevation |
| `.card--raised` | Shared raised elevation using `--card-shadow-raised` |
| `.card--interactive` | Shared hover and focus-within border/elevation |

Variants can be combined. Existing sectioned layouts can set `--card-padding: 0`;
use named variants for new markup. `--card-radius`, `--card-padding-default`,
`--card-shadow`, `--card-padding`, and `--card-elevation` control these surfaces.

## Status badges

`.pill` is the shared badge implementation: 24px height, 12px text at weight 600,
10px horizontal padding, rounded ends, and one 6px dot. `.pill.sm` uses 20px height,
11px text, and 8px horizontal padding. Status aliases such as `.ok`/`.active`,
`.am`/`.invited`, and `.dg`/`.revoked` share semantic colors across portals.
Existing invoice, offer, outline, and purple variants remain available in all roles.

The dot comes from `::before`; new markup should contain only the badge text.
Legacy empty `<i></i>` dots are hidden so they cannot create a second dot.
Meaningful icons and text remain visible.

## Verification

With Playwright and Chrome available, run:

```sh
node tests/portal-design-system.browser.cjs
node tests/portal-components.browser.cjs
node tests/portal-accessibility.browser.cjs
```

Set `PLAYWRIGHT_MODULE` if Playwright is installed outside the repository. The
checks start temporary localhost servers and cover all four roles. Component
checks render every badge variant, button states, and card variants in both themes
at 1440px and 390px, compare roles, verify keyboard focus and unavailable actions,
and save component previews under `/tmp/portal-components-<role>.png`.

The foundation test changes declarations in the loaded shared stylesheet to verify
that controls consume its tokens, then restores them. Source files and saved user
settings are not changed by these checks.

## Shell, dialogs, and tables

`portal-ui.js` exposes `PortalUI.narrow`, the shared `(max-width: 1024px)` query.
Every portal uses a 248px sidebar above that breakpoint and a 78px navigation rail
at or below it. The sticky header is 64px minimum, translucent, and can wrap long
breadcrumbs. Page gutters are 40px, 24px through 1024px, and 16px through 700px.
The sidebar scrolls independently at every height, so its footer remains reachable.
Feature-specific content grids can retain their own breakpoints. Role menus and
saved desktop collapse preferences remain owned by the portal renderers.

Existing `.mbox` and `.modal` markup is normalized into `.dialog-header`,
`.dialog-body`, and `.dialog-footer` sections without replacing form controls.
`data-dialog-size="sm|md|lg"` selects 440px, 540px, or 720px maximum width.
Dialogs use 16px corners and 20px header/body padding; the action footer uses
16px vertical and 20px horizontal padding. Only the body scrolls. Titles, close
controls, and actions stay visible, with secondary actions before primary actions.
Legacy explicit widths map to the nearest shared size. Focus containment and
restoration remain in `portal-accessibility.js`.

All rendered tables receive `.portal-table` and `data-density="comfortable"`
(12px × 16px cells) or `compact` (8px × 12px). Headers use 11.5px/600 text and
semantic borders; invoice and row actions share filled, focusable controls.
Clickable rows expose a native button in the first column while preserving the
row's existing delegated action. Horizontal table regions are keyboard-focusable.
Existing billing filters, page counts, and data calculations remain in their
original renderers, with shared toolbar and pagination styles.

Complete row lists can opt into `data-table-managed="unique-key"` for shared
filtering, stable sorting, pagination, counts, and empty states. Sorting and filtering
operate on the complete supplied row set before pagination. This is enabled for
client team/posting tables, consultant offer history, the vendor roster, and admin
compliance. Tables with existing domain pagination keep their own data controls;
do not attach managed behavior to an already paginated row slice.
`data-table-search="external"` reuses an existing domain filter instead of adding
a second search box. Use `data-sort-type="number|date|text"` on a header and
`data-sort-value` on cells for machine-readable values when needed. Simple numeric
columns are detected automatically. The helper retains sorting, search, and page
size during portal rerenders.

Run `node tests/portal-shell-dialog-table.browser.cjs` to verify breakpoint edges,
short and narrow windows, all three dialog sizes, scrolling/action order, table
filter/sort/pagination, invoice keyboard actions, and a 200% zoom-equivalent
720×450 CSS viewport across the four portals.

## Sidebar icons

All sidebar navigation and footer icons come from `PortalUI.icon(name)` in
`portal-ui.js`, with one 18px box and 1.8px stroke. Use the semantic name rather
than a portal-local `IC` entry. Different route names for the same destination
share a glyph: `payments`/`invoices` use `invoices`, and vendor `dashboard`/admin
`candidates` use `people`. Vendor's `team` route is labeled Referrals and uses
`referrals`; the client Team destination uses `people`. SVGs are decorative;
sidebar buttons retain their accessible labels in the compact rail.

Run `node tests/portal-sidebar-icons.browser.cjs` to compare matching icons across
all four portals at desktop and phone widths, including after rerendering.
