import labels from '../assets/data/display-labels.json';

// Localize system values and demo content while preserving guest-entered text.
export default function displayText(value) {
  return Object.prototype.hasOwnProperty.call(labels, value) ? labels[value] : value;
}
