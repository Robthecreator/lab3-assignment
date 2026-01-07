window.onload = function () {
    const wordList = ['table', 'chair', 'piano', 'mouse', 'house', 'plant', 'brain', 'cloud', 'beach', 'fruit', 'media', 'stone', 'water', 'light', 'music', 'dance', 'smile', 'dream', 'peace', 'ocean'];
    
    let board = document.getElementById('board');
    let guessButton = document.getElementById('guessButton');
    let guessInput = document.getElementById('guessInput');
    let errorMessage = document.getElementById('errorMessage');
    let newGameButton = document.getElementById('newGameButton');
    let gamesPlayedDisplay = document.getElementById('gamesPlayed');
    let winRateDisplay = document.getElementById('winRate');
    let currentStreakDisplay = document.getElementById('currentStreak');

    let stats = {
        gamesPlayed: 0,
        gamesWon: 0,
        currentStreak: 0
    };

    function createBoard() {
        board.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            let row = document.createElement('div');
            row.classList.add('row');
            board.append(row);

            for (let j = 0; j < 5; j++) {
                let cell = document.createElement('div');
                cell.classList.add('cell');
                cell.setAttribute('data-row', i);
                cell.setAttribute('data-column', j);
                row.append(cell);
            }
        }
    }

    function getRandomWord() {
        return wordList[Math.floor(Math.random() * wordList.length)];
    }

    function clearError() {
        errorMessage.textContent = '';
        errorMessage.classList.remove('show');
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        setTimeout(clearError, 3000);
    }

    function updateStats() {
        gamesPlayedDisplay.textContent = stats.gamesPlayed;
        let winRate = stats.gamesPlayed === 0 ? 0 : Math.round((stats.gamesWon / stats.gamesPlayed) * 100);
        winRateDisplay.textContent = winRate + '%';
        currentStreakDisplay.textContent = stats.currentStreak;
    }

    function startNewGame() {
        word = getRandomWord();
        tries = 0;
        gameOver = false;
        stats.gamesPlayed++;
        createBoard();
        guessInput.value = '';
        clearError();
        newGameButton.classList.add('hidden');
        guessInput.focus();
        updateStats();
        console.log('Current word:', word.toUpperCase());
    }

    function checkDuplicateLetters(guess, word) {
        let feedback = ['', '', '', '', ''];

        for (let i = 0; i < 5; i++) {
            if (guess[i] === word[i]) {
                feedback[i] = 'green';
            }
        }

        for (let i = 0; i < 5; i++) {
            if (feedback[i] === 'green') continue;

            let letterCount = 0;
            let targetLetterCount = 0;

            for (let j = 0; j < 5; j++) {
                if (guess[j] === guess[i] && feedback[j] !== 'green') {
                    letterCount++;
                }
            }

            
            for (let j = 0; j < 5; j++) {
                if (word[j] === guess[i] && feedback[j] !== 'green') {
                    targetLetterCount++;
                }
            }

            if (word.indexOf(guess[i]) < 0) {
                feedback[i] = 'red';
            } else if (letterCount <= targetLetterCount) {
                feedback[i] = 'yellow';
            } else {
                feedback[i] = 'red';
            }
        }

        return feedback;
    }

    let word = getRandomWord();
    let tries = 0;
    let gameOver = false;

    createBoard();
    startNewGame();

    guessButton.addEventListener('click', function () {
        if (gameOver) {
            showError("Game is already over. Click 'New Game' to play again.");
            return;
        }

        let guess = guessInput.value.toLowerCase();

        if (guess.length !== 5) {
            showError("Please enter exactly 5 letters.");
            return;
        }

        clearError();

        let feedback = checkDuplicateLetters(guess, word);

        for (let i = 0; i < 5; i++) {
            let currentCell = document.querySelector(
                `[data-row="${tries}"][data-column="${i}"]`
            );
            let currentLetter = document.createTextNode(guess[i].toUpperCase());
            currentCell.append(currentLetter);

            currentCell.classList.add(feedback[i]);
        }

        if (word === guess) {
            showError("You won!");
            gameOver = true;
            stats.gamesWon++;
            stats.currentStreak++;
            newGameButton.classList.remove('hidden');
            updateStats();
            return;
        }

        if (tries === 5) {
            showError(`You lost! The word was: ${word.toUpperCase()}`);
            gameOver = true;
            stats.currentStreak = 0;
            newGameButton.classList.remove('hidden');
            updateStats();
            return;
        }

        tries++;
        guessInput.value = '';
        guessInput.focus();
    });

    guessInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            guessButton.click();
        }
    });

    newGameButton.addEventListener('click', function () {
        startNewGame();
    });
};