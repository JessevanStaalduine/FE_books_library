/* ==========================
GLOBALE HELPERS
========================== */

const params = new URLSearchParams(window.location.search);

/* ==========================
   DASHBOARD
========================== */

const booksGrid = document.getElementById("booksGrid");

if (booksGrid) {
  const search = (params.get("search") || "").toLowerCase().trim();

  const filteredBooks = search
    ? demoBooks.filter(
        (book) =>
          book.title.toLowerCase().includes(search) ||
          book.author.toLowerCase().includes(search),
      )
    : demoBooks;

  const empty = document.getElementById("emptyState");

  booksGrid.innerHTML = "";

  if (filteredBooks.length > 0) {
    filteredBooks.forEach((book) => {
      const card = document.createElement("div");

      card.className = "book-card glow-border glow-medium glow-metal";

      card.dataset.href = `book.html?id=${book.id}`;

      card.innerHTML = `
        <h3 class="book-title">
          ${book.title}
        </h3>

        <p class="book-meta">
          Auteur: ${book.author}
        </p>

        <p class="book-meta">
          Gelezen op: ${book.read_date}
        </p>
      `;

      card.addEventListener("click", () => {
        window.location.href = card.dataset.href;
      });

      booksGrid.appendChild(card);
    });
  } else if (empty) {
    empty.style.display = "block";
  }

  /* USER MENU */

  const menu = document.querySelector(".user-menu");

  const button = document.querySelector(".user-menu-btn");

  if (menu && button) {
    button.addEventListener("click", () => {
      menu.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target)) {
        menu.classList.remove("active");
      }
    });
  }
}

/* ==========================
   BOOK DETAILS
========================== */

const bookCard = document.getElementById("bookCard");

if (bookCard) {
  const id = Number(params.get("id"));

  const book = demoBooks.find((b) => b.id === id);

  if (!book) {
    bookCard.innerHTML = `
      <p class="empty-state">

        Boek niet gevonden.

      </p>
    `;
  } else {
    bookCard.innerHTML = `

      <div class="book-header">

        <h1 class="book-title">

          ${book.title}

        </h1>

        <a
          class="btn-link edit-link"
          href="edit-book.html?id=${book.id}">

          Bewerken

        </a>

      </div>

      <p class="book-meta">

        <strong>Auteur:</strong>

        ${book.author}

      </p>

      <p class="book-meta">

        <strong>Gelezen op:</strong>

        ${book.read_date}

      </p>

      <p class="book-meta">

        <strong>Notities:</strong>

        <br>

        ${book.notes}

      </p>

    `;
  }
}

/* ==========================
   EDIT BOOK
========================== */

const editForm = document.getElementById("editForm");

if (editForm) {
  const id = Number(params.get("id"));

  const book = demoBooks.find((b) => b.id === id);

  const message = document.getElementById("editMessage");

  if (!book) {
    message.textContent = "Boek niet gevonden.";

    editForm.style.display = "none";
  } else {
    document.getElementById("bookId").value = book.id;

    document.getElementById("title").value = book.title;

    document.getElementById("author").value = book.author;

    document.getElementById("readDate").value = book.read_date;

    document.getElementById("notes").value = book.notes;
  }

  editForm.addEventListener(
    "submit",

    (e) => {
      e.preventDefault();

      message.textContent = "Demo mode: opslaan is uitgeschakeld.";
    },
  );

  const deleteBtn = document.querySelector(".delete_link");

  if (deleteBtn) {
    deleteBtn.addEventListener(
      "click",

      (e) => {
        e.preventDefault();

        if (confirm("Weet je zeker dat je dit boek wilt verwijderen?")) {
          message.textContent = "Demo mode: verwijderen is uitgeschakeld.";
        }
      },
    );
  }
}

/* ==========================
ADD BOOK
========================== */

const addForm = document.getElementById("addForm");

if (addForm) {
  const addMessage = document.getElementById("addMessage");

  addForm.addEventListener(
    "submit",

    (e) => {
      e.preventDefault();

      addMessage.textContent = "Demo mode: opslaan is uitgeschakeld.";
    },
  );
}

/* ==========================
ACCOUNT
========================== */

const accountForm = document.getElementById("accountForm");

if (accountForm) {
  const accountMessage = document.getElementById("accountMessage");

  accountForm.addEventListener(
    "submit",

    (e) => {
      e.preventDefault();

      accountMessage.textContent =
        "Demo mode: wachtwoord wijzigen is uitgeschakeld.";
    },
  );
}

/* ==========================
LOGIN
========================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener(
    "submit",

    (e) => {
      e.preventDefault();

      window.location.href = "dashboard.html";
    },
  );
}
