import { animate, stagger } from 'https://esm.sh/animejs';

const Gif = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExajJjemR5MWFzMTAwNzVlMGE4dm15dmQzb2o4ZDNsa3UyNnRxd2lkcyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/NcrhM3USM6TABpus85/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3JtMnJ4dXltcGdrNXFndGdsYXdjM2RtbmhjYnp3M3duZHVldW41ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/xLboopk72jUYhpnxaD/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdG8zanhtaHVwa2VjM2ozdWlwZHQweXVkY3IzeWo4eDFxajNvcmNiOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/15UbO1LY4O2Fxw8gnI/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWV1eXhseHdqaGZ6ZXZ6cm5iOHdldTVsNW9hZ2pneGF4bWt3a3V3cCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Qw1wF6hnNRYixpdgmH/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dXZzbGJ1Y25qZjhna3d4aHR6dG14NWxuaDZkdGF1NXRqdHJidHdnNyZlcD12MV9naWZzX3RyZW5kaW5nJmN0PWc/WF7boIogNoMYfyEMfJ/giphy.gif"
]

const MainTitle = document.querySelector("#MainTitle")
const PostContainer = document.querySelector("#PostContainer")
const CommentPanel = document.querySelector("#CommentPanel")
const CommentList = document.querySelector("#CommentList")
const CommentPostLabel = document.querySelector("#CommentPostLabel")
const CommentForm = document.querySelector("#CommentForm")
const CommentInput = document.querySelector("#CommentInput")
const CommentsByPost = new Map()

const GifSelector = document.getElementById("GifSelector")
let PostButton = document.getElementById("PostButton")
let ContentInput = document.getElementById("ContentInput")

let CardComponent = document.getElementById("CardComponent")
let PostArea = document.getElementById("PostArea");

let FirstFetch = true;
let AdmirerRevealed = []
let RenderedPost = []
let CurrentUsername = null

function GetPostComments(postId) {
    if (!CommentsByPost.has(postId)) {
        CommentsByPost.set(postId, [
            { username: "Avery", text: "This made me smile." },
            { username: "Jordan", text: "Wishing you the best!" }
        ])
    }

    return CommentsByPost.get(postId)
}

function RenderComments(postId) {
    CommentList.replaceChildren()

    const Comments = CommentsByPost.get(String(postId)) || []

    if (Comments.length === 0) {
        const EmptyMessage = document.createElement("p")
        EmptyMessage.className = "text-sm italic text-pink-500"
        EmptyMessage.textContent = "No comments yet."
        CommentList.appendChild(EmptyMessage)
    }

    Comments.forEach(({ username, content }) => {
        const Comment = document.createElement("article")
        const Author = document.createElement("p")
        const Message = document.createElement("p")

        Comment.className = "rounded-xl border border-pink-200 bg-white p-3"
        Author.className = "text-sm font-semibold text-pink-700"
        Author.textContent = username
        Message.className = "mt-1 break-words text-pink-800"
        Message.textContent = content
        Comment.append(Author, Message)
        CommentList.appendChild(Comment)
    })

    const CommentButton = document.querySelector(`#Post_${postId} .commentButton`)
    if (CommentButton) CommentButton.textContent = `💬: ${Comments.length}`
}

function SetCommentNotice(message) {
    const Notice = document.createElement("p")
    Notice.className = "text-sm text-pink-600"
    Notice.textContent = message
    CommentList.replaceChildren(Notice)
}

async function LoadComments(postId) {
    try {
        const Response = await fetch("Server/fetchComments.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ post_id: postId })
        })
        const Data = await Response.json()

        if (!Response.ok || Data.status !== "success") {
            throw new Error(Data.message || "Could not load comments.")
        }

        CommentsByPost.set(String(postId), Data.comments)
        if (CommentPanel.dataset.postId === String(postId)) RenderComments(postId)
    } catch (Error) {
        if (CommentPanel.dataset.postId === String(postId)) {
            SetCommentNotice("Could not load comments. Please try again.")
        }
        console.error("Could not load comments:", Error)
    }
}

function OpenComments(postId, username) {
    CommentPanel.dataset.postId = postId
    CommentPostLabel.textContent = `On ${username}'s post`
    SetCommentNotice("Loading comments...")
    CommentPanel.classList.remove("hidden")
    CommentPanel.setAttribute("aria-hidden", "false")
    LoadComments(postId)
    CommentInput.focus()
}

function CloseComments() {
    CommentPanel.classList.add("hidden")
    CommentPanel.setAttribute("aria-hidden", "true")
}

