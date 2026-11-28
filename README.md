# HR Payroll & Compliance Simulator

## Project summary

The HR Payroll & Compliance Simulator is a beginner-friendly website that explains how a monthly basic salary becomes gross pay and estimated take-home pay. Users can select sample employees, add or edit employee details, change example payroll rules, switch between two illustrative tax estimates, and print or save a payslip as PDF.

The project is made with HTML, CSS, JavaScript, and Bootstrap. The JavaScript runs in the browser, and employee records and settings are saved in that browser's local storage.

## Team contribution:- what each member did and how ?

### 1. Manisha Sharma — Frontend Developer (HTML/CSS)

**What she did**

- Created the structure of the dashboard and payslip.
- Arranged the employee list, employee form, payroll settings, earnings, deductions, salary totals, and breakdown bar into clear sections.
- Styled the website for desktop and mobile screens.
- Added a print layout so the payslip is easier to print or save as a PDF.

**How she did it**

- Used HTML elements to organize headings, forms, buttons, labels, and payslip sections.
- Used Bootstrap's grid and form classes for responsive layout and familiar controls.
- Added custom CSS for colors, spacing, selected employee states, cards, and the print view.

**Project files:** `index.html`, `styles.css`.

### 2. Nowduru Dhamini — Payroll Logic and Research

**What she did**

- Identified the payroll components shown in the simulator.
- Defined a simple and consistent set of example formulas for all sample employees.
- Helped make the calculation explanation and learning-only note clear for the project presentation.

**How she did it**

- Set example rates for HRA, special allowance, PF, professional tax, and estimated income tax.
- Worked out how each earning contributes to Gross Pay and how each deduction reduces take-home pay.
- Kept the two tax choices clearly marked as demo estimates rather than real tax regimes.

**Project files:** Formula assumptions are implemented in `app.js` and explained in this README.

### 3. Ojaswita Singh — Frontend Developer (JavaScript)

**What she did**

- Made the employee list interactive.
- Added employee creation, editing, and deletion.
- Connected the payroll settings to the salary calculation so the payslip changes when a rate is changed.
- Added the tax estimate selector and updates to the earnings, deductions, totals, and breakdown bar.
- Saved employee records and payroll settings in the browser.

**How she did it**

- Kept sample employees and payroll settings in simple JavaScript objects.
- Used small functions to calculate earnings, deductions, gross pay, and estimated net pay.
- Responded to form and button actions by updating the page content.
- Used browser local storage to keep changes after a page reload.

**Project file:** `app.js`.

### 4. Pranav Dev — UI/UX Designer

**What he did**

- Planned the order in which users see and use the dashboard.
- Made the main salary figures easy to find and compare.
- Designed a visual separation between earnings and deductions.
- Helped keep employee selection, forms, and payslip readable on smaller screens.

**How he did it**

- Put employee selection and payroll settings beside the payslip on wide screens.
- Highlighted Gross Pay and Estimated Net Pay in summary cards.
- Grouped salary components into Earnings and Deductions sections.
- Used a colored bar and a short calculation explanation to show how gross pay is divided.

**Project files:** Layout and visual design appear in `index.html` and `styles.css`.

### 5. Pawan Kumar — Testing, Quality Assurance, and Documentation

**What he did**

- Prepared the checklist for reviewing the website's employee actions, payroll calculations, validation, print view, and mobile layout.
- Documented how to open the project, how the demo formulas work, and what each team member contributed.

**How to do the QA checks**

1. Open the website and confirm the three sample employees appear.
2. Select each employee and confirm the payslip shows the selected person's details.
3. Add an employee with a name, job title, and positive basic salary; confirm the new employee can be selected.
4. Edit an employee and confirm the updated details appear in the list and payslip.
5. Try leaving required fields blank or entering a zero salary; the form should ask for valid values.
6. Change HRA, PF, allowance, or professional tax; confirm the payslip amounts and bar update.
7. Switch tax estimates; confirm estimated tax and estimated net pay update.
8. Delete an employee and confirm the remaining list and selected payslip update.
9. Use **Print / Save PDF** and review the payslip print view.
10. Reload the page and confirm saved employees and settings remain in the same browser.

**Project file:** `README.md` contains the setup guide, team contributions, formulas, and QA checklist.

## How the payroll calculation works

The app applies the same selected settings to every employee:

- **HRA** = Basic Pay × HRA percentage
- **Special Allowance** = Basic Pay × allowance percentage
- **Gross Pay** = Basic Pay + HRA + Special Allowance
- **Employee PF** = Basic Pay × PF percentage
- **Estimated Income Tax** = Gross Pay × selected demo tax percentage
- **Total Deductions** = Employee PF + Professional Tax + Estimated Income Tax
- **Estimated Net Pay** = Gross Pay − Total Deductions

Default demo settings are HRA 40%, special allowance 20%, PF 12%, professional tax ₹200, and Demo Estimate A at 5% of gross pay. Demo Estimate B uses 3% of gross pay. Users can change the percentage and professional tax settings from the page.

## How the team work fits together

1. **Research and payroll logic** defined the components and example formulas.
2. **UI/UX design** arranged the page so the steps and salary totals are easy to follow.
3. **Frontend development** built the page structure and styling.
4. **JavaScript development** connected the forms and settings to the live calculations.
5. **QA and documentation** prepared a review checklist and recorded how the project works.

## Run the website

1. Keep `index.html`, `styles.css`, and `app.js` together in one folder.
2. Open `index.html` in a modern browser.
3. Bootstrap styling loads from jsDelivr, so an internet connection is needed for Bootstrap styles.
4. Employee records and payroll settings are stored locally in the browser being used.

## Files in the project

- `index.html` — Website structure, forms, buttons, and payslip sections.
- `styles.css` — Custom styling, responsive layout, and print layout.
- `app.js` — Employee management, validation, formulas, browser storage, and interactive updates.
- `README.md` — Project summary, team contributions, calculation rules, run steps, and QA checklist.

## Important note

This is an educational simulator. Its sample rates and tax modes are simplified examples, not current legal payroll rules, actual Indian tax regimes, or financial advice. Real payroll depends on applicable rules and personal and employer details.
