class QuizMaster {
    constructor() {
        this.currentModule = 'jdbc';
        this.currentQuestion = 0;
        this.userAnswers = [];
        this.score = 0;
        this.quizCompleted = false;
        this.questionsData = {};
        
        this.initializeElements();
        this.loadAllQuestions();
        this.attachEventListeners();
        this.initQuiz();
    }

    initializeElements() {
        this.moduleTitle = document.getElementById('module-title');
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.submitBtn = document.getElementById('submit-btn');
        this.finishBtn = document.getElementById('finish-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.retryBtn = document.getElementById('retry-btn');
        this.reviewBtn = document.getElementById('review-btn');
        this.closeReviewBtn = document.getElementById('close-review');
        this.progressBar = document.getElementById('progress-bar');
        this.progressText = document.getElementById('progress-text');
        this.scoreContainer = document.getElementById('score-container');
        this.scoreValue = document.getElementById('score-value');
        this.scoreMessage = document.getElementById('score-message');
        this.scoreDetails = document.getElementById('score-details');
        this.correctAnswers = document.getElementById('correct-answers');
        this.wrongAnswers = document.getElementById('wrong-answers');
        this.unansweredQuestions = document.getElementById('unanswered-questions');
        this.certificateOffer = document.getElementById('certificate-offer');
        this.questionCounter = document.getElementById('question-counter');
        this.totalQuestions = document.getElementById('total-questions');
        this.answeredQuestions = document.getElementById('answered-questions');
        this.currentScore = document.getElementById('current-score');
        this.reviewPanel = document.getElementById('review-panel');
        this.reviewQuestions = document.getElementById('review-questions');
        this.moduleItems = document.querySelectorAll('.module-item');
    }

    loadAllQuestions() {
        // यहाँ सभी 6 modules को add करें
        this.questionsData = {
            jdbc: {
                title: "Java Database Connectivity (JDBC)",
                questions: jdbcQuestions
            },
            servlets: {
                title: "Servlets API",
                questions: servletsQuestions
            },
            jsp: {
                title: "Java Server Pages (JSP)",
                questions: jspQuestions
            },
            gui: {
                title: "GUI - Swing & Event Handling", 
                questions: guiQuestions
            },
            hibernate: {
                title: "Hibernate Framework",
                questions: hibernateQuestions
            },
            spring: {
                title: "Spring Framework",
                questions: springQuestions
            }
        };
    }

    // बाकी सभी methods वही रहेंगे...
    attachEventListeners() {
        this.prevBtn.addEventListener('click', () => this.prevQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.submitBtn.addEventListener('click', () => this.submitAnswer());
        this.finishBtn.addEventListener('click', () => this.finishQuiz());
        this.resetBtn.addEventListener('click', () => this.initQuiz());
        this.retryBtn.addEventListener('click', () => this.initQuiz());
        this.reviewBtn.addEventListener('click', () => this.showReview());
        this.closeReviewBtn.addEventListener('click', () => this.hideReview());

        this.moduleItems.forEach(item => {
            item.addEventListener('click', () => {
                this.switchModule(item.getAttribute('data-module'));
            });
        });
    }

    initQuiz() {
        this.currentQuestion = 0;
        const questions = this.getCurrentQuestions();
        this.userAnswers = Array(questions.length).fill(null);
        this.score = 0;
        this.quizCompleted = false;
        
        this.scoreContainer.style.display = 'none';
        this.certificateOffer.style.display = 'none';
        this.reviewPanel.style.display = 'none';
        
        this.loadQuestion();
        this.updateProgress();
        this.updateStats();
    }

    getCurrentQuestions() {
        return this.questionsData[this.currentModule].questions;
    }

    loadQuestion() {
        const questions = this.getCurrentQuestions();
        
        if (questions.length === 0) {
            this.questionText.textContent = "No questions available for this module.";
            this.optionsContainer.innerHTML = '';
            return;
        }
        
        const question = questions[this.currentQuestion];
        
        this.questionText.textContent = `${this.currentQuestion + 1}. ${question.question}`;
        this.questionCounter.textContent = `Question ${this.currentQuestion + 1} of ${questions.length}`;
        
        this.optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.setAttribute('data-value', String.fromCharCode(97 + index));
            
            if (this.userAnswers[this.currentQuestion] === String.fromCharCode(97 + index)) {
                optionElement.classList.add('selected');
            }
            
            optionElement.addEventListener('click', (e) => this.selectOption(e));
            this.optionsContainer.appendChild(optionElement);
        });
        
        const questionsCount = questions.length;
        this.prevBtn.disabled = this.currentQuestion === 0;
        this.nextBtn.disabled = this.currentQuestion === questionsCount - 1;
        this.submitBtn.disabled = false;
        
        document.querySelectorAll('.option').forEach(option => {
            option.style.pointerEvents = 'auto';
        });
    }

