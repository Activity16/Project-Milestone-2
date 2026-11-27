# Milestone 2: Learning About Artificial Intelligence

## Project pages
- index.html: introduction and random fact feature.
- benefits.html: AI applications and responsible use.
- contact.html: accessible contact form demonstration.
- style.css: shared responsive design and color system.
- script.js: form validation and random fact behavior.

## Accessibility improvements
- Added a skip link to let keyboard users bypass repeated navigation.
- Added semantic landmarks, descriptive page titles, and a consistent heading structure across all pages.
- Added descriptive alternative text to the informative AI image.
- Added visible keyboard focus indicators for interactive elements.
- Used dark teal and navy for text and controls on light backgrounds to improve contrast; check all states with the WebAIM Contrast Checker.
- Added explicit labels, required fields, fieldset and legend, associated error descriptions, and live validation feedback to the contact form.
- Added aria-invalid updates and focus movement to the first invalid field so users can locate and correct errors.
- Added a status announcement and clarified that the contact form is a client-side demonstration that does not send messages.
- Added responsive layouts and a reduced-motion preference to support different devices and user settings.

## Visual design and Gestalt principles
- Proximity: each benefit card groups its heading and description within one padded container.
- Similarity: repeated typography, card treatments, and navigation styles connect the pages as one site.
- Consistent palette: navy #14213d, dark teal #005255, teal #006b6b, white #ffffff, and light gray #f4f7fa.

## Validation checklist
- Run WAVE on index.html, benefits.html, and contact.html; fix any errors and review remaining alerts manually.
- Check normal, hover, focus, and error-state color combinations with the WebAIM Contrast Checker for WCAG AA.
- Test keyboard-only navigation, form validation, and mobile reflow.
