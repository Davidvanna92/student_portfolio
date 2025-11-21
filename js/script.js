//form
function validateForm() {
let name = document.forms["contactForm"]["name"].value;
let email = document.forms["contactForm"]["email"].value;


if (name === "" || email === "") {
alert("Name and email must be filled out");
return false;
}


return true;
}

function openModal(id) {
  document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
}

//dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');

    const icon = document.getElementById('darkModeIcon');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

//Footer
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("year").textContent = new Date().getFullYear();
});

// chatbox
function toggleChat() {
    const box = document.getElementById('chat-box');
    box.style.display = box.style.display === 'none' ? 'flex' : 'none';
}


function sendMessage(event) {
    if (event.key === 'Enter') {
        const input = document.getElementById('chat-input');
        const messages = document.getElementById('chat-messages');
        const userMessage = input.value.trim();
        if (!userMessage) return;

        
        const userMsgElem = document.createElement('p');
        userMsgElem.textContent = "You: " + userMessage;
        messages.appendChild(userMsgElem);

        input.value = '';
        messages.scrollTop = messages.scrollHeight;

        
        setTimeout(() => {
            const botMsgElem = document.createElement('p');
            botMsgElem.textContent = "Bot: Thanks for your message! I’ll get back to you soon.";
            messages.appendChild(botMsgElem);
            messages.scrollTop = messages.scrollHeight;
        }, 1000);
    }
}

//live search
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-input");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();
        const sections = document.querySelectorAll("main section");

        let firstMatch = null;

        sections.forEach(section => {
            // Remove previous highlights
            section.classList.remove("highlight");

            const text = section.textContent.toLowerCase();

            if (query && text.includes(query)) {
                // Add highlight
                section.classList.add("highlight");

                // Scroll to first match
                if (!firstMatch) firstMatch = section;
            }
        });

        if (firstMatch) {
            firstMatch.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});