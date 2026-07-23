const regex = /^[A-Za-z0-9 _-]{1,50}$/;

const params = new URLSearchParams(window.location.search);
const term = (params.get("term") || "").trim();

const result = document.getElementById("result");

// The query string is attacker-controlled (this page can be reached directly,
// not just via the form), so re-validate before ever displaying it.
if(!regex.test(term))
{
    window.location.href = "index.html";
}
else
{
    result.textContent = "Showing results for: " + term;
}

document.getElementById("homeButton").addEventListener("click", function(){
    window.location.href = "index.html";
});
