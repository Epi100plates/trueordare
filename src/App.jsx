import { useState, useEffect, useCallback } from 'react';
import CategorySelect from './components/CategorySelect';
import GameScreen from './components/GameScreen';
import QuestionModal from './components/QuestionModal';
import Navbar from './components/Navbar';

const CSV_URL = 'https://raw.githubusercontent.com/Epi100plates/trueordare/refs/heads/main/baza_pytan.csv';

function parseCSV(text) {
  const rows = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ';' && !inQuotes) {
      current += ';';
    } else if (ch === '\n' && !inQuotes) {
      rows.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  if (current) rows.push(current);

  // First row is header
  const dataRows = rows.slice(1).filter(r => r.trim());

  return dataRows.map(row => {
    const cols = [];
    let col = '';
    let inQ = false;
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '"') {
        inQ = !inQ;
      } else if (ch === ';' && !inQ) {
        cols.push(col.trim());
        col = '';
      } else {
        col += ch;
      }
    }
    cols.push(col.trim());

    if (cols.length >= 4) {
      return {
        id: parseInt(cols[0]),
        category: cols[1].trim().toLowerCase(),
        type: cols[2].trim().toLowerCase(),
        text: cols.slice(3).join(';').replace(/^"/, '').replace(/"$/, '').replace(/""/g, '"'),
      };
    }
    return null;
  }).filter(Boolean);
}

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [screen, setScreen] = useState('categories'); // 'categories' | 'game'
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [lastQuestionId, setLastQuestionId] = useState(null);
  const [challengeCount, setChallengeCount] = useState(0);
  const [hardcoreMode, setHardcoreMode] = useState(false);

  useEffect(() => {
    fetch(CSV_URL)
      .then(r => {
        if (!r.ok) throw new Error('Błąd pobierania CSV');
        return r.text();
      })
      .then(text => {
        const parsed = parseCSV(text);
        setQuestions(parsed);

        const cats = [...new Set(parsed.map(q => q.category))];
        setCategories(cats);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const getRandomQuestion = useCallback((type) => {
    let pool = questions;

    if (selectedCategory && selectedCategory !== 'mix') {
      pool = pool.filter(q => q.category === selectedCategory);
    }
    pool = pool.filter(q => q.type === type);

    // Avoid same question twice
    if (lastQuestionId && pool.length > 1) {
      const filtered = pool.filter(q => q.id !== lastQuestionId);
      if (filtered.length > 0) pool = filtered;
    }

    if (pool.length === 0) return null;

    const random = pool[Math.floor(Math.random() * pool.length)];
    setLastQuestionId(random.id);
    return random;
  }, [questions, selectedCategory, lastQuestionId]);

  const handleSelectType = useCallback((type) => {
    const q = getRandomQuestion(type);
    if (q) {
      setCurrentQuestion({ ...q, selectedType: type });
      setShowModal(true);
      setChallengeCount(prev => prev + 1);

      // Vibration
      if (navigator.vibrate) {
        navigator.vibrate([30, 50, 30]);
      }
    }
  }, [getRandomQuestion]);

  const handleReroll = useCallback(() => {
    if (currentQuestion) {
      const q = getRandomQuestion(currentQuestion.selectedType);
      if (q) {
        setCurrentQuestion({ ...q, selectedType: currentQuestion.selectedType });
        if (navigator.vibrate) {
          navigator.vibrate(20);
        }
      }
    }
  }, [getRandomQuestion, currentQuestion]);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setCurrentQuestion(null);
  }, []);

  const handleSelectCategory = useCallback((cat) => {
    setSelectedCategory(cat);
    setScreen('game');
  }, []);

  const handleBackToCategories = useCallback(() => {
    setScreen('categories');
  }, []);

  if (loading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#0f0f1a]">
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-pink-500 border-r-purple-500 animate-spin" />
            <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-pink-400 border-l-purple-400 animate-spin animate-reverse" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
          </div>
          <p className="text-white/70 text-lg font-medium animate-pulse">
            Ładowanie pytań...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#0f0f1a] p-6">
        <div className="glass rounded-3xl p-8 text-center max-w-sm">
          <div className="text-5xl mb-4">😢</div>
          <h2 className="text-xl font-bold text-white mb-2">Błąd ładowania</h2>
          <p className="text-white/60 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-semibold active:scale-95 transition-transform"
          >
            Spróbuj ponownie
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#0f0f1a] relative overflow-hidden">
      {screen === 'categories' ? (
        <CategorySelect
          categories={categories}
          onSelect={handleSelectCategory}
        />
      ) : (
        <GameScreen
          selectedCategory={selectedCategory}
          onSelectType={handleSelectType}
          challengeCount={challengeCount}
          hardcoreMode={hardcoreMode}
          onToggleHardcore={() => setHardcoreMode(h => !h)}
        />
      )}

      {screen === 'game' && (
        <Navbar
          onBack={handleBackToCategories}
          challengeCount={challengeCount}
          category={selectedCategory}
          hardcoreMode={hardcoreMode}
          onToggleHardcore={() => setHardcoreMode(h => !h)}
        />
      )}

      {showModal && currentQuestion && (
        <QuestionModal
          question={currentQuestion}
          onClose={handleCloseModal}
          onReroll={handleReroll}
          challengeCount={challengeCount}
        />
      )}
    </div>
  );
}
