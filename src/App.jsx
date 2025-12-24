import { useState } from 'react';
import Landing from './pages/Landing';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import Compatibility from './pages/Compatibility';
import quizData from './data/quizData.json';
import { 
  calculateTraits, 
  findBestMatch, 
  calculateAllCompatibilities 
} from './utils/quizLogic';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // landing, quiz, result, compatibility
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [resultCard, setResultCard] = useState(null);
  const [compatibilityData, setCompatibilityData] = useState([]);

  // Start quiz
  const handleStartQuiz = () => {
    setCurrentPage('quiz');
  };

  // Complete quiz and calculate results
  const handleQuizComplete = (answers) => {
    setQuizAnswers(answers);
    
    // Calculate user's personality traits
    const userTraits = calculateTraits(answers);
    
    // Find best matching card
    const matchedCard = findBestMatch(userTraits, quizData.cards);
    
    // Calculate all compatibilities
    const allCompatibilities = calculateAllCompatibilities(matchedCard, quizData.cards);
    
    setResultCard(matchedCard);
    setCompatibilityData(allCompatibilities);
    setCurrentPage('result');
  };

  // Navigate to compatibility page
  const handleCheckCompatibility = () => {
    setCurrentPage('compatibility');
  };

  // Navigate back to landing
  const handleRestart = () => {
    setQuizAnswers([]);
    setResultCard(null);
    setCompatibilityData([]);
    setCurrentPage('landing');
  };

  // Navigate back from quiz to landing
  const handleBackToLanding = () => {
    setCurrentPage('landing');
  };

  // Navigate back from compatibility to result
  const handleBackToResult = () => {
    setCurrentPage('result');
  };

  // Get best and worst matches from compatibility data
  const getBestAndWorstMatches = () => {
    if (compatibilityData.length === 0) return { bestMatch: null, worstMatch: null };
    
    // Filter out the user's own card
    const filtered = compatibilityData.filter(card => card.id !== resultCard.id);
    
    return {
      bestMatch: filtered[0], // Highest compatibility (already sorted)
      worstMatch: filtered[filtered.length - 1] // Lowest compatibility
    };
  };

  const { bestMatch, worstMatch } = getBestAndWorstMatches();

  return (
    <div className="App">
      {currentPage === 'landing' && (
        <Landing onStart={handleStartQuiz} />
      )}
      
      {currentPage === 'quiz' && (
        <Quiz 
          questions={quizData.questions}
          onComplete={handleQuizComplete}
          onBack={handleBackToLanding}
        />
      )}
      
      {currentPage === 'result' && resultCard && bestMatch && worstMatch && (
        <Result 
          resultCard={resultCard}
          bestMatch={bestMatch}
          worstMatch={worstMatch}
          onCheckCompatibility={handleCheckCompatibility}
          onRestart={handleRestart}
        />
      )}
      
      {currentPage === 'compatibility' && resultCard && (
        <Compatibility 
          userCard={resultCard}
          compatibilityData={compatibilityData}
          onBack={handleBackToResult}
        />
      )}
    </div>
  );
}

export default App;