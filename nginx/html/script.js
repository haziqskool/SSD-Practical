const form = document.getElementById("searchForm");
const searchInput = document.getElementById("search");
const message = document.getElementById("message");

/*
  Allow only:

  letters
  numbers
  spaces
  underscore
  hyphen

  1-50 characters
*/

const regex = /^[A-Za-z0-9 _-]{1,50}$/;

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const search = searchInput.value.trim();

    if(!regex.test(search))
    {
        searchInput.value = "";
        message.textContent = "Invalid search term.";
        return;
    }

    const response = await fetch("/api/search",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            search
        })

    });

    const result = await response.json();

    if(!response.ok)
    {
        searchInput.value = "";
        message.textContent = result.message;
        return;
    }

    window.location.href = "results.html?term=" + encodeURIComponent(search);

});
