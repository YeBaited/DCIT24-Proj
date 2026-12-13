let PostButton = document.getElementById("PostButton")
let ContentInput = document.getElementById("ContentInput")

let CardComponent = document.getElementById("CardComponent")
let PostArea = document.getElementById("PostArea");

async function FetchAccount() {
    const Response = await fetch("Server/fetchAccount.php", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
    })

    const Data = await Response.json();
    
    if (Data.status != "found") {
        return
    }

    PostButton.disabled = false
    PostButton.innerText = "Post as " + Data["name"]
}

async function MakePost() {
    if (PostArea === "") {
        window.alert("You have nothing to post about??")
        console.log("nothing to post")
        return;
    }

    const Response = await fetch("Server/makePost.php", {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            ['content'] : ContentInput.value,
            ['gif_id'] : 1
        })
    })

    const Data = await Response.json() ;

    if (Data.status != "success") {
        window.alert("A problem occured during the posting process!")
        return;
    }

    FetchPost()
}

async function InterestedPost(id) {
    console.log("Liking for id: " + id);
    const Response = await fetch("Server/updateLike.php", {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            ['id'] : id,
        })
    });

    const Data = await Response.json();
    console.log(Data);
    FetchPost();
};

async function FetchPost() {
    console.log("Fetching post!")
    const Response = await fetch("Server/fetchPost.php", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
    })

    const Data = await Response.json();
    
    if (Data.status != "success") {
        return
    }

    const Posts = Data.posts
    const AllCloned = PostArea.querySelectorAll(".cloned_card")
    
    console.log(AllCloned)
    if (AllCloned) {
        AllCloned.forEach(Card => {
            Card.remove();
        });
    }


    Posts.forEach(Post => {
        const Cloned = CardComponent.cloneNode(true);
        Cloned.id = null;
        Cloned.classList.remove("hidden");
        Cloned.classList.add("cloned_card")
        Cloned.querySelector('.content').innerText = Post["content"];
        Cloned.querySelector('.username').innerText = Post["username"] + " - " + Post["timestamp"];
        Cloned.querySelector('.interestedButton').innerText = "Interested: " + Post["interested"];

        Cloned.querySelector('.interestedButton').addEventListener("click", () => {
           InterestedPost(Post["id"])
        })
        PostArea.appendChild(Cloned);
    });
    
}



PostButton.disabled = true
PostButton.innerText = "Create an account first!"

FetchAccount()
FetchPost()