function HeartEffect() {
    const PointerFollower = document.getElementById("PointerFollower");
    const Hearts = ["❤️", "💗", "💕", "💖"];
    let PointerX = 0;
    let PointerY = 0;
    let FollowerX = 0;
    let FollowerY = 0;
    let FrameRequested = false;
    let HasPointerPosition = false;

    function MoveFollower() {
        FollowerX += (PointerX - FollowerX) * 0.22;
        FollowerY += (PointerY - FollowerY) * 0.22;
        PointerFollower.style.transform = `translate3d(${FollowerX}px, ${FollowerY}px, 0)`;

        if (Math.abs(PointerX - FollowerX) > 0.5 || Math.abs(PointerY - FollowerY) > 0.5) {
            requestAnimationFrame(MoveFollower);
        } else {
            FrameRequested = false;
        }
    }

    window.addEventListener("pointermove", (Event) => {
        if (Event.pointerType === "touch") return;

        PointerX = Event.clientX;
        PointerY = Event.clientY;
        if (!HasPointerPosition) {
            FollowerX = PointerX;
            FollowerY = PointerY;
            HasPointerPosition = true;
        }
        PointerFollower.classList.add("is-visible");

        if (!FrameRequested) {
            FrameRequested = true;
            requestAnimationFrame(MoveFollower);
        }
    });

    window.addEventListener("pointerdown", (Event) => {
        if (Event.button !== 0 || (Event.pointerType !== "mouse" && Event.pointerType !== "pen")) return;

        for (let Index = 0; Index < 7; Index++) {
            const Heart = document.createElement("span");
            const Angle = (Math.PI * 2 * Index) / 7 + Math.random() * 0.35;
            const Distance = 35 + Math.random() * 35;
            Heart.className = "click-heart";
            Heart.textContent = Hearts[Math.floor(Math.random() * Hearts.length)];
            Heart.setAttribute("aria-hidden", "true");
            Heart.style.setProperty("--heart-x", `${Math.cos(Angle) * Distance}px`);
            Heart.style.setProperty("--heart-y", `${Math.sin(Angle) * Distance}px`);
            Heart.style.left = `${Event.clientX}px`;
            Heart.style.top = `${Event.clientY}px`;
            document.body.appendChild(Heart);
            Heart.addEventListener("animationend", () => Heart.remove(), { once: true });
        }
    });
}

function PopReactionHearts(Button) {
    let IsAnimating = true;
    const Heart = document.createElement("span");
    const MainHeart = document.createElement("span");
    const Fragments = [
        { icon: "💗", x: "-30px", y: "-34px" },
        { icon: "💕", x: "30px", y: "-34px" },
        { icon: "💖", x: "-24px", y: "-78px" },
        { icon: "❤️", x: "24px", y: "-78px" }
    ];

    Heart.className = "reaction-heart";
    Heart.setAttribute("aria-hidden", "true");

    function FollowButton() {
        if (!IsAnimating) return;

        const Bounds = Button.getBoundingClientRect();
        Heart.style.left = `${Bounds.left + Bounds.width / 2}px`;
        Heart.style.top = `${Bounds.top + Bounds.height / 2}px`;
        requestAnimationFrame(FollowButton);
    }

    MainHeart.className = "reaction-heart-main";
    MainHeart.textContent = "❤️";
    Heart.appendChild(MainHeart);

    Fragments.forEach(({ icon, x, y }) => {
        const Fragment = document.createElement("span");
        Fragment.className = "reaction-heart-fragment";
        Fragment.textContent = icon;
        Fragment.style.setProperty("--burst-x", x);
        Fragment.style.setProperty("--burst-y", y);
        Heart.appendChild(Fragment);
    });

    document.body.appendChild(Heart);
    requestAnimationFrame(FollowButton);
    MainHeart.addEventListener("animationend", () => {
        IsAnimating = false;
        Heart.remove();
    }, { once: true });
}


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

    CurrentUsername = Data.name
    PostButton.disabled = false
    PostButton.innerText = "Post as " + Data["name"]
}

async function MakePost() {
    if (ContentInput.value === "") {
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
            ['gif_id'] : GifSelector.selectedIndex
        })
    })

    const Data = await Response.json() ;

    if (Data.status != "success") {
        window.alert("A problem occured during the posting process!")
        return;
    }

    await FetchPost()

    return true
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

    if (Data.status == "success") {
        FetchPost();
    }

    // RecheckViewedAdmirer()
    FetchTopLiker(id)

    return true
};

async function DeletePost(id) {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;

    const Response = await fetch("Server/deletePost.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id })
    });

    const Data = await Response.json();
    if (Data.status !== "success") {
        window.alert(Data.reason || "Could not delete this post.");
        return;
    }

    document.getElementById(`Post_${id}`)?.remove();
}

async function FetchTopLiker(id) {
    const AdmirerText = document.querySelectorAll(`#Post_${id} .admirer_text`)
    const InterestedButton = document.querySelector(`#Post_${id} button`)

    const Response = await fetch("Server/fetchAdmirer.php", {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            ['id'] : id,
        })
    });

    const Data = await Response.json();

    InterestedButton.innerText = `❤️: ${Data.interested_count}`

    if (Data.like_data.length == 0) {
        console.log("Length is 0")
        AdmirerText[0].innerText = "No one 💔"
        AdmirerText[0].classList.remove("hidden")
    }

    for (let i = 0; i < Data.like_data.length; i++) {
        const Like = Data.like_data[i].TotalLike

        console.log("Username: " + Data.like_data[i])
        AdmirerText[i].innerText = Data.like_data[i].username + `(${Like})`
        AdmirerText[i].classList.remove("hidden")
    }

    if (AdmirerRevealed.includes(id)) return;
    animate(AdmirerText, {
        opacity: {from: 0, to: 1}
    })

    AdmirerRevealed.push(id)
}

