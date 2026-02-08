import { useState } from 'react';
import { Button } from '@/components/ui/button';
import SectionReveal from '@/components/animations/SectionReveal';
import { quizQuestions } from '../promiseDayContent';

const PromiseQuizSection = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      setTimeout(() => {
        setIsComplete(true);
      }, 300);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setIsComplete(false);
  };

  return (
    <section id="promise-quiz" className="py-20 bg-promise-ivory">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <div className="max-w-2xl mx-auto">
            <h2 className="font-cursive text-4xl md:text-5xl text-promise-text-dark text-center mb-4">
              My Heart's Promises
            </h2>
            <p className="text-center text-promise-text mb-12 font-romantic">
              A sweet interaction just for you
            </p>
            
            {!isComplete ? (
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-promise">
                {/* Progress indicator */}
                <div className="flex justify-center gap-2 mb-8">
                  {quizQuestions.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index < currentQuestion
                          ? 'bg-promise-gold'
                          : index === currentQuestion
                          ? 'bg-promise-gold scale-125'
                          : 'bg-promise-blush/40'
                      }`}
                    />
                  ))}
                </div>
                
                <div className="animate-fade-in">
                  <h3 className="font-romantic text-2xl text-promise-text-dark mb-8 text-center">
                    {quizQuestions[currentQuestion].question}
                  </h3>
                  
                  <div className="flex flex-col gap-3">
                    {quizQuestions[currentQuestion].options.map((option, index) => (
                      <Button
                        key={index}
                        onClick={() => handleAnswer(option)}
                        className="bg-promise-blush/30 hover:bg-promise-gold/40 text-promise-text-dark border-2 border-promise-gold/30 hover:border-promise-gold/60 py-6 text-lg font-romantic transition-all"
                        variant="outline"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-promise-gold/20 to-promise-blush/40 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-promise text-center animate-fade-in celebration-glow">
                <div className="mb-6">
                  <span className="text-6xl">💖</span>
                </div>
                
                <p className="font-romantic text-2xl md:text-3xl text-promise-text-dark mb-6 leading-relaxed">
                  Every promise I make is written with my soul… and sealed with love.
                </p>
                
                <Button
                  onClick={resetQuiz}
                  className="bg-promise-gold/60 hover:bg-promise-gold/80 text-promise-text-dark font-romantic text-lg px-8 py-6"
                >
                  Experience Again
                </Button>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default PromiseQuizSection;
