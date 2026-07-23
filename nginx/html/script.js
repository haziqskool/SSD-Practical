const form = document.getElementById("searchForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const search = document.getElementById("search").value.trim();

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

    if(!regex.test(search))
    {
        document.getElementById("message").innerHTML =
        "Invalid search term.";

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

    document.getElementById("message").innerHTML =
        result.message;

});