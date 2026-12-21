/** A page's `header` object as SectionText reads it: `title` is the headline, `subtitle` the body. */
export const headerText = ({ title, subtitle, description, eyebrow, actions, actionsPlacement, media, level, className } = {}) =>
  Object.fromEntries(Object.entries({ headline: title, body: subtitle ?? description, eyebrow, actions, actionsPlacement, media, level, className }).filter(([, v]) => v !== undefined))
