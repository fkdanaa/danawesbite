document.getElementById('contact-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  // Replace the address below with the business owner's real email.
  const destination = 'hello@example.com';
  const subject = encodeURIComponent('Coffee enquiry from ' + name);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});
