 document.getElementById('jokeBtn').addEventListener('click', getJoke);

    async function getJoke() {
      const jokeDiv = document.getElementById('joke');
      jokeDiv.textContent = "Loading joke... 😂";

      try {
        const res = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await res.json();

        jokeDiv.innerHTML = `<strong>${data.setup}</strong><br>${data.punchline}`;
      } catch (error) {
        jokeDiv.textContent = "Oops! Couldn't fetch a joke 😅";
        console.error(error);
      }
    }