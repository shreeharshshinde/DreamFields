import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion, AnimatePresence } from 'framer-motion';
import { StarsBackground } from '../Helper/stars-background';
import BTN from '../Common/CButton';
import Loader from '../Loaders/Loader1';
import quizimg from '../../assets/quiz2.png'
import config from '../../config';

const Quiz = () => {
    const [quizData, setQuizData] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [quizStarted, setQuizStarted] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    // Handler to update selection
    const handleOptionClick = (optionKey) => {
        setSelectedOption(optionKey);
        handleAnswerChange(quizData[currentQuestionIndex].number, optionKey);
    };

    // Start Quiz Function
    const startQuiz = async () => {
        setLoading(true);
        try {
            await axios.post(`${config.API_BASE_URL}/quiz/startQuiz`);
            fetchQuiz();
        } catch (error) {
            console.error('Error starting the quiz:', error);
            setLoading(false);
            toast.error("Failed to start quiz. Please try again.");
        }
    };

    // Fetch Quiz Questions Function
    const fetchQuiz = async () => {
        try {
            const response = await axios.get(`${config.API_BASE_URL}/quiz/getQuiz`);
            setQuizData(response.data.quiz.questions);
            setQuizStarted(true);
        } catch (error) {
            console.error('Error fetching quiz:', error);
            toast.error("Failed to load questions.");
        } finally {
            setLoading(false);
        }
    };

    // Handle Answer Selection
    const handleAnswerChange = (questionId, answer) => {
        setSelectedAnswers((prev) => ({
            ...prev,
            [questionId]: answer,
        }));
    };

    // Submit Answers Function
    const submitAnswers = async () => {
        setLoading(true);
        try {
            await axios.post(`${config.API_BASE_URL}/quiz/submitAnswers`, { answers: selectedAnswers });
            const recommendationResponse = await axios.get(`${config.API_BASE_URL}/quiz/getLatestRecommendation`);
            setRecommendations(recommendationResponse.data.recommendation.recommendedFields || []);
            toast.success('Analysis complete! Check out your recommendations.');
        } catch (error) {
            console.error('Error submitting answers:', error);
            toast.error('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Handle Next Button Click
    const handleNextQuestion = () => {
        if (currentQuestionIndex < quizData.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOption(null);
        } else {
            submitAnswers();
        }
    };

    // Handle Previous Button Click
    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            const prevQuestionNumber = quizData[currentQuestionIndex - 1].number;
            setSelectedOption(selectedAnswers[prevQuestionNumber] || null); 
        }
    };

    const progress = quizData.length > 0 ? ((currentQuestionIndex + 1) / quizData.length) * 100 : 0;

    return (
        <div className="relative min-h-screen font-sans text-text-main overflow-hidden bg-gradient-to-br from-background via-white to-primary/5">
            <StarsBackground />

            {/* Loading Overlay */}
             <AnimatePresence>
                {loading && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md"
                    >
                        <Loader />
                        <p className="mt-4 text-primary font-bold animate-pulse">Analyzing...</p>
                    </motion.div>
                )}
            </AnimatePresence>


            {/* Main Content Area */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
                
                {/* 1. Intro Screen */}
                {!quizStarted && recommendations.length === 0 && !loading && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card-glass max-w-2xl w-full p-8 md:p-12 text-center"
                    >
                        <img src={quizimg} alt='Quiz Time' className="w-64 mx-auto mb-8 drop-shadow-lg" />
                        <h1 className="font-heading text-4xl md:text-5xl text-primary-dark mb-4">Discover Your Future</h1>
                        <p className="text-text-muted text-lg mb-8 leading-relaxed">
                            Take our interactive interest assessment to unlock personalized career recommendations tailored just for you.
                        </p>
                        <button
                            onClick={startQuiz}
                            className="btn-primary w-full md:w-auto text-lg px-12"
                        >
                            Start Adventure
                        </button>
                    </motion.div>
                )}

                {/* 2. Quiz Interface */}
                {quizStarted && quizData.length > 0 && recommendations.length === 0 && (
                    <div className="w-full max-w-4xl">
                        {/* Progress Bar */}
                        <div className="mb-8 w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                            <motion.div 
                                className="bg-primary h-2.5 rounded-full" 
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            ></motion.div>
                        </div>

                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={currentQuestionIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="card-glass p-8 md:p-10"
                            >
                                <div className="flex items-start mb-6">
                                    <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-xl mr-4">
                                        {quizData[currentQuestionIndex].number}
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                                        {quizData[currentQuestionIndex].text}
                                    </h2>
                                </div>

                                <div className="grid gap-4 md:grid-cols-1">
                                    {Object.entries(quizData[currentQuestionIndex].options).map(([key, value]) => (
                                        <motion.button
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.99 }}
                                            key={key}
                                            onClick={() => handleOptionClick(key)}
                                            className={`group w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center
                                                ${selectedOption === key 
                                                    ? "border-primary bg-primary/5 shadow-md" 
                                                    : "border-gray-100 hover:border-primary/50 hover:bg-white"
                                                }`}
                                        >
                                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center mr-4 text-sm font-bold transition-colors
                                                ${selectedOption === key ? "bg-primary text-white" : "bg-gray-100 text-gray-500 group-hover:bg-primary/20 group-hover:text-primary"}`}>
                                                {key}
                                            </span>
                                            <span className={`font-medium ${selectedOption === key ? "text-primary-dark" : "text-text-main"}`}>
                                                {value}
                                            </span>
                                        </motion.button>
                                    ))}
                                </div>

                                <div className="flex justify-between mt-10 border-t border-gray-100 pt-6">
                                    <button
                                        onClick={handlePreviousQuestion}
                                        disabled={currentQuestionIndex === 0}
                                        className={`text-text-muted hover:text-primary font-bold px-6 py-2 transition-colors ${currentQuestionIndex === 0 ? 'opacity-0 cursor-default' : ''}`}
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={handleNextQuestion}
                                        className="btn-primary min-w-[120px]"
                                    >
                                        {currentQuestionIndex < quizData.length - 1 ? 'Next' : 'Finish'}
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                )}

                {/* 3. Recommendations Screen */}
                {!loading && Array.isArray(recommendations) && recommendations.length > 0 && (
                     <div className="w-full max-w-6xl py-12">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-12"
                        >
                            <h2 className="font-heading text-4xl md:text-5xl text-primary-dark mb-4">Your Path Awaits!</h2>
                            <p className="text-xl text-text-muted">Based on your answers, here are the fields where you'd truly shine.</p>
                        </motion.div>
                        
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {recommendations.map((rec, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card-glass p-8 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="bg-secondary/10 text-secondary-dark px-3 py-1 rounded-full text-sm font-bold">
                                            {rec.percent_interest}% Match
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{rec.field}</h3>
                                    <p className="text-text-muted leading-relaxed flex-grow mb-8">
                                        {rec.description}
                                    </p>
                                    <BTN text={"Explore Path"} link={"/"} color={true} className="w-full mt-auto" />
                                </motion.div>
                            ))}
                        </div>
                     </div>
                )}
            </div>
            
            <ToastContainer position="bottom-right" theme="colored" />
        </div>
    );
};

export default Quiz;
