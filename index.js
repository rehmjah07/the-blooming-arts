/*** Dark Mode ***/

// Step 1: Select the theme button
let themeButton = document.getElementById("theme-button");

// Step 2: Write the callback function
const toggleDarkMode = () => {
  document.body.classList.toggle("dark-mode");
};

// Step 3: Register a 'click' event listener
themeButton.addEventListener("click", toggleDarkMode);



/*** Form Handling (Unit 6) ***/

// Step 1: Query for the submit RSVP button
let rsvpButton = document.getElementById("rsvp-button");

// Starting count (you have 3 default participants)
let count = 3;

const addParticipant = (person) => {

    // Create new participant element
    let newParticipant = document.createElement("p");
    newParticipant.textContent = `🎟️ ${person.name} from ${person.hometown} has RSVP'd.`;

    // Append to list
    let participantsDiv = document.querySelector(".rsvp-participants");
    participantsDiv.appendChild(newParticipant);

    // Update count
    let oldCount = document.getElementById("rsvp-count");
    oldCount.remove();

    count++;

    let newCount = document.createElement("p");
    newCount.id = "rsvp-count";
    newCount.textContent = `⭐ ${count} people have RSVP'd to this event!`;

    participantsDiv.appendChild(newCount);
};




/*** Form Validation (Unit 7) ***/

const validateForm = (event) => {

  event.preventDefault(); // prevent form refresh

  let containsErrors = false;
  var rsvpInputs = document.getElementById("rsvp-form").elements;
  
  let person = {
    name: document.getElementById("name").value,
    hometown: document.getElementById("home-state").value,
    email: document.getElementById("email").value
  };


  // Loop through inputs for length validation
  for (let i = 0; i < rsvpInputs.length; i++) {
      let input = rsvpInputs[i];

      if (input.value.length < 2) {
          containsErrors = true;
          input.classList.add("error");
      } else {
          input.classList.remove("error");
      }
  }

  // Email validation stretch feature
  let emailInput = document.getElementById("email");

  if (!emailInput.value.includes("@")) {
      containsErrors = true;
      emailInput.classList.add("error");
  } else {
      emailInput.classList.remove("error");
  }

    if (containsErrors == false) {
        addParticipant(person);
        toggleModal(person);

        // Clear fields
        for (let i = 0; i < rsvpInputs.length; i++) {
            rsvpInputs[i].value = "";
        }
    }

};

// Replace old listener with validation listener
rsvpButton.addEventListener("click", validateForm);






/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/

/*** Scroll Animations ***
  
  Purpose:
  - Use this starter code to add scroll animations to your website.

  When To Modify:
  - [ ] Project 8 (REQUIRED FEATURE)
  - [ ] Any time after
***/

// Step 1: Select all elements with the class 'revealable'.
let revealableContainers = document.querySelectorAll(".revealable");

// Step 2: Write function to reveal elements when they are in view.
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        // Get current height of container and window
        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = current.getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue('--reveal-distance'), 10);

        // If the container is within range, add the 'active' class to reveal
        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add("active");
        }

        else {
            current.classList.remove("active");
        }

    }
}

// Step 3: Whenever the user scrolls, check if any containers should be revealed
window.addEventListener("scroll", reveal);

let motionButton = document.getElementById("motion-button");

const reduceMotion = () => {
    document.body.classList.toggle("reduce-motion");

    if (document.body.classList.contains("reduce-motion")) {
        motionButton.textContent = "Reduce Motion ON";
    } else {
        motionButton.textContent = "Reduce Motion OFF";
    }
};

motionButton.addEventListener("click", reduceMotion);



/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal");
    let modalText = document.getElementById("modal-text");

    modal.style.display = "flex";
    modalText.textContent = `Thanks for RSVPing, ${person.name}! We can't wait to see you at the event!`;

    if (!document.body.classList.contains("reduce-motion")) {
        intervalId = setInterval(animateImage, 500);
    }

    setTimeout(() => {
        modal.style.display = "none";
        clearInterval(intervalId);
    }, 8000);
};


let rotateFactor = 0;
let modalImage = document.getElementById("modal-image");
let intervalId;

const animateImage = () => {
    rotateFactor = rotateFactor === 0 ? -10 : 0;
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
};

let closeButton = document.getElementById("close-modal-button");

closeButton.addEventListener("click", () => {
    let modal = document.getElementById("success-modal");
    modal.style.display = "none";
    clearInterval(intervalId);
});
