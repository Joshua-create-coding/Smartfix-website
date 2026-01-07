function sendMessage() {
  const phone = document.getElementById("phone").value.trim();
  const problem = document.getElementById("problem").value.trim();

  if (!phone || !problem) {
      alert("Please fill in all fields");
      return;
  }

  const businessNumber = "254791320386"; // your WhatsApp number
  const text = `Phone: ${phone}%0AProblem: ${problem}`;

  window.open(`https://wa.me/${businessNumber}?text=${text}`, "_blank");
}

function scrollToContact() {
  document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
  });
}
