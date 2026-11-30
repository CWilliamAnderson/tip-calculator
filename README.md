# QuickTip

This is QuickTip, a simple tip calculator. It takes the subtotal amount, and the percent you want to tip, and provides the tip amount and final total.

## The problem

When calculating a tip, you don'twant to have to write down the tip amount then do additional math to get the total. Being able to enter the amount of your bill, and choose a percentage to tip manually gives you the most control while displaying all necessary information after the calculation. 

## How to run it

You need nothing installed.

1. Open the [live page](https://cwilliamanderson.github.io/tip-calculator/).
2. You see a "Subtotal" input box and a "Tip Percentage" input box. Enter the dollar value of your check in the "Subtotal" box, and the percentage you would like to tip in the "Tip Percentage" box and click the  "Calculate" button, or hit "Enter" on your keyboard.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

```
Subtotal $
20.00
Tip Percentage %
5.00
Tip amount(calculated) $
1.00
Total(calculated) $
21.00
```

## How I built it

- Written in JavaScript, HTML and CSS, first as a pen on CodePen, then kept here and published with GitHub Pages.
- The data is provided by the user.
- I chose to limit the calculation to only Subtotal and Tip percentage to reduce the amount of fields available for the user to work with.
- AI use: I used an AI Code Coach to review my code, and help me understand where to look for issues in my code.
  - The Coach helped me understand why my HTML and my Javascript were not connecting on the user input fields.
    - I kept the changes once I understood the connection point
  - The Coach reviewed my attempts at input validation, poiinting at which parts were not suited to the structure of my inputs.
    - I kept the validation structure that it recommended, and used it to build additional validtation cases
  - The Coach recommended possible additional validation cases and asked if they made sense.
    -  I added the validation case recommended to error on negative numbers, so as to not create confusing output for the users, and there is no need to handle a negative amount here.
    -  I rejected the recommendation to eliminate decimal handling in the Tip Percentage field. Even though it is rare, a user might choose to us partial percentages here, and I wanted to account for it.
  -  The Coach answered CSS styling questions about alignment with recommendations to test display: slectors
    -  I reviewd both display: flex; and display: grid; for the elements in question and chose flex for my needs.
  -  I asked the coach to review my code for an array that holds the last five calculations, and prints a record of them in the console.
    -  The coach assisted me in the placement of my array and my for loop.

## What I would change next

- I would like to support user input for all fields, and allow calculation of any input fields left blank, if there is enough information provided.
  - ex. User enters Subtotal and Total, QuickTip calculates the Tip Percentage and Tip Amount

## Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: styles the structure provided in `index.html`
- `script.js`: Holds the functions to receive user input, calculate the results, and display the output on the page.
- `plan.md`: my capstone plan from the course
