const bookList = document.querySelector(".books");
const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-button");

const books = [
    {
        image: 'images/splintered.jpg',
        title: "Splintered",
        author: "A. G. Howard",
        series: "The Splintered Series",
        genre: ["Fantasy", "Romance", "Horror", "Fairytale", "Retelling"],
        got_date: "2023/12/25",
        book_format: "Physical",
        tbr: false,
        description: "Welcome to the real Wonderland… Alyssa Gardner hears the whispers of bugs and flowers—precisely the affliction that landed her mother in a mental hospital years before. This family curse stretches back to their ancestor Alice Liddell, the real-life inspiration for Alice’s Adventures in Wonderland. When Alyssa learns that what everyone thought was fiction is based in terrifying reality, she steps into the rabbit hole to a place far darker and more twisted than Lewis Carroll ever let on. Join Alyssa’s own thrilling adventures as she drains an ocean of Alice’s tears, wakes the slumbering tea party, and subdues a vicious bandersnatch in hopes to fix Alice’s mistakes and save her family, her friends, and all of Wonderland."
    },
    {
        image: 'images/cains_jawbone.jpg',
        title: "Cain’s Jawbone",
        author: "Torquemada",
        series: "N/A",
        genre: ["Mystery", "Crime", "Thriller"],
        got_date: "2024/12/25",
        book_format: "Physical",
        tbr: true,
        description: `Six murders. One hundred pages. Millions of possible combinations. But only one is correct. Can you solve Torquemada's murder mystery?

        In 1934, the Observer's cryptic crossword compiler, Edward Powys Mathers (aka Torquemada), released a novel that was simultaneously a murder mystery and the most fiendishly difficult literary puzzle ever written.

        The pages have been printed in an entirely haphazard order, but it is possible - through logic, deduction and intelligent reading - to sort the pages into the only correct order, uncovering six murder victims and their respective murderers. Every page contains clues, and only by piecing together the evidence can the truth be revealed.

        Only four puzzlers have ever successfully completed Cain's Jawbone: do you have what it takes to join their ranks?`
    },
    {
        
        image: 'images/queen_of_blood.jpg',
        title: "The Queen of Blood",
        author: "Sarah Beth Durst",
        series: "The Queens of Renthia Series",
        genre: ["Fantasy", "Romance", "Action", "Adventure"],
        got_date: "2025/10/14",
        book_format: "Physical",
        tbr: true,
        description: `Everything has a spirit: the willow tree with leaves that kiss the pond, the stream that feeds the river, the wind that exhales fresh snow . . .

        But the spirits that reside within this land want to rid it of all humans. One woman stands between these malevolent spirits and the end of humankind: the queen. She alone has the magical power to prevent the spirits from destroying every man, woman, and child. But queens are still just human, and no matter how strong or good, the threat of danger always looms.

        With the position so precarious, young women are chosen to train as heirs. Daleina, a seemingly quiet academy student, is under no illusions as to her claim to the throne, but simply wants to right the wrongs that have befallen the land. Ven, a disgraced champion, has spent his exile secretly fighting against the growing number of spirit attacks. Joining forces, these daring partners embark on a treacherous quest to find the source of the spirits’ restlessness—a journey that will test their courage and trust, and force them to stand against both enemies and friends to save their land . . .  before it’s bathed in blood.`
    }
]
//local storage so it can connect to add.js
const savedBooks =
  JSON.parse(localStorage.getItem("books")) || [];

const allBooks = [...books, ...savedBooks];

function searchBooks(list, query){
	function searchCallback(book) {
        return book.title.toLowerCase().includes(query.toLowerCase()) || 
        book.author.toLowerCase().includes(query.toLowerCase()) || 
        book.series.toLowerCase().includes(query.toLowerCase()) || 
        book.got_date.toLowerCase().includes(query.toLowerCase()) || 
        book.book_format.toLowerCase().includes(query.toLowerCase()) || 
        book.tbr.toString().toLowerCase().includes(query.toLowerCase()) || 
        book.description.toLowerCase().includes(query.toLowerCase()) ||
        book.genre.some(genre => genre.toLowerCase().includes(query.toLowerCase()))
    };
    const filteredList = list.filter(searchCallback);
    return filteredList;
}


function selectBook(book) {
    const genreButtons = book.genre.map(genre => `<button class="book-button">${genre}</button>`).join("");

	return `
		<section class="book-info">
			<img src="${book.image}" alt="${book.title}" class="book-image">

			<section class="book-details">
                <h2 class="book-title">${book.title}</h2>
                <h2 class="book-author">by ${book.author}</h2>
                <h3 class="book-series">Series: ${book.series}</h3>
                <h3 class="book-genre">Tag(s): ${genreButtons}</h3>
                <h4 class="book-got-date">Ownership Date: ${book.got_date} | Format: ${book.book_format} | TBR: ${book.tbr}</h4>
                <p class="book-description">${book.description}</p>
			</section>
        </section>
	`;
}

const randomBook = Math.floor(Math.random() * allBooks.length);
displayBooks([allBooks[randomBook]]);

searchButton.addEventListener("click", () => {
	const query = searchInput.value;
	const results = searchBooks(allBooks, query);

	results.sort((a,b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
	
	displayBooks(results);
});

function displayBooks(list) {
	bookList.innerHTML = "";

	list.forEach(book => {
		bookList.innerHTML += selectBook(book);
	});
}

