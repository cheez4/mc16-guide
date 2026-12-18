
(function () {

    const branding = {

        name: "SHADOW WARRIORS",

        author: "HowieDew of MC16",

        tagline:
            "Play Smarter. Grow Faster. Become Stronger Together.",

        community:
            "A growing community resource for all Shadow Warriors members.",

        feedback:
            "If you notice any incorrect or outdated information, please DM HowieDew of MC16 so it can be corrected as soon as possible.",

        contributions:
            "If you have knowledge, strategies, tips or research you would like to contribute, please reach out. All contributions are welcome and appreciated!"

    };

    document.querySelectorAll(".logo").forEach(element => {

        element.textContent = branding.name;
        element.classList.add("notranslate");
        element.style.fontSize = "clamp(28px, 6vw, 52px)";

    });

    document.querySelectorAll(".footer-logo").forEach(element => {

        element.textContent = branding.name + " ⚔️";
        element.classList.add("notranslate");

    });

    const header = document.querySelector("header");

    if (header && !document.getElementById("community-credit")) {

        const credit = document.createElement("div");

        credit.id = "community-credit";

        credit.innerHTML = `
            <div style="
                border-top: 1px solid #b99a55;
                margin: 25px auto 0;
                padding: 20px 10px 0;
                max-width: 750px;
                line-height: 1.7;
            ">

                <p style="
                    color: #f4d58d;
                    font-size: 17px;
                    font-weight: bold;
                ">
                    Brought to you by
                    <span class="notranslate">
                        ${branding.author}
                    </span>
                </p>

                <p style="color:#aab8ca;font-size:14px;">
                    ${branding.community}
                </p>

                <p style="color:#e2e8f0;font-size:14px;">
                    ${branding.feedback}
                </p>

                <p style="color:#e2e8f0;font-size:14px;">
                    ${branding.contributions}
                </p>

            </div>
        `;

        header.appendChild(credit);

    }

    document.title = document.title.replace(
        /^MC16\b/,
        "Shadow Warriors"
    );

})();
