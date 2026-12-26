# Boudoir Investor Presentation Booklet: Build Guide

This guide sets out how to build the investor presentation booklet in HTML and CSS, using the same editorial look as the Boudoir S.O.P. It covers page size, the style system, how to make charts, and what a booklet for potential investors needs to contain.

## 1. Format and page size

Build the booklet on one master size and design everything from it. A4 landscape (297 × 210 mm) is the best choice. It prints on standard office printers, it matches the 148 mm page width of the current S.O.P., and each double-page spread is simply one A4 landscape sheet. The same files can then be printed for a physical handout or viewed on screen.

For a professional print run, add 3 mm of bleed on every edge, which makes the artboard 303 × 216 mm. Keep all text and important images at least 8 mm inside the trim line, so nothing is lost when the pages are cut.

For screen-only viewing, 16:9 (1920 × 1080 px) is the standard for projectors and video calls. Because the layouts are built on A4, a 16:9 version would need its own layout, so decide early which format matters most. If the booklet will be both printed and sent digitally, keep A4 as the master and export a PDF for sending.

## 2. How the HTML and CSS are built

Build each page at its real size, using millimetres. Wrap the whole deck in a fixed-size stage, then scale that stage to fit the window with a CSS transform. This keeps every layout identical on any screen, so the printed version matches what you see on screen.

For print, add an `@page` rule that sets the size to 297 mm × 210 mm with zero margins, and set `break-after: page` on each spread. The browser will then print one spread per sheet. Turn on background graphics in the print dialog, or the colours and paper tones will not appear.

Use a small set of fixed type sizes, such as a headline, a subhead, body text, and a caption. Responsive `clamp()` sizes are useful on a phone but unnecessary in print. Store colours, fonts, and spacing as CSS variables, so the whole booklet can be restyled from one place.

## 3. Keeping the editorial style

The booklet should look like the S.O.P. Use the same display serif for headings and large figures, the same tracked small caps for labels and captions, and the same paper background with its marble texture. Keep the hairline rules, the thin dividers, and the restrained colour palette. Copy the colour and font variables from `design.css` so the two designs stay in step.

Give every page a clear structure: a small caps kicker at the top, a headline that states the point, body text, and a caption with a source where needed. Use generous margins and let the pages breathe. Avoid boxes, heavy borders, and decorative chart junk.

## 4. Charts

Use SVG for charts. It is vector graphics, so it stays sharp at any size and prints cleanly, and it can be styled with the same CSS variables as the rest of the booklet. Canvas, which Chart.js uses by default, produces pixels that print soft, so avoid it for the printed version.

An editorial chart uses hairline 0.5 pt axes in the rule colour, with no gridline clutter. Values and axis labels are set in the display serif, and category names in tracked small caps. Label each bar or line directly rather than using a legend box. Use one ink colour for the main data and one muted tone for comparison, with an accent only for the key figure. Each chart needs a headline that states the takeaway and a one-line caption giving the source and date.

When requesting a chart, give four things: the chart type (bar, line, donut, or a bar comparison table), the exact data with units and dates, the one sentence the chart should prove, and the size in millimetres and the intended use (screen, print, or both). Currency, number format, and whether to label every value or only the key ones are useful additions.

For a booklet that will change before it is shared, keep all numbers in one data file. Each chart then redraws from that file, so a correction updates every page that uses the figure. This avoids the risk of one chart showing an old number.

## 5. What an investor booklet needs

An investor will decide quickly whether to read on, so the booklet should move from the headline to the detail. A workable order is as follows.

The cover shows the company name, the title of the document, the year, and a confidentiality line. The opening spread states what the business is, who it serves, and why it is attractive, in a few sentences. The company overview covers the history, the premises, the service model, and the current size of the operation. The market section explains the local demand, the competition, and where the business sits in it. The offer section sets out what is for sale or sought, the structure, and the reason for the sale, if it is for sale.

The operations section explains how the business runs: staffing, service menu and pricing, inventory and supplier relationships, point-of-sale and cash handling, and quality standards. The financials section is the most important. It should show revenue, gross margin, operating costs, and profit for the last three years where available, along with monthly or quarterly trends, the client and visit numbers behind the revenue, and the assumptions behind any forecast. The growth section sets out the opportunities and what capital or a new owner would unlock, such as new services, a second site, or online booking.

The team section covers the people who run the business, their roles, and how the business depends on them. Investors will want to know what happens if a key person leaves. The risks section should be frank: competition, staff retention, seasonality, lease terms, regulatory requirements, and anything else that could hurt the business. A credible risks page builds more trust than a page with none. The appendices hold the detail: the full service menu, the policies, the supplier list, the lease summary, and the full financial statements.

## 6. What to copy from the S.O.P.

Much of the investor booklet already exists in the S.O.P. Copy the operational content and rewrite it for an outside reader. The service menu and pricing go into the operations section. The inventory and supplier process, the point-of-sale and cash handling procedures, and the employee and therapist standards provide the evidence of a well-run business, so summarise them rather than reproducing them word for word. The opening and closing procedures show that the business is repeatable, which investors value.

Leave out anything internal that could cause harm or breach privacy if shared. This includes staff disciplinary procedures, individual employee names and pay, login details, security codes, and personal client information. Replace names with roles where possible.

## 7. Assets to gather

Before building, collect the following. Images: exterior and interior photos of the premises at high resolution, the treatment rooms, the reception, the product shelves, and the team (with consent). Brand assets: the logo in vector form (SVG or PDF), the brand colours, and the typefaces used. Illustrations: the watercolour and pen-sketch pieces already in the S.O.P., which should be used sparingly so they feel like a feature of the house style. Data: three years of financial statements, monthly revenue and visit counts, the service price list, and the staffing structure. Legal and commercial: the lease, the licences and certifications, insurance, any contracts with key suppliers, and the terms of the proposed sale. Confirm with a solicitor and accountant which of these can be shared and when.

## 8. Presenting it responsibly

Every number in the booklet should come from a source you can produce on request, and every forecast should state its assumptions. Overstating growth or leaving out a known risk is the fastest way to lose an investor's trust in due diligence. Label the document as confidential, and consider giving each recipient a numbered copy, so a leaked version can be traced. Keep one master version under version control, with a dated file name for each release, so everyone is working from the same figures.

Finally, the booklet is a summary, not the full due diligence pack. Its job is to make the investor want to see the detail. Plan the booklet first, gather the data, and then build the pages, so the design follows the content rather than the other way round.

## 9. Suggested next steps

First, decide the master format, A4 landscape, and confirm whether it will be printed, sent digitally, or both. Second, list the sections above and mark which material exists already and which needs to be gathered. Third, collect the financial and asset data, since the charts and figures depend on it. Fourth, build one spread as a template, covering the cover and the opening page, so the look is settled before the rest is built. Fifth, add the remaining spreads section by section, with charts drawn from the central data file.
