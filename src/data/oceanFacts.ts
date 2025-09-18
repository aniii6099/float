export const oceanFacts = [
  "The ocean contains 99% of the living space on Earth.",
  "We've explored less than 5% of our oceans.",
  "The Pacific Ocean is larger than all land masses combined.",
  "Ocean waves can travel thousands of miles without losing energy.",
  "The deepest part of the ocean is the Mariana Trench at 36,200 feet deep.",
  "Dolphins have names for each other - unique whistle signatures.",
  "The ocean produces over 70% of the oxygen we breathe.",
  "There are underwater rivers and lakes in the ocean.",
  "The ocean is home to the largest living creature - the blue whale.",
  "Coral reefs support 25% of all marine species despite covering less than 1% of the ocean."
];

export const oceanQuotes = [
  "The sea, once it casts its spell, holds one in its net of wonder forever. - Jacques Cousteau",
  "The ocean stirs the heart, inspires the imagination and brings eternal joy. - Wyland",
  "We know more about the movement of celestial bodies than about the soil underfoot. - Leonardo da Vinci",
  "The sea does not reward those who are too anxious, too greedy, or too impatient. - Anne Morrow Lindbergh",
  "In every drop of water, there is a story of life. - Leena Arif"
];

export const getRandomOceanContent = () => {
  const allContent = [...oceanFacts, ...oceanQuotes];
  return allContent[Math.floor(Math.random() * allContent.length)];
};