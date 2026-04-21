import { useState } from "react";

const questions = [
    {
        question: 'HTML hujjatida sarlavha (title) qayerda yoziladi?',
        answers: ['<body>', '<head>', '<footer>', '<section>'],
        correctIndex: 1
    },
    {
        question: 'Qaysi teg havola (link) yaratish uchun ishlatiladi?',
        answers: ['<p>', '<a>', '<div>', '<span>'],
        correctIndex: 1
    },
    {
        question: 'Rasm qo‘shish uchun qaysi HTML tegi ishlatiladi?',
        answers: ['<img>', '<image>', '<pic>', '<src>'],
        correctIndex: 0
    }
];

const Quiz = () => {
    const [completed, setCompleted] = useState(false);
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [answerIndex, setAnswerIndex] = useState(null);

    const progress = ((index + 1) / questions.length) * 100;

    const handleNext = () => {
        const result = {
            question: questions[index].question,
            isCorrect: answerIndex === questions[index].correctIndex,
            userAnswer: questions[index].answers[answerIndex],
            correctAnswer: questions[index].answers[questions[index].correctIndex]
        };

        const newAnswers = [...answers, result];
        setAnswers(newAnswers);

        if (index < questions.length - 1) {
            setIndex(index + 1);
            setAnswerIndex(null);
        } else {
            setCompleted(true);
        }
    };

    const resetQuiz = () => {
        setIndex(0);
        setAnswers([]);
        setAnswerIndex(null);
        setCompleted(false);
    };

    const correctCount = answers.filter(a => a.isCorrect).length;

    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 font-sans">
            <div className="bg-white/95 backdrop-blur-md shadow-2xl w-full max-w-2xl rounded-3xl overflow-hidden transition-all">
                
                {/* Header & Progress */}
                {!completed && (
                    <div className="w-full bg-gray-100 h-2">
                        <div 
                            className="bg-indigo-600 h-full transition-all duration-500 ease-out" 
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                )}

                <div className="p-8 md:p-12">
                    {!completed ? (
                        <div className="space-y-8">
                            <div className="flex justify-between items-center">
                                <span className="px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold tracking-wide">
                                    SAVOL {index + 1} / {questions.length}
                                </span>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug">
                                {questions[index].question}
                            </h2>

                            <div className="grid gap-4">
                                {questions[index].answers.map((answer, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setAnswerIndex(i)}
                                        className={`group relative flex items-center justify-between p-5 rounded-2xl border-2 transition-all duration-200 text-left
                                            ${answerIndex === i 
                                                ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                                                : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}
                                    >
                                        <span className={`font-medium ${answerIndex === i ? 'text-indigo-700' : 'text-slate-600'}`}>
                                            {answer}
                                        </span>
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                                            ${answerIndex === i ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'}`}>
                                            {answerIndex === i && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="pt-6">
                                <button
                                    onClick={handleNext}
                                    disabled={answerIndex === null}
                                    className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-[0.98]
                                        ${answerIndex === null 
                                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                                            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'}`}
                                >
                                    {index === questions.length - 1 ? 'Natijani ko‘rish' : 'Keyingi savol'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        // Natija qismi
                        <div className="text-center space-y-8 py-4">
                            <div className="relative inline-flex items-center justify-center">
                                <svg className="w-32 h-32 transform -rotate-90">
                                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                                        strokeDasharray={364.4}
                                        strokeDashoffset={364.4 - (364.4 * (correctCount / questions.length))}
                                        className="text-emerald-500 transition-all duration-1000" 
                                    />
                                </svg>
                                <div className="absolute text-3xl font-bold text-slate-800">
                                    {Math.round((correctCount / questions.length) * 100)}%
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h1 className="text-3xl font-extrabold text-slate-800">Tabriklaymiz!</h1>
                                <p className="text-slate-500 font-medium">Siz {questions.length} tadan {correctCount} ta to'g'ri javob berdingiz.</p>
                            </div>

                            <div className="space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                                {answers.map((item, i) => (
                                    <div key={i} className={`p-4 rounded-xl border-l-4 text-left ${item.isCorrect ? 'bg-emerald-50 border-emerald-500' : 'bg-red-50 border-red-500'}`}>
                                        <p className="font-semibold text-slate-800 text-sm mb-1">{i + 1}. {item.question}</p>
                                        <div className="flex flex-wrap gap-2 text-xs">
                                            <span className={`px-2 py-1 rounded ${item.isCorrect ? 'bg-emerald-200 text-emerald-800' : 'bg-red-200 text-red-800'}`}>
                                                Sizniki: {item.userAnswer}
                                            </span>
                                            {!item.isCorrect && (
                                                <span className="px-2 py-1 bg-slate-200 text-slate-700 rounded">
                                                    Aslida: {item.correctAnswer}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button 
                                onClick={resetQuiz}
                                className="w-full py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-xl"
                            >
                                Qayta boshlash
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Quiz;