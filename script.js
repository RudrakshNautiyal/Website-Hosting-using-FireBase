function showAlert() {
    alert('Thank you for choosing ExploreWorld! Our team will reach out to you soon.');
}

document.querySelector('form').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Your message has been sent! We will contact you soon.');
    this.reset();
});
