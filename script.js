// Open LinkedIn
function openLinkedIn() {
    window.open("https://www.linkedin.com/company/skillnova-technologies/", "_blank");
}

// Call Company
function callNow() {
    window.location.href = "tel:+918983919183";
}

// Share Website
function shareWebsite() {

    if (navigator.share) {
        navigator.share({
            title: "SkillNova Technologies",
            text: "Visit SkillNova Technologies",
            url: window.location.href
        });
    } else {
        alert("Sharing is not supported on this browser.");
    }

}

// Contact Form -> Send to WhatsApp
function contactForm(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    let text =
`📩 New Contact Form

👤 Name: ${name}

📧 Email: ${email}

📱 Phone: ${phone}

💬 Message:
${message}`;

    let whatsappUrl =
    "https://wa.me/918983919183?text=" + encodeURIComponent(text);

    window.open(whatsappUrl, "_blank");

    document.querySelector(".contact-form").reset();
}

function openLinkedIn() {
    window.open(
        "https://www.linkedin.com/posts/skillnovatechnologies_skillnovatechnologies-buildingfuturedevelopers-activity-7481214625489993728-Ty3g",
        "_blank"
    );
}
function showService(service){

    let title = document.getElementById("service-title");
    let text = document.getElementById("service-text");
    let box = document.getElementById("service-description");

    switch(service){

        case "web":
            title.innerHTML = "Web Development";
            text.innerHTML = "We create modern, responsive and high-performance websites using HTML, CSS, JavaScript, Bootstrap and modern frameworks. Our websites are optimized for speed, SEO and user experience.";
            break;

        case "fullstack":
            title.innerHTML = "Full Stack Development";
            text.innerHTML = "Learn frontend and backend technologies including HTML, CSS, JavaScript, React, Node.js, Express and MongoDB by building real-world projects.";
            break;

        case "data":
            title.innerHTML = "Data Analytics";
            text.innerHTML = "Master Excel, SQL, Python and Power BI to clean, analyze and visualize business data for better decision-making.";
            break;

        case "cloud":
            title.innerHTML = "Cloud Computing";
            text.innerHTML = "Gain practical knowledge of AWS cloud services, deployment, storage, networking and cloud security through hands-on projects.";
            break;

        case "ai":
            title.innerHTML = "AI & Machine Learning";
            text.innerHTML = "Learn Artificial Intelligence, Machine Learning, Deep Learning and Generative AI by working on real datasets and intelligent applications.";
            break;

        case "internship":
            title.innerHTML = "Internship Programs";
            text.innerHTML = "Our internships provide live projects, expert mentorship, certificates and practical experience to prepare students for industry careers.";
            break;
    }

    box.style.display = "block";

    box.scrollIntoView({
        behavior:"smooth"
    });

}