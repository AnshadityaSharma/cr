/**
 * Calculate personality traits from quiz answers
 * @param {Array} answers - Array of selected options from quiz
 * @returns {Object} - Aggregated trait scores
 */
/**
 * Calculate personality traits from quiz answers
 */
export const calculateTraits = (answers) => {
  const traits = {
    aggression: 5, patience: 5, intelligence: 5, emotional_stability: 5,
    leadership: 5, loyalty: 5, risk_taking: 5, independence: 5,
    social_energy: 5, discipline: 5
  };

  // We start at 5 (average person) and shift based on answers
  // This prevents extreme 0 or 10 scores unless user consistently picks them
  answers.forEach(answer => {
    Object.keys(answer.traits).forEach(trait => {
      if (traits.hasOwnProperty(trait)) {
        // We take the average of current trait and new answer
        // This creates a "moving average" effect
        traits[trait] = (traits[trait] + answer.traits[trait]) / 2;
      }
    });
  });

  return traits;
};

/**
 * Weighted Euclidean Distance
 */
export const calculateDistance = (traits1, traits2) => {
  let distance = 0;
  
  Object.keys(traits1).forEach(trait => {
    const t1 = traits1[trait] || 5;
    const t2 = traits2[trait] || 5;
    const diff = t1 - t2;
    
    // Squared distance creates better separation than simple subtraction
    distance += diff * diff;
  });

  return distance;
};

export const findBestMatch = (userTraits, cards) => {
  let bestMatch = null;
  let minDistance = Infinity;

  cards.forEach(card => {
    const distance = calculateDistance(userTraits, card.traits);
    if (distance < minDistance) {
      minDistance = distance;
      bestMatch = card;
    }
  });

  return bestMatch;
};

export const calculateCompatibility = (card1, card2) => {
  const t1 = card1.traits || card1;
  const t2 = card2.traits || card2;

  const distance = calculateDistance(t1, t2);
  
  // Adjusted Max Distance for smoother curve
  // Max diff squared per trait is approx (10-1)^2 = 81
  // 10 traits * 81 = 810. 
  // We use 400 as the "soft" max to make high compatibility harder to get, 
  // but we clamp low compatibility so it doesn't stay at 0.
  const softMax = 400; 

  let percentage = 100 * (1 - (distance / softMax));
  
  // Ensure we don't get negatives, but also don't trap everyone at 87%
  return Math.max(0, Math.min(100, Math.round(percentage)));
};

export const getCompatibilityLabel = (percentage) => {
  if (percentage >= 85) return 'Soulmates';
  if (percentage >= 70) return 'Strong Match';
  if (percentage >= 50) return 'Compatible';
  if (percentage >= 30) return 'Challenging';
  return 'Toxic';
};

export const getCompatibilityColor = (percentage) => {
  if (percentage >= 85) return '#ffd700'; // Gold
  if (percentage >= 70) return '#a855f7'; // Purple
  if (percentage >= 50) return '#3b82f6'; // Blue
  if (percentage >= 30) return '#f59e0b'; // Amber
  return '#ef4444'; // Red
};

export const calculateAllCompatibilities = (userCard, allCards) => {
  const compatibilities = allCards.map(card => {
    const comp = calculateCompatibility(userCard, card);
    return {
      ...card,
      compatibility: comp,
      label: getCompatibilityLabel(comp),
      color: getCompatibilityColor(comp)
    };
  });
  return compatibilities.sort((a, b) => b.compatibility - a.compatibility);
};