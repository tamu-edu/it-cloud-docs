/**
 * The footer arranged as AggieUX's `.footer--slim`, to match the sibling Tools
 * site (https://tools.security.tamu.edu/).
 *
 * That pattern is two full-bleed bands: a light identity band carrying the TAMU
 * logo box, the "Texas A&M University / Technology Services" wordmark and the
 * link columns, then a maroon compliance strip carrying the copyright, site
 * policies and accessibility links. `themeConfig.footer` has no way to express
 * two bands — upstream's layout is one `<div class="container">` with the links
 * above a centred `.footer__bottom` — so the arrangement has to be code.
 *
 * Only the arrangement. Every piece of *content* still comes from
 * `themeConfig.footer`, and every child component is upstream's:
 * `Footer/index.js` renders `Footer/Links`, `Footer/Logo` and
 * `Footer/Copyright` itself and hands this component the finished elements as
 * `{style, links, logo, copyright}`. So `{logo}` below is a `ThemedImage`
 * (which is what makes `footer.logo.srcDark` available should the dark band
 * ever want a different mark), and `{copyright}` is upstream's
 * `.footer__copyright` div.
 *
 * Class names are AggieUX's rather than Infima's, so the rules in
 * `src/css/custom.css` read against their stylesheet. The one Infima class that
 * survives inside here is `.footer` itself, which still carries
 * `--ifm-footer-*` for the link and title colours.
 *
 * ---
 *
 * EJECTED from `@docusaurus/theme-classic` **3.0.0**
 * (`lib/theme/Footer/Layout/index.js`). Unlike `src/theme/DocBreadcrumbs/`,
 * this one is a *supported* swizzle: `getSwizzleConfig.js` marks every `Footer*`
 * component `{eject: 'safe', wrap: 'safe'}`, and the four props above are public
 * API. On a Docusaurus upgrade there is nothing to re-derive — check that the
 * prop names still hold and that `Footer/index.js` still renders its children
 * before passing them down.
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

/**
 * Where the identity block points. AggieUX's own footer leaves this an
 * `href="#"` dead link; Technology Services is the page it wants.
 *
 * It cannot live in `footer.logo.href`: `Footer/Logo` would wrap the image in an
 * anchor of its own, nesting it inside this one. The wordmark has to be part of
 * the same link as the logo — that is the whole shape of the AggieUX identity
 * block — so the link belongs out here.
 */
const IDENTITY_HREF = 'https://it.tamu.edu/';

export default function FooterLayout({style, links, logo, copyright}) {
  return (
    // `footer--dark` is upstream's, kept as-is. `footer.style` defaults to
    // 'light' and we do not set it, so it never applies today.
    <footer className={clsx('footer', {'footer--dark': style === 'dark'})}>
      <div className="footer__container">
        <div className="footer__columns">
          <div className="footer__column footer__column--identity">
            <Link className="identity" href={IDENTITY_HREF}>
              {logo}
              <span className="identity__wordmark">
                <span className="wordmark__small">Texas A&amp;M University</span>
                <span className="wordmark__large">Technology Services</span>
              </span>
            </Link>
          </div>
          {/* `Footer/Links/MultiColumn`, unswizzled: a `.row.footer__links`
              wrapping one `.col.footer__col` per column. The CSS gives that row
              `display: contents` so the columns become flex children here. */}
          {links}
        </div>
      </div>
      {copyright && (
        <div className="footer__compliance-wrapper">{copyright}</div>
      )}
    </footer>
  );
}
