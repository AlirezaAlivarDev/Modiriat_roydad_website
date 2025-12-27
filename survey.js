const form = document.getElementById('surveyForm');
const eventName = document.getElementById('eventName');
const email = document.getElementById('email');
const rating = document.getElementById('rating');
const comment = document.getElementById('comment');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');

function saveSurveyData(eventId) {
    const event = eventName.value;
    const userEmail = email.value;
    const userRating = rating.value;
    const userComment = comment.value;

    if (!event || !userEmail || !userRating || !userComment) {
        errorMessage.textContent = "لطفاً همه فیلدها را پر کنید.";
        successMessage.textContent = '';
        return;
    }

    let surveys = JSON.parse(localStorage.getItem('surveys')) || [];

    surveys.push({
        event,
        userEmail,
        userRating,
        userComment
    });

    localStorage.setItem('surveys', JSON.stringify(surveys));

    successMessage.textContent = "نظر شما با موفقیت ارسال شد!";
    errorMessage.textContent = '';

    form.reset();

    displaySurveyData();
}

function displaySurveyData() {
    const surveys = JSON.parse(localStorage.getItem('surveys')) || [];
    const surveyContainer = document.getElementById('saved-comments');

    surveyContainer.innerHTML = '';

    surveys.forEach(survey => {
        const div = document.createElement('div');
        div.innerHTML = `
            <p><strong>رویداد: ${survey.event}</strong></p>
            <p><strong>ایمیل: ${survey.userEmail}</strong></p>
            <p><strong>امتیاز: ${survey.userRating}</strong></p>
            <p>نظر: ${survey.userComment}</p>
            <hr>
        `;
        surveyContainer.appendChild(div);
    });
}

form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    saveSurveyData(); 
});

window.onload = function() {
    displaySurveyData();
};
