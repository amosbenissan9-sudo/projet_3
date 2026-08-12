/* =========================================================
   ÉLÉMENTS
========================================================= */

const heartButton =
    document.getElementById("heartButton");

const introScreen =
    document.getElementById("introScreen");

const cardsScreen =
    document.getElementById("cardsScreen");

const resultScreen =
    document.getElementById("resultScreen");

const cardStack =
    document.getElementById("cardStack");

const cardHint =
    document.getElementById("cardHint");

const question =
    document.getElementById("question");

const yesButton =
    document.getElementById("yesButton");

const noButton =
    document.getElementById("noButton");

const yesResult =
    document.getElementById("yesResult");

const noResult =
    document.getElementById("noResult");

const petalsContainer =
    document.getElementById("petals");


/* =========================================================
   CONTENU DES CARTES
========================================================= */

const cardsData = [

    {
        number: "01",

        title: "Depuis quelque temps...",

        text:
            "il y a quelqu'un qui occupe un peu trop mes pensées."
    },


    {
        number: "02",

        title: "Et puis toi...",

        text:
            "ta façon d'être, nos discussions et tous ces petits moments ont commencé à compter pour moi."
    },


    {
        number: "03",

        title: "J'ai essayé de garder ça pour moi...",

        text:
            "mais franchement, ça devenait difficile de faire comme si de rien n'était."
    },


    {
        number: "04",

        title: "Alors voilà...",

        text:
            "je vais simplement être honnête avec toi."
    },


    {
        number: "05",

        title: "Je t'aime bien.",

        text:
            "Vraiment. Et j'avais envie de savoir si, peut-être, c'était réciproque."
    }

];


/* =========================================================
   CRÉATION DES PÉTALES
========================================================= */

function createPetals() {

    const amount = 28;


    for (let i = 0; i < amount; i++) {

        const petal =
            document.createElement("div");

        petal.classList.add("petal");


        /* Position horizontale */

        petal.style.left =
            Math.random() * 100 + "%";


        /* Taille */

        const size =
            8 + Math.random() * 9;

        petal.style.width =
            size + "px";

        petal.style.height =
            size * 1.35 + "px";


        /* Vitesse */

        petal.style.animationDuration =
            7 + Math.random() * 9 + "s";


        /* Départ aléatoire */

        petal.style.animationDelay =
            -(Math.random() * 12) + "s";


        /* Opacité */

        petal.style.opacity =
            0.30 + Math.random() * 0.45;


        petalsContainer.appendChild(petal);

    }

}


createPetals();


/* =========================================================
   OUVERTURE
========================================================= */

heartButton.addEventListener("click", () => {

    heartButton.classList.add("opening");


    setTimeout(() => {

        introScreen.classList.add("hidden");

        cardsScreen.classList.remove("hidden");

        createCards();

    }, 550);

});


/* =========================================================
   CRÉATION DES CARTES
========================================================= */

function createCards() {

    cardStack.innerHTML = "";


    cardsData.forEach((data) => {

        const card =
            document.createElement("article");


        card.classList.add("card");


        card.innerHTML = `

            <div class="card-content">

                <div class="card-number">
                    ${data.number}
                </div>


                <div class="card-title">
                    ${data.title}
                </div>


                <div class="card-text">
                    ${data.text}
                </div>


                <div class="card-heart">
                    ♡
                </div>

            </div>

        `;


        cardStack.appendChild(card);


        addLiquidGlassEffect(card);

    });


    arrangeCards();

    activateTopCard();

}


/* =========================================================
   POSITIONNEMENT DE LA PILE
========================================================= */

function arrangeCards() {

    const cards =
        [...cardStack.querySelectorAll(".card")];

    const total =
        cards.length;


    cards.forEach((card, index) => {

        const depth =
            total - index - 1;


        card.style.zIndex =
            index + 1;


        /*
         * Les cartes derrière sont
         * légèrement décalées.
         */

        const x =
            depth * 6;

        const y =
            depth * -8;

        const rotation =
            depth * -2.5;


        card.style.transform = `

            translate3d(
                ${x}px,
                ${y}px,
                ${-depth * 8}px
            )

            rotate(${rotation}deg)

            scale(${1 - depth * 0.018})

        `;


        /*
         * On ne montre pas trop les cartes
         * du fond.
         */

        card.style.opacity =
            depth > 4
                ? "0"
                : "1";

    });

}


/* =========================================================
   LIQUID GLASS + SOURIS
========================================================= */

function addLiquidGlassEffect(card) {

    const content =
        card.querySelector(".card-content");


    card.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;


            /*
             * Position de la lumière.
             */

            const mouseX =
                (x / rect.width) * 100;

            const mouseY =
                (y / rect.height) * 100;


            card.style.setProperty(
                "--mouse-x",
                `${mouseX}%`
            );


            card.style.setProperty(
                "--mouse-y",
                `${mouseY}%`
            );


            /*
             * Inclinaison légère.
             */

            const rotateX =
                ((y / rect.height) - 0.5) * -5;

            const rotateY =
                ((x / rect.width) - 0.5) * 5;


            /*
             * On incline uniquement
             * le contenu.
             *
             * La pile reste intacte.
             */

            content.style.transform = `

                perspective(1000px)

                rotateX(${rotateX}deg)

                rotateY(${rotateY}deg)

                translateZ(12px)

            `;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            content.style.transform = `

                perspective(1000px)

                rotateX(0deg)

                rotateY(0deg)

                translateZ(0)

            `;

        }
    );

}


/* =========================================================
   CARTE DU DESSUS
========================================================= */

function activateTopCard() {

    const cards =
        cardStack.querySelectorAll(".card");


    if (cards.length === 0) {
        return;
    }


    const topCard =
        cards[cards.length - 1];


    topCard.onclick =
        nextCard;

}


/* =========================================================
   CARTE SUIVANTE
========================================================= */

function nextCard() {

    const cards =
        cardStack.querySelectorAll(".card");


    if (cards.length === 0) {
        return;
    }


    const topCard =
        cards[cards.length - 1];


    topCard.onclick = null;


    /*
     * Animation de sortie.
     */

    topCard.classList.add("exit");


    setTimeout(() => {

        topCard.remove();


        /*
         * Il reste des cartes.
         */

        if (cardStack.children.length > 0) {

            arrangeCards();

            activateTopCard();

        }


        /*
         * Plus aucune carte.
         */

        else {

            cardHint.style.opacity = "0";


            setTimeout(() => {

                question.classList.add("visible");

            }, 250);

        }

    }, 600);

}


/* =========================================================
   RÉPONSE
========================================================= */

function answer(choice) {

    /*
     * On cache les cartes.
     */

    cardsScreen.classList.add("hidden");


    setTimeout(() => {

        resultScreen.classList.remove("hidden");


        /*
         * OUI
         */

        if (choice === "yes") {

            yesResult.classList.add("active");

            noResult.classList.remove("active");

        }


        /*
         * NON
         */

        else {

            noResult.classList.add("active");

            yesResult.classList.remove("active");

        }

    }, 350);

}


/* =========================================================
   BOUTON OUI
========================================================= */

yesButton.addEventListener(
    "click",
    () => {

        answer("yes");

    }
);


/* =========================================================
   BOUTON NON
========================================================= */

noButton.addEventListener(
    "click",
    () => {

        answer("no");

    }
);