    selectOption(e) {
        if (this.quizCompleted) return;
        
        const selectedOption = e.target;
        const selectedValue = selectedOption.getAttribute('data-value');
        
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        
        selectedOption.classList.add('selected');
        
        this.userAnswers[this.currentQuestion] = selectedValue;
        this.updateStats();
    }

    submitAnswer() {
        if (this.userAnswers[this.currentQuestion] === null) {
            alert('Please select an answer before submitting.');
            return;
        }
        
        const questions = this.getCurrentQuestions();
        const correctAnswer = questions[this.currentQuestion].correct;
        const userAnswer = this.userAnswers[this.currentQuestion];
        
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('correct', 'incorrect');
            
            if (option.getAttribute('data-value') === correctAnswer) {
                option.classList.add('correct');
            } else if (option.getAttribute('data-value') === userAnswer && userAnswer !== correctAnswer) {
                option.classList.add('incorrect');
            }
        });
        
        if (userAnswer === correctAnswer) {
            this.score++;
        }
        
        document.querySelectorAll('.option').forEach(option => {
            option.style.pointerEvents = 'none';
        });
        
        this.submitBtn.disabled = true;
        this.updateStats();
    }

    nextQuestion() {
        const questions = this.getCurrentQuestions();
        if (this.currentQuestion < questions.length - 1) {
            this.currentQuestion++;
            this.loadQuestion();
            this.updateProgress();
        } else {
            this.finishQuiz();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.loadQuestion();
            this.updateProgress();
            this.submitBtn.disabled = false;
        }
    }

    finishQuiz() {
        this.calculateFinalScore();
        this.showScore();
    }

    calculateFinalScore() {
        const questions = this.getCurrentQuestions();
        let correct = 0;
        let wrong = 0;
        let unanswered = 0;

        questions.forEach((question, index) => {
            if (this.userAnswers[index] === null) {
                unanswered++;
            } else if (this.userAnswers[index] === question.correct) {
                correct++;
            } else {
                wrong++;
            }
        });

        this.score = correct;
        return { correct, wrong, unanswered };
    }

    updateProgress() {
        const questions = this.getCurrentQuestions();
        const progress = ((this.currentQuestion + 1) / questions.length) * 100;
        this.progressBar.style.width = `${progress}%`;
        this.progressText.textContent = `${this.currentQuestion + 1}/${questions.length} Complete`;
    }

    updateStats() {
        const questions = this.getCurrentQuestions();
        const answered = this.userAnswers.filter(answer => answer !== null).length;
        const currentScore = questions.length > 0 ? Math.round((this.score / questions.length) * 100) : 0;
        
        this.totalQuestions.textContent = questions.length;
        this.answeredQuestions.textContent = answered;
        this.currentScore.textContent = `${currentScore}%`;
    }

    showScore() {
        const questions = this.getCurrentQuestions();
        const { correct, wrong, unanswered } = this.calculateFinalScore();
        const percentage = Math.round((correct / questions.length) * 100);
        
        this.scoreValue.textContent = `${percentage}%`;
        this.scoreMessage.textContent = `You answered ${correct} out of ${questions.length} questions correctly.`;
        
        this.correctAnswers.textContent = correct;
        this.wrongAnswers.textContent = wrong;
        this.unansweredQuestions.textContent = unanswered;
        
        if (percentage >= 50) {
            this.certificateOffer.style.display = 'block';
            this.scoreMessage.textContent += " Great job!";
        } else {
            this.scoreMessage.textContent += " Keep practicing!";
        }
        
        this.scoreContainer.style.display = 'block';
        this.quizCompleted = true;
    }

    showReview() {
        const questions = this.getCurrentQuestions();
        this.reviewQuestions.innerHTML = '';
        
        questions.forEach((question, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item';
            
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            const status = userAnswer === null ? 'unanswered' : isCorrect ? 'correct' : 'wrong';
            
            reviewItem.innerHTML = `
                <div class="review-question">
                    <strong>Q${index + 1}:</strong> ${question.question}
                </div>
                <div class="review-answer ${status}">
                    <strong>Your Answer:</strong> ${userAnswer ? question.options[userAnswer.charCodeAt(0) - 97] : 'Not answered'}
                </div>
                <div class="review-correct-answer">
                    <strong>Correct Answer:</strong> ${question.options[question.correct.charCodeAt(0) - 97]}
                </div>
            `;
            
            this.reviewQuestions.appendChild(reviewItem);
        });
        
        this.reviewPanel.style.display = 'block';
    }

    hideReview() {
        this.reviewPanel.style.display = 'none';
    }

    switchModule(module) {
        this.currentModule = module;
        
        this.moduleItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-module') === module) {
                item.classList.add('active');
            }
        });
        
        this.moduleTitle.textContent = this.questionsData[module].title;
        
        this.initQuiz();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new QuizMaster();
});