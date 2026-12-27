const themeButton = document.getElementById("Theme button");
themeButton.addEventListener("click", function() {
    const isDarkMode = document.body.classList.toggle("dark");
    if (isDarkMode) {
       themeButton.textContent = "Light Mode";
    } else {
       themeButton.textContent = "Dark Mode";
    }
});

const skillList = document.getElementById("skill-list");
const inputField = document.getElementById("skill-input");
const addSkillButton = document.getElementById("add-skill");

addSkillButton.addEventListener("click", function() {
    const newSkill = inputField.value;
    if (newSkill !== "") {
    const skillItem = document.createElement("li");
    skillItem.textContent = newSkill;
        skillList.appendChild(skillItem);
        inputField.value = "";
    }
});