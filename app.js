document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Generate Floating Dust Particles
  const dustContainer = document.getElementById("dust-container");
  if (dustContainer) {
    const particleCount = 25;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.classList.add("dust-particle");
      
      // Randomize starting positions, size, and animation delays
      const size = Math.random() * 5 + 2; // 2px to 7px
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 15}s`;
      particle.style.animationDuration = `${Math.random() * 10 + 10}s`; // 10s to 20s
      
      dustContainer.appendChild(particle);
    }
  }

  // 2. Landing Envelope Wax Seal Crack & Slide Out Letter Interaction
  const waxSeal = document.getElementById("wax-seal");
  const mainEnvelope = document.getElementById("main-envelope");
  const openScrapbookBtn = document.getElementById("open-scrapbook-btn");
  const closeLetterBtn = document.getElementById("close-letter-btn");
  const landingScene = document.getElementById("landing-scene");
  
  if (waxSeal && mainEnvelope) {
    const openLetterSequence = () => {
      if (mainEnvelope.classList.contains("unfolded")) return;

      // Hide Open Scrapbook button immediately during open sequence to prevent overlap
      if (openScrapbookBtn) {
        openScrapbookBtn.classList.add("hidden");
      }

      // Step 1: Crack the seal
      if (!mainEnvelope.classList.contains("cracked")) {
        mainEnvelope.classList.add("cracked");
      }
      
      // Step 2: Open top flap
      setTimeout(() => {
        mainEnvelope.classList.add("opened");
      }, 700);
      
      // Step 3: Slide out letter
      setTimeout(() => {
        mainEnvelope.classList.add("slid-out");
      }, 1600);
      
      // Step 4: Unfold and center-align the letter on the page
      setTimeout(() => {
        mainEnvelope.classList.add("unfolded");
        if (landingScene) {
          landingScene.classList.add("landing-scene-unfolded");
        }
      }, 2600);
    };

    waxSeal.addEventListener("click", (e) => {
      e.stopPropagation();
      openLetterSequence();
    });

    // Make envelope body clickable to reopen if closed
    mainEnvelope.addEventListener("click", () => {
      if (!mainEnvelope.classList.contains("opened")) {
        openLetterSequence();
      }
    });
  }

  if (closeLetterBtn && mainEnvelope) {
    closeLetterBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      
      // Step 1: Fold letter (shrink and center reset)
      mainEnvelope.classList.remove("unfolded");
      if (landingScene) {
        landingScene.classList.remove("landing-scene-unfolded");
      }
      if (openScrapbookBtn) {
        openScrapbookBtn.classList.add("hidden");
      }
      
      // Step 2: Slide letter back into the envelope
      setTimeout(() => {
        mainEnvelope.classList.remove("slid-out");
      }, 800);
      
      // Step 3: Close top flap
      setTimeout(() => {
        mainEnvelope.classList.remove("opened");
      }, 1600);

      // Step 4: Show the CTA Button after the letter is closed and tucked away
      setTimeout(() => {
        if (openScrapbookBtn) {
          openScrapbookBtn.classList.remove("hidden");
        }
      }, 1200);
    });
  }

  // 3. Open Scrapbook Transition
  if (openScrapbookBtn) {
    openScrapbookBtn.addEventListener("click", () => {
      const scrapbookScene = document.getElementById("scrapbook-scene");
      if (scrapbookScene) {
        scrapbookScene.classList.add("active");
        
        // Smooth scroll to scrapbook spread
        scrapbookScene.scrollIntoView({ behavior: "smooth", block: "start" });
        
        // Hide landing page buttons/envelope once scrolled
        setTimeout(() => {
          openScrapbookBtn.style.display = "none";
        }, 1000);
      }
    });
  }

  // 4. Mason Jar "Reasons I Love You" Note Generation
  const masonJar = document.getElementById("mason-jar");
  const jarNoteDisplay = document.getElementById("jar-note-display");
  const jarNoteText = document.getElementById("jar-note-text");
  
  const reasons = [
    "You always answer my calls.",
    "You taught me patience.",
    "You make difficult things feel easier.",
    "You show up when it matters.",
    "You've always believed in me.",
    "You make our family feel safe.",
    "You taught me how to stay calm."
  ];

  if (masonJar && jarNoteDisplay && jarNoteText) {
    masonJar.addEventListener("click", () => {
      // Start jar shaking animation
      masonJar.classList.add("shaking");
      jarNoteDisplay.classList.remove("visible");
      
      // Select a random reason
      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * reasons.length);
        jarNoteText.textContent = reasons[randomIndex];
        
        // Stop shaking and show note strip
        masonJar.classList.remove("shaking");
        jarNoteDisplay.classList.remove("hidden");
        
        setTimeout(() => {
          jarNoteDisplay.classList.add("visible");
        }, 50);
      }, 800);
    });
  }

  // 5. Coupon Book Perforated Ticket Tearing Interaction
  const coupons = document.querySelectorAll(".coupon-ticket");
  coupons.forEach(coupon => {
    coupon.addEventListener("click", () => {
      // Play a quick tearing effect by translating it off screen
      coupon.classList.add("torn-off");
      
      // Optional: Log/Toast card redemption
      console.log("Coupon redeemed:", coupon.querySelector(".ticket-offer").textContent);
      
      // Leave coupon gone after animation
      setTimeout(() => {
        coupon.style.display = "none";
      }, 600);
    });
  });

  // 6. Secret Envelopes (Toggle Slide Out)
  const miniEnvelopes = document.querySelectorAll(".mini-envelope-container");
  miniEnvelopes.forEach(container => {
    container.addEventListener("click", (e) => {
      // Toggle the open class
      container.classList.toggle("open");
      
      // Stop propagation to avoid other clicks triggering
      e.stopPropagation();
    });
  });
  
  // Close mini envelope if clicked outside
  document.addEventListener("click", () => {
    miniEnvelopes.forEach(container => {
      container.classList.remove("open");
    });
  });

});
