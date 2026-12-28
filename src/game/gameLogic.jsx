export function shuffleCards(cards) {
  const shuffledCards = [...cards];

  shuffledCards.sort(() => Math.random() - 0.5);

  return shuffledCards;
}

export function hasBeenClicked(clickedIds, selectedId) {
  return clickedIds.has(selectedId);
}
