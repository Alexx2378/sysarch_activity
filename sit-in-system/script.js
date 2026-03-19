document.addEventListener("DOMContentLoaded", function () {
  const pages = document.querySelectorAll(".page");
  const navLinks = document.querySelectorAll(".nav-links a");

  function showPage(pageId, clickedLink = null) {
    pages.forEach((page) => {
      page.classList.remove("active-page");
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.add("active-page");
    }

    navLinks.forEach((link) => {
      link.classList.remove("active-nav");
    });

    if (clickedLink) {
      clickedLink.classList.add("active-nav");
    }
  }

  const homeLink = document.getElementById("home-link");
  const editProfileLink = document.getElementById("edit-profile-link");
  const notificationLink = document.getElementById("notification-link");
  const historyLink = document.getElementById("history-link");
  const reservationLink = document.getElementById("reservation-link");

  if (homeLink) {
    homeLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("home-page", this);
    });
  }

  if (editProfileLink) {
    editProfileLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("edit-profile-page", this);
    });
  }

  if (notificationLink) {
    notificationLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("notification-page", this);
    });
  }

  if (historyLink) {
    historyLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("history-page", this);
    });
  }

  if (reservationLink) {
    reservationLink.addEventListener("click", function (e) {
      e.preventDefault();
      showPage("reservation-page", this);
    });
  }

  const editProfileForm = document.querySelector("#edit-profile-page form");
  if (editProfileForm) {
    editProfileForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Profile saved successfully!");
    });
  }
});