async function RecheckViewedAdmirer() {
    AdmirerRevealed.forEach(PostId => {
        FetchTopLiker(PostId)
    });
}


async function FetchPost() {
    const Response = await fetch("server/fetchPost.php", {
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
    let Allcloned = []

    Posts.forEach(Post => {
        if (RenderedPost.includes(Post["id"])) return
        RenderedPost.push(Post["id"])

        const Cloned = CardComponent.cloneNode(true);
        const Image = Cloned.querySelector("img");

        Image.src = Gif[Post["gif_id"]]

        Cloned.id = `Post_${Post["id"]}`;
        Cloned.classList.remove("hidden");
        Cloned.classList.add("cloned_card")
        Cloned.querySelector('.content').innerText = Post["content"];
        Cloned.querySelector('.username').innerText = Post["username"] + " - " + Post["timestamp"];
        Cloned.querySelector('.interestedButton').innerText = "❤️: " + Post["interested"];

        const CommentButton = Cloned.querySelector(".commentButton")
        CommentButton.textContent = `💬: ${Post["comment_count"] || 0}`
        CommentButton.addEventListener("click", () => {
            OpenComments(Post["id"], Post["username"])
        })

        const DeleteButton = Cloned.querySelector('.deleteButton');
        if (Post["username"] === CurrentUsername) {
            DeleteButton.classList.remove("hidden");
            DeleteButton.addEventListener("click", async () => {
                DeleteButton.disabled = true;
                try {
                    await DeletePost(Post["id"]);
                } catch (error) {
                    window.alert("Could not reach the server to delete this post.");
                } finally {
                    DeleteButton.disabled = false;
                }
            });
        }

        const InterestedButton = Cloned.querySelector('.interestedButton');
        let IsReacting = false;
        InterestedButton.addEventListener("click", async () => {
            if (IsReacting) return;

            IsReacting = true;
            InterestedButton.disabled = true;
            PopReactionHearts(InterestedButton);
            window.setTimeout(() => {
                IsReacting = false;
                InterestedButton.disabled = false;
            }, 2000);

            animate(InterestedButton, {
                opacity: {from: 0.5, to: 1},
                loop: 2,
                alternate: true,
                duration: 200
            })

            await InterestedPost(Post["id"])

            // LoadingAnimation.cancel()
        })

        Cloned.addEventListener('mouseenter', () => {
            FetchTopLiker(Post["id"])
        })

        Allcloned.push(Cloned)

        if (FirstFetch) {
            PostArea.appendChild(Cloned)
            return
        }

        PostArea.prepend(Cloned)
    });

    console.log(Allcloned)
    animate(Allcloned, {
        opacity: {from: 0},
        duration: 200,
        delay: stagger(100)
    })

    FirstFetch = false
}

document.querySelector("#CloseComments").addEventListener("click", CloseComments)

CommentForm.addEventListener("submit", async (Event) => {
    Event.preventDefault()
    const Text = CommentInput.value.trim()
    const PostId = CommentPanel.dataset.postId
    if (!Text || !PostId) return

    const SubmitButton = CommentForm.querySelector("button[type='submit']")
    SubmitButton.disabled = true

    try {
        const Response = await fetch("Server/makeComment.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ post_id: PostId, content: Text })
        })
        const Data = await Response.json()

        if (!Response.ok || Data.status !== "success") {
            throw new Error(Data.message || "Could not save your comment.")
        }

        const Comments = CommentsByPost.get(String(PostId)) || []
        Comments.push(Data.comment)
        CommentsByPost.set(String(PostId), Comments)
        CommentInput.value = ""
        RenderComments(PostId)
    } catch (Error) {
        SetCommentNotice(Error.message || "Could not save your comment. Please try again.")
    } finally {
        SubmitButton.disabled = false
    }
})

document.addEventListener("keydown", (Event) => {
    if (Event.key === "Escape" && !CommentPanel.classList.contains("hidden")) CloseComments()
})

function intro(){
    animate(PostButton, {
        y : {from: -20, to: 0},
        opacity : {from: 0, to: 1},
        duration: 160,
        ease: 'outQuad'
    })

    animate(MainTitle, {
        scale: 0.9,
        loop: true,
        alternate: true
    })

    ContentInput.addEventListener("input", () => {
        animate(PostContainer, {
            rotate: {from: 0, to: 1},
            duration: 100,
            alternate: true,
            loop: 1,
        })
    })
}

PostButton.disabled = true
PostButton.innerText = "Create an account first!"

PostButton.addEventListener('click', async () => {

    const WaitingAnimation = animate(PostButton, {
        opacity: {from: 1, to: 0.5},
        alternate: true,
        durating: 120,
        reverse: true,
        loop: 4
    })

    await MakePost()

})

intro()
HeartEffect()

FetchAccount()
    .catch(error => console.error("Could not load account data:", error))
    .finally(() => {
        FetchPost().catch(error => console.error("Could not load posts:", error))
    })
