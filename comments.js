
// =========================================
// SUPABASE CONFIGURATION
// =========================================

const SUPABASE_URL =
    "https://igoukcptqhtykblbyuvb.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_KiSyzpDn9IRNeGRM-lpb2g_Z8byrPBE";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// =========================================
// ONLINE COMMENT SYSTEM
// =========================================

(() => {

    const get = id => document.getElementById(id);

    const commentForm = get("commentForm");
    const commentList = get("comments");
    const commentCount = get("count");
    const commentStatus = get("commentStatus");

    if (!commentForm || !commentList || !commentCount || !commentStatus) {
        return;
    }


    // Create HTML elements safely

    function el(tag, text, cls) {

        const element = document.createElement(tag);

        element.textContent = text;

        if (cls) {
            element.className = cls;
        }

        return element;

    }


    // =====================================
    // LOAD COMMENTS FROM SUPABASE
    // =====================================

    async function loadComments() {

        const { data, error } = await supabaseClient
            .from("comments")
            .select("*")
            .order("created_at", {
                ascending: false
            });

        if (error) {

            console.error(error);

            commentStatus.textContent =
                "Unable to load comments.";

            return;

        }

        showComments(data);

    }


    // =====================================
    // DISPLAY COMMENTS
    // =====================================

    function showComments(comments) {

        commentCount.textContent = comments.length;

        commentList.replaceChildren();

        comments.forEach(comment => {

            const card = el("div", "", "comment");

            if (comment.photo_url) {

                const image = document.createElement("img");

                image.src = comment.photo_url;

                image.alt = "Profile photo";

                card.append(image);

            }

            const date = new Date(
                comment.created_at
            ).toLocaleString("en-MY", {
                timeZone: "Asia/Kuala_Lumpur"
            });

            card.append(

                el("strong", comment.name),

                el("p", comment.comment),

                el("small", date)

            );

            commentList.append(card);

        });

    }


    // =====================================
    // SUBMIT NEW COMMENT
    // =====================================

    commentForm.onsubmit = async event => {

        event.preventDefault();

        const name = get("visitor").value.trim();

        const comment = get("comment").value.trim();

        const avatar = get("avatar");

        const submitButton = commentForm.querySelector(
            'button[type="submit"], button:not([type])'
        );


        // Validate input

        if (!name || !comment) {

            commentStatus.textContent =
                "Please complete all required fields.";

            return;

        }

        if (name.length > 80 || comment.length > 2000) {

            commentStatus.textContent =
                "Your name or comment is too long.";

            return;

        }


        // Photo uploads require additional setup

        if (avatar && avatar.files.length > 0) {

            commentStatus.textContent =
                "Photo uploads are not enabled yet. Please remove the photo.";

            return;

        }


        // Prevent duplicate submission

        if (submitButton) {
            submitButton.disabled = true;
        }

        commentStatus.textContent =
            "Posting your comment...";


        try {

            const { error } = await supabaseClient
                .from("comments")
                .insert({

                    name: name,

                    comment: comment,

                    photo_url: null

                });

            if (error) {
                throw error;
            }

            commentForm.reset();

            await loadComments();

            commentStatus.textContent =
                "Your comment has been posted successfully!";

        } catch (error) {

            console.error(error);

            commentStatus.textContent =
                "Unable to post comment. Please try again.";

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

        }

    };


    // =====================================
    // REAL-TIME COMMENT UPDATES
    // =====================================

    supabaseClient
        .channel("portfolio-comments")
        .on(

            "postgres_changes",

            {
                event: "*",
                schema: "public",
                table: "comments"
            },

            () => {

                loadComments();

            }

        )
        .subscribe(status => {

            if (status === "SUBSCRIBED") {
                loadComments();
            }

        });


    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = get("contactForm");

    if (contactForm) {

        contactForm.onsubmit = event => {

            event.preventDefault();

            try {

                localStorage.setItem(

                    "syafaad-message",

                    JSON.stringify({

                        name: get("name").value,

                        email: get("email").value,

                        message: get("message").value

                    })

                );

                get("contactStatus").textContent =
                    "Draft saved locally. No email was sent.";

            } catch (error) {

                get("contactStatus").textContent =
                    "Unable to save message.";

            }

        };

    }


    // =====================================
    // INITIALIZE
    // =====================================

    loadComments();

})();
