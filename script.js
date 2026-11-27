// What is wrong with what the visitor typed? An empty string means nothing is.
function subtotalAmount(subtotal) {
  if (question === "") {
    return "Type an amount please.";
  }
  if (question.length > 100) {
    return "Question is too long. Please ask with less than 100 characters.";
  }
  if (question.includes("@")) {
    return "Please leave out emails. This chat is on a public page.";
  }
      // Your two checks go here: longer than 100 characters, and an @ in it.
  if (hasPhoneNumber(question)) {
    return "Please leave out phone numbers. This chat is on a public page.";
  }
  return "";
}

// The reply: keywords in the question decide it, and the first rule that matches wins.
function botReply(question) {
  const text = question.toLowerCase();
  if (text.includes("phone") || text.includes("email")) {
    return "I keep my contact details off this public page.";
  }
  if (text.includes("skill")) {
    return "I work in multiple project management frameworks, such as AGILE, Waterfall, Kanban, and SCRUM.";
  }
  if (text.includes("project")) {
    return "I led a custom software project that had a budget of $450k+ and a timeline of 10 months. It was launched on time and on budget.";
  }
  if (text.includes("learn")) {
    return "I am learning JavaScript and SQL with We Can Code IT to support my project management capabilities.";
  }
  if (text.includes("job") || text.includes("role")) {
    return "I am searching for a Technical Project Manager or IT Project Manager role.";
  }
   if (text.includes("you")) {
    return "I work well in a team, and have strong communication, listening, and people skills.";
  }
  return "Sorry, ask me about skills, projects or jobs.";
}

const calculateButton = document.querySelector("#calculate-button");
const questionInput = document.querySelector("#question");
const questionProblemText = document.querySelector("#question-problem");
const chatLog = document.querySelector("#chat-log");

function addMessage(text, className) {
  const item = document.createElement("li");
  item.textContent = text;
  item.className = className;
  chatLog.append(item);
}

function ask() {
  const question = questionInput.value.trim();
  const problem = questionProblem(question);
  questionProblemText.textContent = problem;
  if (problem !== "") {
    return;
  }
  addMessage(`You: ${question}`, "from-you");
  addMessage(`Bot: ${botReply(question)}`, "from-bot");
  questionInput.value = "";
}

calculateButton.addEventListener("click", ask);
subtotalInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    ask();
  }
});
