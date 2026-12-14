// Select the book form and output area
const form = document.querySelector("#bookForm");
const output = document.querySelector("#output");

// handiling the submitted book form
form.addEventListener("submit", function (event) {
    event.preventDefault();
    output.textContent = "";

    // getting the value inputs from the user
    const image = form.image.value.trim();
    const title = form.title.value.trim();
    const author = form.author.value.trim();
    let series = form.series.value.trim();
    const got_date = form["ownership-date"].value.trim();
    const book_format = form.format.value.trim();
    let tbr = form.tbr.value.trim();
    const description = form.description.value.trim()

    // allows for multiple tags in newBook
    const selectedGenres = Array.from(document.querySelectorAll('input[name="tags"]:checked')).map(checkbox => checkbox.value);

    // ensures that everything is filled out
    if (!image || !title || !author || !selectedGenres.length || !got_date || !book_format || !tbr || !description) {
        output.innerHTML = `
            <h2>Please fill out all fields.</h2>
        `; 
        return;
    }

    // making the tbr strings into values
    if (tbr === "true") {
        tbr = true;
    } 
    else if (tbr === "false") {
        tbr = false;
    }

    // make sure the series will translate to N/A if not applicable
    if (!series) {
        series = "N/A";
    }

    // creates a new book with the users inputs
    const newBook = {
        image: image,
        title: title,
        author: author,
        series: series,
        genre: selectedGenres,
        got_date: got_date,
        book_format: book_format,
        tbr: tbr,
        description: description
    }

    // local storage so it can connect to home.js
    const savedBooks =
    JSON.parse(localStorage.getItem("books")) || [];

    savedBooks.push(newBook);

    localStorage.setItem("books", JSON.stringify(savedBooks));

    // book creation notice
    output.innerHTML = `
    <h2>$~{title} by ${author} has been successfully added!~</h2>
    `;

    form.reset();
});