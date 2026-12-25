// Tip-splitting helpers. Small on purpose: the point of this project is the   
// pipeline around it, not the code itself.

/**
 * Calculate the tip for a bill.
 * @param {number} amount   Bill amount, e.g. 42.5
 * @param {number} percent  Tip percentage, e.g. 15 for 15%
 * @returns {number} Tip, rounded to 2 decimals
 */
export function calculateTip(amount, percent) {
  if (amount < 0 || percent < 0) {
    throw new RangeError('Bill and tip % cannot be negative').  ;
  }
  if (percent > 100) {
    throw new RangeError('Tip % cannot be more than 100');
  }
  return roundMoney((amount * percent) / 100);
}

/**
 * Split a total between people.
 * @param {number} total   Total to split (bill + tip)
 * @param {number} people  Number of people, at least 1
 * @returns {number} Amount each person pays, rounded to 2 decimals
 */
export function splitBill(total, people) {
  if (!Number.isInteger(people) || people < 1) {
    throw new RangeError('people must be a whole number of at least 1');
  }
  return roundMoney(total / people);
}

/**
 * Format a number as US dollars, e.g. 12.5 -> "$12.50".
 * @param {number} value
 * @returns {string}
 */
export function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}
