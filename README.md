## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)

## Overview

### The challenge

Users should be able to:

- Complete each step of the sequence.
- Go back to a previous step to update their selections.
- See a summary of their selections and "Change" the plan duration (Monthly/Yearly) directly from the summary.
- View the optimal layout for the interface depending on their device's screen size.
- Receive form validation messages for empty fields or incorrectly formatted emails.

### Screenshot

![alt text](image.png)

### Links

Gitlab : [Source Code](https://gitlab.com/mohdazaan/multiform-project)\
Live Project : [Deployed URL](https://multiform-project.vercel.app/)

### Built with

- Semantic HTML5 markup
- **Tailwind CSS** (Mobile-first workflow)
- **Vanilla JavaScript** (State Management & DOM Manipulation)
- **Single Source of Truth (SSOT)** Pattern for data handling.

### What I learned

This project was a deep dive into building a logic-driven UI. Instead of relying purely on JavaScript for visuals, I leveraged advanced CSS patterns.

#### CSS Peer & Group Mastery
I mastered the use of `peer` and `group` to create interactive components that respond to internal states without JS overhead.
* **group**: Used on parent containers to trigger children (e.g., icons moving on card hover).
* **peer**: Used to style siblings based on the state of a hidden input (e.g., highlighting a card when its radio button is checked).

```html
<label class="group cursor-pointer">
  <input type="radio" class="peer sr-only" name="plan">
  <div class="border-2 rounded-lg p-4 transition-all 
              peer-checked:border-purplish peer-checked:bg-magnolia 
              group-hover:border-purplish">
    </div>
</label>```
