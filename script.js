const dialog = document.getElementById("detailsDialog");

const openButton = document.getElementById("openDialog");

const closeButton = document.getElementById("closeDialog");

const detailsContent = document.getElementById("employeeDetailsContent");

// Open Employee Details

openButton.addEventListener("click", function() {

    const name = localStorage.getItem("employeeName");
    const email = localStorage.getItem("employeeEmail");

    const content = document.getElementById(
        "employeeDetailsContent"
    );

    content.textContent =
        "Full Name: " + (name || "Not provided") +
        " | Email Address: " + (email || "Not provided");

    document.getElementById("detailsDialog").showModal();
});

// Close Employee Details
closeButton.addEventListener("click", function () {
    dialog.close();
});
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    localStorage.setItem("employeeName", name);
    localStorage.setItem("employeeEmail", email);

    alert("Employee details saved successfully!");
});

const viewReports = document.getElementById("viewReports");
const reportTable = document.getElementById("reportTable");

viewReports.addEventListener("click", function () {
    reportTable.hidden = !reportTable.hidden;

    viewReports.textContent = reportTable.hidden
        ? "View Employee Reports"
        : "Hide Employee Reports";
});

const themeSelect = document.getElementById("theme");
const fontSizeSelect = document.getElementById("fontSize");
const saveSettings = document.getElementById("saveSettings");
const settingsMessage = document.getElementById("settingsMessage");

// Load saved settings
const savedTheme = localStorage.getItem("dashboardTheme");
const savedFontSize = localStorage.getItem("dashboardFontSize");

if (savedTheme) {
    themeSelect.value = savedTheme;
    document.body.classList.toggle(
        "dark-theme",
        savedTheme === "dark"
    );
}

if (savedFontSize) {
    fontSizeSelect.value = savedFontSize;
    document.body.style.fontSize = savedFontSize;
}

// Save settings
saveSettings.addEventListener("click", function () {
    const theme = themeSelect.value;
    const fontSize = fontSizeSelect.value;

    localStorage.setItem("dashboardTheme", theme);
    localStorage.setItem("dashboardFontSize", fontSize);

    document.body.classList.toggle(
        "dark-theme",
        theme === "dark"
    );

    document.body.style.fontSize = fontSize;

    settingsMessage.textContent =
        "Settings saved successfully!";
});