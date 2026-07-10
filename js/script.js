function loadComments() {

    const commentList = document.getElementById("comment-list");

    if (!commentList) return;

    const page = window.location.pathname;

    const comments =
        JSON.parse(localStorage.getItem(page)) || [];

    commentList.innerHTML = "";

    comments.forEach(comment => {

        commentList.innerHTML += `
            <div class="comment">
                <strong>${comment.name}</strong>
                <p>${comment.text}</p>
            </div>
        `;

    });

}

function addComment() {

    const name =
        document.getElementById("name").value.trim();

    const text =
        document.getElementById("comment").value.trim();

    if (name === "" || text === "") {

        alert("Please fill in both fields.");

        return;

    }

    const page = window.location.pathname;

    const comments =
        JSON.parse(localStorage.getItem(page)) || [];

    comments.push({

        name: name,
        text: text

    });

    localStorage.setItem(page, JSON.stringify(comments));

    document.getElementById("name").value = "";

    document.getElementById("comment").value = "";

    loadComments();

}

window.onload = loadComments;