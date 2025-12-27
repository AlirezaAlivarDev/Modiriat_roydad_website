const events = document.querySelectorAll('.event');

events.forEach(event => {
    const eventDate = new Date(event.getAttribute('data-event-date')).getTime();  // تاریخ شروع رویداد
    const countdownElement = event.querySelector('.countdown');  // انتخاب المان نمایش شمارش معکوس

    const countdownTimer = setInterval(function() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `${days} روز ${hours} ساعت ${minutes} دقیقه ${seconds} ثانیه`;

        if (distance < 0) {
            clearInterval(countdownTimer);
            countdownElement.innerHTML = "این رویداد برگزار شده است.";
        }
    }, 1000);
});
