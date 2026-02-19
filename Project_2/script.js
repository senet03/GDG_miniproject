(function() {
    const startBtn = document.getElementById('startTestBtn');
    const resultDiv = document.getElementById('resultDisplay');

    function setResultMessage(text) {
    resultDiv.innerHTML = `${text}`;
    }

    function runHumanTest() {
    alert(" Let's check your humanity! Answer honestly.\n(you can press cancel, but that might seem robotic...)");
    let sleepHours = prompt('How many hours do you usually sleep per day? (enter a number)');
    let sleepScore = 0;
    if (sleepHours === null) {
        alert(" Null response detected. Robots sometimes cancel. We'll count it as 0.");
        sleepHours = '0';  
    } else {
        sleepHours = sleepHours.trim();
    }

    const sleepNumber = parseFloat(sleepHours);
    if (!isNaN(sleepNumber) && sleepNumber >= 4) {
        sleepScore = 1;
    } else {
        sleepScore = 0;  
    }


    let musicAnswer = prompt(' Do you enjoy music? (answer "yes" or "no")');
    let musicScore = 0;

    if (musicAnswer === null) {
        alert(" cancel again? That's fishy. We'll treat it as 'no'.");
        musicAnswer = 'no';
    } else {
        musicAnswer = musicAnswer.trim().toLowerCase();
    }

    if (musicAnswer === 'yes' || musicAnswer === 'y' || musicAnswer === 'yeah' || musicAnswer === 'true') {
        musicScore = 1;
    } else {
        musicScore = 0;   
    }

    let tiredAnswer = prompt('Do you ever get physically or mentally tired? (yes / no)');
    let tiredScore = 0;

    if (tiredAnswer === null) {
        alert(" third cancel: robot trait detected.");
        tiredAnswer = 'no';
    } else {
        tiredAnswer = tiredAnswer.trim().toLowerCase();
    }

    if (tiredAnswer === 'yes' || tiredAnswer === 'y' || tiredAnswer === 'yeah' || tiredAnswer === 'true') {
        tiredScore = 1;
    } else {
        tiredScore = 0;
    }

    let mathAnswer = prompt(' QUICK MATH: what is 12 + 8? (just type the number)');
    let mathScore = 0;

    if (mathAnswer === null) {
        alert(" skipped math. robots sometimes skip.");
        mathAnswer = '';
    } else {
        mathAnswer = mathAnswer.trim();
    }

    const mathNum = Number(mathAnswer);
    if (mathNum === 20) {
        mathScore = 1;   
    } else {
        mathScore = 0;   
    }


    let totalScore = sleepScore + musicScore + tiredScore + mathScore;

    console.log(` scores → sleep:${sleepScore} | music:${musicScore} | tired:${tiredScore} | math:${mathScore} = total ${totalScore}`);


    let verdictText = '';
    let verdictEmoji = '';

    if (totalScore >= 3) {          
        verdictText = ' You are definitely human!';
    } else if (totalScore === 2 || totalScore === 1) {
        verdictText = ' Half human, half robot!';
    } else {  
        verdictText = ' Robot detected!';
    }

    setResultMessage(`${verdictText} (score: ${totalScore}/4)`);

    
    }


    startBtn.addEventListener('click', function() {
    runHumanTest();
    });
})();
