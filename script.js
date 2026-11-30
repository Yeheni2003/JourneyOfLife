/* LOADING TEXT */

const loadingTexts = [
    "Loading Love ❤️",
    "Preparing Memories 💕",
    "Wrapping Surprises 🎁",
    "Almost Ready ✨"
];

let textIndex = 0;
let viewedMemories = [];
let viewedWishes = [];
let viewedLetters = [];
let viewedStars = [];
let viewedEvaluations = [];
let viewedPhotos = [];
let specialLetterUnlocked = false;
let finalMemoryShown = false;
let specialWishUnlocked = false;
let secretPhotoUnlocked = false;

const startDate =
new Date("2026-02-28");

setInterval(()=>{

    const counter =
    document.getElementById(
    "love-counter"
    );

    if(counter){

        const today =
        new Date();

        const diff =
        Math.floor(
        (today-startDate)
        /(1000*60*60*24)
        );

        counter.innerHTML =
        `${diff} days of making my life happier ❤️`;

    }

},1000);

const loadingText =
document.getElementById("loading-text");

const loadingInterval =
setInterval(() => {

    loadingText.innerHTML =
    loadingTexts[textIndex];

    textIndex++;

    if(textIndex >= loadingTexts.length){
        textIndex = 0;
    }

},1000);

/* LOADING -> PASSWORD */

setTimeout(() => {

    document
    .getElementById("loading-screen")
    .classList.add("hidden");

    document
    .getElementById("password-screen")
    .classList.remove("hidden");

    clearInterval(loadingInterval);

},5000);

/* PASSWORD */

function checkPassword(){

    const password =
    document.getElementById("password").value;

    if(password === "NextLifeHusband"){

        document
        .getElementById("password-screen")
        .classList.add("hidden");

        document
        .getElementById("hero-screen")
        .classList.remove("hidden");

        startTypewriter();

        launchConfetti();

    }

    else{

        document
        .getElementById("error-message")
        .innerText =
        "Wrong Password ❤️";

    }

}

/* TYPEWRITER */

function startTypewriter(){

    const text =
    "Happy Birthday My Next Life Husband ❤️";

    let index = 0;

    document.getElementById("typewriter").innerHTML = "";

    const typing =
    setInterval(() => {

        document
        .getElementById("typewriter")
        .innerHTML += text[index];

        index++;

        if(index >= text.length){

            clearInterval(typing);

        }

    },100);

}

/* HERO -> DASHBOARD */

function showDashboard(){

    document
    .getElementById("hero-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

    const cards =
    document.querySelectorAll(
        ".reveal-card"
    );

    cards.forEach(
        (card,index)=>{

        setTimeout(()=>{

            card.classList.add("show");

        }, index * 400);

    });

}
function showSecretLove(){

    document
    .getElementById("secret-love-popup")
    .classList.add("show");

}

function closeSecretLove(){

    document
    .getElementById("secret-love-popup")
    .classList.remove("show");

}

/* DASHBOARD -> MEMORIES */

function openMemories(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("memories-screen")
    .classList.remove("hidden");

}


/* MEMORIES */

function showMemory(id, element){

    const memoryContent =
    document.getElementById("memory-content");

    const memories = {

        1: `
        <h2>❤️ The Day You Said "I Love You"</h2>
        <p>📅 28 February 2026</p>
        <br>
        <p>
        This was the day everything changed.
        Three little words that turned into my favorite memory.
        <br><br>

        I still remember how it happened - you reacted to one of my three messages with "143" on WhatsApp.

        Such a small reaction, but it carried a meaning that I will never forget.
        <br><br>

        I don't think you realized how much those words meant to me, but from that moment, my world became a little brighter.

        It wasn't just a simple "I love you", it was the beginning of our story.
        <br><br>

        I'll always remember this day with a smile.
        </p>`,

        2: `
        <h2>🐚 The Little Seashell</h2>
        <p>📅 16 March 2026</p>
        <br>
        <p>
        Out of all the gifts you've given me, this tiny seashell is still my favorite.
        <br><br>

        It isn't expensive.
        It isn't fancy.
        <br><br>

        But it carries one of the happiest memories of my life.
        <br><br>

        It's still tucked safely inside my wallet.
        <br><br>

        And the best part?
        <br><br>

        That was also the day of our first kiss.
        </p>`,

        3: `
        <h2>⛪ A Prayer That Meant Everything</h2>
        <br>
        <p>
        You went to Thalawila Church.
        <br><br>

        You knelt down and prayed for me.
        <br><br>

        Knowing someone loves me enough to include me in their prayers is one of the most precious feelings I've ever experienced.
        <br><br>

        That moment spoke directly to my heart.
        </p>`,

        4: `
        <h2>💊 The Medicine Packet</h2>
        <br>
        <p>
        Most people would just buy medicine.
        <br><br>

        But you somehow turned it into a memory.
        <br><br>

        You bought it for my period cramps and even wrote my name in the funniest way(Hena Wisabheeja).
        <br><br>

        I still have that packet because it reminds me that even the smallest acts of love can become unforgettable.
        </p>`,

        5: `
        <h2>🐢 Tiny Tortoises, Big Love</h2>
        <br>
        <p>
        I gave you a matching mini tortoise.
        <br><br>

        It may have been a tiny gift.
        <br><br>

        But I loved the idea that we each had one.
        <br><br>

        A little reminder that wherever we are, there's always something connecting us.
        </p>`,

        6: `
        <h2>📍 Our Little Blue Dots</h2>
        <br>
        <p>
        One of the most meaningful gifts you ever gave me wasn't something you could wrap.
        <br><br>

        You shared your location with me.
        <br><br>

        Somehow, that tiny blue dot makes me feel close to you even when we're apart.
        </p>`,

        7: `
        <h2>🎬 Netflix Nights</h2>
        <br>
        <p>
        You didn't just give me your Netflix password.
        <br><br>

        You created an entire profile just for me — <b>Guest143</b>. ❤️
        <br><br>
        
        It may seem like a small thing to someone else, but to me, it felt special because you made a little place for me in something you enjoyed.
        <br><br>
        
        And it didn't stop there.
        <br><br>

        You've somehow become the person in charge of my entertainment life. 😂
        <br><br>

        Whenever I finish watching something, you're already thinking about what I should watch next.
        <br><br>
        
        You carefully add movies and TV series to my watchlist, and somehow every recommendation feels like it was chosen with me in mind.
        <br><br>

        Sometimes it feels less like Netflix and more like a collection of little suggestions from you.
        <br><br>

        It's such a simple thing, but every time I open that profile and see something new waiting for me, I'm reminded that you're always thinking about me, even in the smallest ways.
        <br><br>
        
        And honestly, I think that's what makes it so special.
        <br><br>

        It's not really about Netflix.
        <br><br>

        It's about you turning ordinary moments into memories I never want to forget. ❤️
        </p>`,

        8: `
        <h2>🎂 My Future Wish ❤️</h2>
        <br>

        <p>
        One day, I gave you a customized cake and a belt for Father's Day.
        <br><br>

        To most people, it might have looked like just a simple gift.
        <br><br>

        But to me, it carried a meaning much deeper than that.
        <br><br>

        It was about celebrating the kind of person you are.
        <br><br>

        The gift was my way of saying that I believe in you and in the beautiful qualities that make you who you are.
        <br><br>

        And if I were ever lucky enough to make one wish for another lifetime, it would be to have you as my husband and to see you being the wonderful father I know you would be to our children.
        <br><br>

        Not because of grand gestures or big promises,
        but because of all the little things you do that make people feel loved, protected, and cared for.
        <br><br>

        That gift wasn't really about Father's Day.
        <br><br>

        It was a small piece of a wish that came straight from my heart. ❤️
        </p>
        `,

        9: `
        <h2>🍽️ The Way You Started Taking Care of Yourself</h2>
        <br>

        <p>
        Before, you weren't always kind to your own health.
        <br><br>

        You would skip meals when work got busy.
        <br><br>

        You wouldn't always take your medicine on time.
        <br><br>

        And sometimes it felt like everyone else's responsibilities came before your own well-being.
        <br><br>

        I remember worrying about you whenever I knew you hadn't eaten or when you ignored taking your medicine.
        <br><br>

        I never wanted to sound demanding or nagging.
        <br><br>

        I just wanted you to know that someone cared.
        <br><br>

        So I kept reminding you in my own way — with love, concern, and a little bit of stubbornness. ❤️
        <br><br>

        And slowly, something changed.
        <br><br>

        You started taking your medicine more regularly.
        <br><br>

        You started eating your meals instead of completely skipping them.
        <br><br>

        Even when work became overwhelming, you'd at least grab a snack so you weren't running on an empty stomach.
        <br><br>

        It might seem like a small thing to other people.
        <br><br>

        But to me, it means a lot.
        <br><br>

        Because every time you choose to look after yourself, it reminds me that my worries were heard and my care mattered.
        <br><br>

        One of my favorite feelings is knowing that I can care for you in the same way you care for me.
        <br><br>

        And honestly, seeing you take better care of yourself has become one of my most precious memories. ❤️
        </p>
        `,
    };

    memoryContent.innerHTML = memories[id];
    element.classList.add("active");

    // Track viewed memories
    if (!viewedMemories.includes(id)) {
        viewedMemories.push(id);
        console.log(viewedMemories.length);
    }

    document.getElementById(
        "memory-progress"
    ).innerText = 
    `Memories Unlocked ❤️ ${viewedMemories.length}/9`;
    

    // Show final popup after all memories viewed
    if (
        viewedMemories.length === 9 &&
        !finalMemoryShown
    ) {

        finalMemoryShown = true;

        setTimeout(() => {

            document
            .getElementById("final-memory-btn")
            .classList.remove("hidden");
      
        }, 1000);
    }
    if (!viewedMemories.includes(id)) {

            viewedMemories.push(id);

    }
    if(viewedMemories.length === 9){

        document.querySelectorAll(
            ".memory-piece"
        ).forEach(piece=>{

            piece.style.boxShadow =
            "0 0 40px hotpink";

        });

}


}


/* BACK BUTTON */

function goBackToDashboard(){

    document
    .getElementById("memories-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}


/* CLOSE FINAL POPUP */

function closePopup(){

    document
    .getElementById("final-popup")
    .classList.remove("show");

}
function showFinalMemory(){
    document
    .getElementById("final-popup")
    .classList.add("show");
}

let currentQuestion = 0;
let quizScore = 0;

const quizQuestions = [

{
question:"💋 When was our first kiss?",
answers:[
"March 14, 2026",
"March 16, 2026",
"March 20, 2026",
"March 18, 2026"
],
correct:1,
message:"The day our little seashell became even more special. ❤️"
},

{
question:"❤️ When did you say 'I love you' to me?",
answers:[
"February 20, 2026",
"March 1, 2026",
"February 28, 2026",
"February 14, 2026"
],
correct:2,
message:"The beginning of our forever. ❤️"
},

{
question:"🐚 What was the first gift you gave me that I still keep in my wallet?",
answers:[
"A ring",
"A flower",
"A seashell",
"A bracelet"
],
correct:2,
message:"You remembered the little seashell ❤️"
},

{
question:"💊 What did you buy for me when I wasn't feeling well?",
answers:[
"Chocolate",
"Flowers",
"Medicine for my period cramps",
"Ice cream"
],
correct:2,
message:"A small act of love ❤️"
},

{
question:"🐢 What matching gift did I give you?",
answers:[
"Teddy bears",
"Mini tortoises",
"Keychains",
"Bracelets"
],
correct:1,
message:"Tiny tortoises, big love ❤️"
},

{
question:"📍 What's one of the most valuable things we've shared?",
answers:[
"Netflix password",
"Photos",
"Wallpapers",
"Our live locations"
],
correct:3,
message:"Those little blue dots ❤️"
},

{
question:"🎬 What did you create for me on Netflix?",
answers:[
"Made me watch only horror movies 👻",
"A movie review",
"My own Netflix List",
"Started charging me a subscription fee 😂"
],
correct:2,
message:"My very own profile ❤️"
},

{
question:"🎂 What Father's Day gift did I give you?",
answers:[
"A wallet",
"Shoes",
"A customized cake and belt",
"A watch"
],
correct:2,
message:"Next Life Daddy ❤️"
},

{
question:"⛪ Where did you go to pray for me?",
answers:[
"Our church",
"Home",
"Thalawila Church",
"A temple"
],
correct:2,
message:"One of my favorite memories ❤️"
},

{
question:"🛏️ What did you write for me on the velvet bed sheet?",
answers:[
"Happy Birthday",
"Good Night",
"I Love You",
"Miss You"
],
correct:2,
message:"Written by hand, easy to wipe away... but never from my heart ❤️"
},

{
question:"🎀 What of mine did you wear on your wrist, just for a few seconds?",
answers:[
"My watch",
"My hair band",
"My bracelet",
"My ring"
],
correct:1,
message:"A few seconds for you. Forever for me. ❤️"
},

{
question:"🎁 What was that 'Teacher's Day' pop-up wallet really?",
answers:[
"Just a Teacher's Day gift",
"A gift from the whole team",
"A random online order",
"A gift from your girlfriend, in disguise 🤫"
],
correct:3,
message:"The intern was just the cover story 😌❤️"
},

{
question:"👔 Who ironed your birthday shirt and pulled the tags off?",
answers:[
"You did",
"Me ❤️",
"Your Ammi",
"The laundry shop"
],
correct:1,
message:"Every crease pressed with love ❤️"
},

{
question:"❤️ One last question... Who loves the other more?",
answers:[
"Me",
"You",
"Both equally",
"Impossible to measure ❤️"
],
correct:3,
message:"Nice try! There isn't a right answer—what matters is that we love each other ❤️"
}

];

function openQuiz(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("quiz-screen")
    .classList.remove("hidden");

    currentQuestion = 0;
    quizScore = 0;

    document
    .getElementById("quiz-box")
    .innerHTML = `<h2 id="question"></h2><div id="answers"></div>`;

    document
    .getElementById("quiz-message")
    .innerHTML = "";

    document
    .getElementById("score-display")
    .innerText = `Score: 0/${quizQuestions.length}`;

    showQuestion();

}

function showQuestion(){

    const q =
    quizQuestions[currentQuestion];

    document
    .getElementById("question")
    .innerHTML = q.question;

    let output = "";

    q.answers.forEach((answer,index)=>{

        output += `
        <button
        class="quiz-option"
        onclick="selectAnswer(${index})">
        ${answer}
        </button>
        `;

    });

    document
    .getElementById("answers")
    .innerHTML = output;

}

function selectAnswer(index){

    const q =
    quizQuestions[currentQuestion];

    document
    .querySelectorAll(".quiz-option")
    .forEach((btn,i)=>{
        btn.disabled = true;
        if(i === q.correct){
            btn.classList.add("correct");
        }
    });

    document
    .getElementById("quiz-message")
    .innerHTML = q.message;

    if(index === q.correct){

        quizScore++;

    }

    document
    .getElementById("score-display")
    .innerText =
    `Score: ${quizScore}/${quizQuestions.length}`;

    setTimeout(()=>{

        currentQuestion++;

        if(
            currentQuestion <
            quizQuestions.length
        ){

            showQuestion();

        }

        else{

            showResults();

        }

    },1500);

}
function showResults(){

    let result = "";

    if(quizScore === quizQuestions.length){

        result = `
        <h2>🏆 PERFECT!!</h2>

        <p>
        You remembered everything!

        I guess I really am unforgettable. ❤️
        </p>

        <br>

        <button onclick="showSecretQuestion()">
        💖 Secret Question
        </button>
        <br></br>
        
        <button onclick="goBackToDashboardFromQuiz()">
        🏠 Back To Dashboard
        </button>

        `;
    }

    else if(quizScore >= quizQuestions.length - 3){

        result = `
        <h2>❤️ Almost Perfect!</h2>

        <p>
        You know us pretty well...

        But I think we need to make more memories together. 😉
        </p>

        <br>

        <button onclick="goBackToDashboardFromQuiz()">
        🏠 Back To Dashboard
        </button>

        `;
    }

    else{

        result = `
        <h2>😂 Someone Needs A Refresher!</h2>

        <p>
        Looks like we'll have to go on more dates to help you remember.
        </p>
        
        <br>

        <button onclick="goBackToDashboardFromQuiz()">
        🏠 Back To Dashboard
        </button>

        `;
    }

    document
    .getElementById("quiz-box")
    .innerHTML = result;

}
function showSecretQuestion(){

    document
    .getElementById("quiz-box")
    .innerHTML = `
    
    <h2>
    ✨ What do you think is my favorite thing about you?
    </h2>

    <textarea
    id="secret-answer"
    rows="5"
    style="width:100%;margin-top:20px;">
    </textarea>

    <br>

    <button onclick="revealAnswer()">
    Submit ❤️
    </button>

    `;
}
function revealAnswer(){

    document
    .getElementById("quiz-box")
    .innerHTML = `

    <h2>💖 My Answer</h2>

    <p>

    My favorite thing about you isn't just one thing.

    <br><br>

    It's the way you make me feel safe,
    cared for and loved.

    <br><br>

    From praying for me,
    remembering little details,
    and turning ordinary moments
    into beautiful memories.

    <br><br>

    That's my favorite thing about you. ❤️

    </p>
    
    <br>

    <button onclick="goBackToDashboardFromQuiz()">
    🏠 Back To Dashboard
    </button>

    `;

}
function goBackToDashboardFromQuiz(){

    document
    .getElementById("quiz-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function openWishTree(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("wish-screen")
    .classList.remove("hidden");

}

function goBackToDashboardFromWish(){

    document
    .getElementById("wish-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function showWish(id){

    const wishes = {

        1:{
            title:"🌱 My Wish For You",
            text:"I wish you happiness that stays with you every day my manika. ❤️"
        },

        2:{
            title:"💊 Take Care Of Yourself",
            text:"I wish you continue taking care of your health and always remember how important you are mage pana. ❤️"
        },

        3:{
            title:"✨ A Wish For Future Memories",
            text:"Eventhough we have only collected some memories, those tiny moments somehow became unforgettable,so my wish isn't for one big magical moment.<br><br> My wish is for thousand of little moments. More laughts. More conversations which we sometimes lack with the time. More surprises. More random memories that start as ordinary days and end up becoming stories we'll never forget. <br>Because if our story has taught me anything, it's that the smallest moments often become the most precious ones. And I can't wait to see what memories are still waiting for us mage manikaaaa ❤️"
        },

        4:{
            title:"❤️ A Love That Grows",
            text:"I wish our love never fades and only grows stronger day by day my wasthuwa. ❤️"
        },

        5:{
            title:"🌈 Through Every Barrier",
            text:"No matter what obstacles life brings, I hope we never stop loving and supporting each other mage patiyoo. ❤️"
        },
        6:{
            title: "✨ Dreams",
            text: "I wish all your dreams slowly become reality my Mr.Handsome.❤️"
        },
        7:{
            title:"🙏 A Wish For Your Heart",
            text: "My wish isn't just for your success, happiness, or achievements.My wish is that your heart always stays as kind as it is today.In a world that can sometimes be difficult and disappointing, I hope you never lose the beautiful qualities that make you who you are.And they are the reasons why you became so special to me.I hope life never takes that kindness away from you ❤️"

        },
        8:{
            title: "💼 Success",
            text: "I wish all your hard work pays off beautifully.❤️"
        },
        
        9:{
            title:"😊 Your Smile",
            text: "I wish you never lose that smile that I love the most and also your smirky face you idiottt.😂"
        },
        10:{
            title: "🌊 Peace",
            text: "I wish you find peace whenever life becomes overwhelming but I guess you won't have peace with me... Feling sooo sorry for you😂"
        }, 
        11: {
            title: "❤️ Most Important Wish",
            text: "More than anything, I wish you always feel loved, appreciated, valued and cared. And um trying my best to give them all mage manikaaa ❤️"
        },
        12: {
            title: "📍A Wish About Us",
            text: "You know what's funny?One of the most meaningful things between us became a tiny blue dot on a map.Something so ordinary somehow became a reminder that we were never too far apart.So my wish is this:No matter where life takes us...No matter how busy our schedules become...No matter how many kilometers separate us...May we never feel like strangers to each other.May we always find ways to stay connected, stay close, and stay important in each other's lives.Because some people become a home for your heart.And I hope we never lose that feeling.❤️"
        }

    };
    event.target.innerHTML = "💖";

    document
    .getElementById("wish-title")
    .innerHTML =
    wishes[id].title;

    document
    .getElementById("wish-text")
    .innerHTML =
    wishes[id].text;

    document
    .getElementById("wish-popup")
    .classList.add("show");

    if(!viewedWishes.includes(id)){

    viewedWishes.push(id)

    }

    if(
    viewedWishes.length === 12 &&
    !specialWishUnlocked
    ){

    specialWishUnlocked = true;

    document
    .getElementById("special-wish-btn")
    .classList.remove("hidden");

    }

}

function closeWishPopup(){

    document
    .getElementById("wish-popup")
    .classList.remove("show");

}

function showSpecialWish(){

    document
    .getElementById("special-wish-popup")
    .classList.add("show");

    document
    .getElementById("special-wish-content")
    .innerHTML = `

    <h2>✨ My Most Precious Wish ❤️</h2>

    <p>

    Of all the wishes on this tree...

    This is the one I kept closest to my heart.

    <br><br>

    If life ever gives us another chapter somewhere beyond this one...

    <br><br>

    Then my wish would still be you.

    <br><br>

    I wish for you to be my best friend.

    <br><br>

    My favorite person.

    <br><br>

    My safe place.

    <br><br>

    My husband.

    <br><br>

    My lover.

    <br><br>

    My everything.

    ❤️

    <br><br>

    I wish for more conversations.

    More laughter.

    More memories.

    More time together.

    <br><br>

    More ordinary moments that somehow become unforgettable.

    <br><br>

    And if I could only choose one wish from this entire tree...

    <br><br>

    I would still choose you.

    <br><br>

    Again.

    <br><br>

    And again.

    ❤️✨
    <br>
    But feeling sorry for you as I know you won't have peace with me.😂 and every night will be spicy where you might scream continuosly.

    </p>

    <h3 class="special-ending">

        "In every lifetime, my wish would still be you." ❤️

    </h3>

    `;

}
function closeSpecialWish(){

    document
    .getElementById("special-wish-popup")
    .classList.remove("show");

}

function openLetters(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("letters-screen")
    .classList.remove("hidden");

}

function goBackToDashboardFromLetters(){

    document
    .getElementById("letters-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function showLetter(id,envelope){

    const letters = {

        1:`

        <h2>💌 The Little Changes</h2>

        <p>

        Dear You,

        <br><br>

        Some of my favorite memories aren't big moments.

        They're the small changes that happened without either of us realizing.

        <br><br>

        You started taking your medicine more regularly.

        You started caring more about your meals.

        You started paying more attention to yourself.

        <br><br>

        You started taking selfies.

        And somehow you've become surprisingly good at it. 😂

        <br><br>

        You tried new foods.

        You experimented with colors other than blue.

        You listened when I told you which hairstyle I loved.

        <br><br>

        Not because I asked.

        But because my opinion mattered to you.

        <br><br>

        And honestly...

        that means more than you'll ever know.
        <br> 
        You are my everything <b>mage watinama wasthuwa</b>.

        ❤️

        </p>
        `,

        2:`

        <h2>💌 My Safe Place</h2>

        <p>

        Dear Manikaaaa,

        <br><br>

        Thank you for the way you take care of me.

        <br><br>

        The way you give me time when you're busy.

        The way you never want me to stay upset.

        The way you somehow always find a way to fix me.And the way you never give up on me when um upset.

        <br><br>

        Thank you for reminding me to take my vitamins.

        Thank you for always checking whether I'm okay.

        <br><br>

        Thank you for celebrating my achievements as if they were your own.

        <br><br>

        As my supervisor, you've taught me so much.

        <br><br>

        As someone I love, you've taught me even more.

        <br><br>

        One of my favorite feelings is seeing how genuinely proud you are whenever I reach a milestone.

        <br><br>

        And honestly...

        that means the world to me.<br>

       <b>I love you loads mage Bunny❤️</b> 

        </p>
        `,

        3:`

        <h2>💌 The Way You Look At Me</h2>

        <p>

        Dear Mage Pana,

        <br><br>

        I don't think you realize how happy it makes me when you wait for my photos.

        <br><br>

        When I'm going somewhere, you're always expecting a selfie, a video or at least one picture.

        <br><br>

        And somehow you've made me feel like even ordinary photos are worth sharing.

        <br><br>

        You love seeing me in sarees.

        You love watching me dance.

        You notice details I never expect anyone to notice.

        <br><br>

        More than anything, you've always made me feel seen.

        <br><br>

        And that's something I'll never stop appreciating.

        ❤️<br>
        <b>I love You Loads My Constanttttt ❤️</b>

        </p>
        `,

        4:`

        <h2>💌 To My Favorite Person</h2>

        <p>

        Dear My Suduuu,

        <br><br>

        I love watching the way you are with your family.

        <br><br>

        The love you have for your Ammi.

        Thaththi.

        Chuti amd

        Methun.

        <br><br>

        I love seeing those bonds.

        And I hope they stay strong forever.

        <br><br>

        I still keep so many little pieces of you.

        <br><br>

        The seashell.

        The pink rosary.

        The key tag.

        Your business card.

        The entry wristband that you gave me after going to the award ceremony.

        The vehicle pass token.

        <br><br>

        To someone else they're just objects.

        <br><br>

        To me they're reminders.

        Of moments.

        Of memories.

        Of you.

        <br><br>

        And that's why they'll always be precious to me.

        ❤️
        <br> 
        <b>I Love You Loads My Suduuu ❤️</b>
        </p>
        `,

        5:`

        <h2>💌 On My Bad Days</h2>

        <p>

        Dear My Constant,

        <br><br>

        There are days when everything feels heavy.

        Days when I don't even know how to explain what's wrong.

        <br><br>

        On one of those days, I couldn't be with you.

        <br><br>

        And then your picture came.

        You, holding the night dress I had left at your place...

        telling me that you were with me.

        <br><br>

        I have never felt hugged from so far away.

        <br><br>

        And there was another day.

        You slipped my hair band onto your wrist.

        Just for a few seconds.

        <br><br>

        You probably didn't think much of it.

        But I did.

        So I wore that same band on my wrist and sent you a picture,

        because a band that has touched both our hands

        isn't just a hair band anymore.

        <br><br>

        I've learned that love isn't always loud.

        <br><br>

        Sometimes it's a hair band on a wrist.

        Sometimes it's a photo on a bad day.

        Sometimes it's just you, quietly choosing to stay.

        <br><br>

        Thank you for being the softest place I land.

        ❤️<br>

        <b>I Love You Loads Mage Pana ❤️</b>

        </p>
        `
    };

    if(!viewedLetters.includes(id)){

    viewedLetters.push(id);

    }

    if(
    viewedLetters.length === Object.keys(letters).length &&
    !specialLetterUnlocked
    ){

    specialLetterUnlocked = true;

    document
    .getElementById("special-letter-btn")
    .classList.remove("hidden");

    }

    document
    .getElementById("letter-content")
    .innerHTML =
    letters[id];

    document
    .getElementById("letter-popup")
    .classList.add("show");

    envelope.innerHTML = "❤️";

    if(!viewedLetters.includes(id)){

        viewedLetters.push(id);

    }

}

function closeLetter(){

    document
    .getElementById("letter-popup")
    .classList.remove("show");

}

function openSpecialLetter(){

    document
    .getElementById("letters-screen")
    .classList.add("hidden");

    document
    .getElementById("special-letter-screen")
    .classList.remove("hidden");

}

function revealStar(id,star){

    const messages = {

        1:
        "You became one of my favorite parts of every day. ❤️",

        2:
        "You taught me that love often hides inside the smallest moments. ❤️",

        3:
        "You made ordinary memories unforgettable. ❤️",

        4:
        "You became someone I never wanted to lose. ❤️",

        5:
        "And there is one final thing I've never fully said... ❤️"

    };

    star.innerHTML = "💖";

    document
    .getElementById("star-message")
    .innerHTML =
    messages[id];

    if(!viewedStars.includes(id)){

        viewedStars.push(id);

    }

    if(viewedStars.length === 5){

        document
        .getElementById("final-star-btn")
        .classList.remove("hidden");

    }

}

function showFinalLetter(){

    document
    .getElementById("final-letter-popup")
    .classList.add("show");

    document
    .getElementById("final-letter-content")
    .innerHTML = `

    <h2>
        ✨ To The Person Who Changed More Of My Life Than He Realizes
    </h2>

    <p>

    There are so many things I could write.

    <br><br>

    So many memories.

    <br><br>

    So many reasons.

    <br><br>

    And somehow none of the words ever feel big enough like your dick.🤷‍♀️

    <br><br>

    Okay now I will be somewhat spicy.🌶️

    <br><br>

    Hope you remember the day that I lost my virginity.😂Okay okay you are innocent and um the naughtiest here. 😈

    <br><br>

    My soft lips, warm mouth, wet cunt, pillowy breasts, plump thighs, and tight ass, are yours to explore. I could never deny you. I crave you so much.

    <br><br>

    I need to be taken. On my back. On my knees. I need you deep inside of me, and all over me. I’m practically buzzing with want.I want you to have everything you desire, and I want to be the only one who gives that to you.And I want to make you happy throughout our lives where you won't never ever get fed up of my body.

    <br><br>

    Lose yourself in me. Please. Pinch me, squeeze me, pull my hair, lick me, bite me, manhandle me, play with my breasts, push your cock to the back of my throat, fuck my face, or my pussy, or my ass. You don’t have to hold back, I can take all of you. Whatever we need, Let's do...And don't ever ask permission from me. Um all yours and my whole body is yours. You can do whatever you want my sexy man.

    <br><br>

    I think about the face you make when you watch me undress, the feeling of your dick sliding into my throat, the way you lose control when my tongue reaches your balls. And how you smell, and taste, and feel. And the moans and grunts and sighs that escape before you explode inside of me. You turn me on like crazy.And you are the first man in this world to make me feel like this. I want to be your sexy baby girl and I want to be your naughty girl.
    
    <br><br>

    I think about your mouth on me, the way you woke me up like no one else ever has. The memory of cumming on your cock for the first time and soaking us both. I remember being so exhausted and you managing to coax two more orgasms out of me because you touch me exactly the way I like to be touched.And the way you control cumming, as you want to give me more Pleasure.

    <br><br>

    I want to make you cum again, on me,and inside my mouth which I like the most, while thinking of me, smelling like me, tasting me. 

    <br><br>

    I need you, miss you and I crave you.
    <br><br>

    And I can't stop thinking about fucking you. 
    <br><br>
    I want to be your everything. I want to be your Next Life Wife, your lover, your best friend, your everything. I want to be the one you come home to, the one you share your dreams with, the one you trust with your heart. <br><br> I want to be the one who makes you feel alive, who makes you feel loved, who makes you feel like the luckiest man in the world. ❤️ I want to be the one who makes you feel like you can conquer anything, because you have me by your side. I want to be the one who makes you feel like you can be yourself, because I love every part of you. ❤️<br><br> I want to be the one who makes you feel like you are enough, because you are more than enough for me. I want to be the one who makes you feel like you are home, because with me, you are always home mage manikaa ❤️. I want to be the one who makes you feel like you are loved, because I love you more than words can express mage Pana ❤️<br><br> I want to be the one who makes you feel like you are wanted, because I want you more than anything in this world. I want to be the one who makes you feel like you are needed, because I need you more than anything in this world😥. I want to be the one who makes you feel like you are special, because you are the most special person in my life💕. I want to be the one who makes you feel like you are important, because you are the most important person in my life. I want to be the one who makes you feel like you are loved unconditionally, because my love for you is unconditional💕.
    <br><br> I want to be the one who makes you feel like you are cherished, because I cherish every moment we spend together. I want to be the one who makes you feel like you are treasured, because I treasure every memory we create together❤️. 
    <br><br>
    I want to be the one who makes you feel like you are valued, because your presence in my life is invaluable. I want to be the one who makes you feel like you are appreciated, because I appreciate everything about our relationship. I want to be the one who makes you feel like you are respected, because I respect your thoughts and feelings. I want to be the one who makes you feel like you are understood, because I understand your needs and desires ❤️.

    <br><br>

    I can't stop thinking about you. I love you loads mage pana. ❤️

    <br><br>

    If life ever allows our souls to meet again somewhere beyond this one...

    <br><br>

    I hope I'll find you again.

    <br><br>

    Because if I could choose only one person...

    <br><br>

    My choice would still be the same.

    <br><br>

    It has always been you.

    ❤️

    </p>

    `;

}

function closeFinalLetter(){

    document
    .getElementById("final-letter-popup")
    .classList.remove("show");

    document
    .getElementById("special-letter-screen")
    .innerHTML = `

    <div style="margin-top:150px;">

    <h1>
    Some people become memories.
    <br><br>
    Some become wishes.
    <br><br>
    And some become part of your soul.
    ❤️
    </h1>

    <br><br>

    <p>
    Thank you for reading every word.
    <br><br>
    Now let's continue our journey together. ❤️
    </p>

    <br>

    <button onclick="showFinalLetter()">
    💌 Read Letter Again
    </button>

    <button onclick="returnToDashboard()">
    🏠 Return To Dashboard
    </button>

    </div>

    `;

    setTimeout(() => {

        returnToDashboard();

    }, 8000);

}

function returnToDashboard(){

    document
    .getElementById("special-letter-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}
function openEvaluation(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("evaluation-screen")
    .classList.remove("hidden");

}

function goBackToDashboardFromEvaluation(){

    document
    .getElementById("evaluation-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function showEvaluation(id){

const reports={

1:{
title:"❤️ Caring Ability",
score:"100%",
text:`
Consistently reminds evaluator to:

✅ Take vitamins

✅ Eat properly

✅ Stay healthy

Status:

EXCEEDS EXPECTATIONS ❤️
`
},

2:{
title:"📸 Selfie Transformation",
score:"100%",
text:`
Before:

❌ Avoided selfies

After:

✅ Selfie expert

✅ Sends photos regularly

✅ Secret influencer

Remark:

Unexpected growth detected 😂
`
},

3:{
title:"🍽️ Health Management",
score:"85%",
text:`
Previously:

❌ Skipped meals

❌ Ignored medicine

Now:

✅ Eats more regularly

✅ Takes medicine

✅ Carries snacks

Still under observation 😂
`
},

4:{
title:"👔 Grooming Standards",
score:"95%",
text:`
Employee now:

✅ Gets nice haircuts

✅ Maintains beard

✅ Looks extra handsome

Results:

Approved ❤️
`
},

5:{
title:"🎨 Fashion Recovery",
score:"88%",
text:`
Original Belief:

Blue is the only colour.

Current Status:

Trying new colours.
<br><br>
Recovery Progress:

Ongoing 😂
`
},

6:{
title:"⏰ Attention Allocation",
score:"75%",
text:`
Complaint:

Sometimes employee focuses more on work.
<br><br>
Investigation Result:

Employee manages:

• Finance Department

• 5000 responsibilities
<br><br>
Conclusion:

That's fine. You are trying your best and I love you loadss mage pana ❤️
`
},

7:{
title:"🤗 Cuddle Comfort",
score:"100%",
text:`
Employee becomes sleepy when comfortable and blaming me after allowing him to sleep telling that we have wasted time.

Reason: Unknown.
<br><br>

Scientific study ongoing 😂(Letting you do that as I want to be your safe place and the most comforting place)
`
},

8:{
title:"👨‍👩‍👧 Family Love",
score:"100%",
text:`
Exceptional son.

Exceptional brother.

Beautiful family bond.

Evaluator highly admires this trait.

❤️
`
},

9:{
title:"🔐 Trust Level",
score:"100%",
text:`
Employee regularly hands evaluator:
<br><br>
✅ Vehicle key
<br>
✅ Phone
<br>
✅ Personal belongings
<br>
✅ Entire heart (unofficially)
<br><br>
Audit Result:

Zero hesitation detected.
<br><br>
Status:

Evaluator promises to guard every single asset with her life ❤️
`
},

10:{
title:"👀 Office Eye Contact",
score:"101%",
text:`
Incident:

Office video recording.
<br><br>
Evaluator asked one simple, professional question.
<br><br>
Employee answered...

while looking at the evaluator like she was the only person in the building.
<br><br>
Professionalism Score: Questionable 😂
<br>
Romance Score: Off the charts
<br><br>
Status:

Caught on camera 🎥❤️
`
}
};

let r=reports[id];

document
.getElementById("evaluation-content")
.innerHTML=

`
<h2>${r.title}</h2>

<div class="score-bar">

<div
class="score-fill"
style="width:${r.score};">

</div>

</div>

<h3>${r.score}</h3>

<br>

<p>${r.text}</p>
`;

document
.getElementById("evaluation-popup")
.classList.add("show");

if(!viewedEvaluations.includes(id)){

viewedEvaluations.push(id);

}

if(viewedEvaluations.length===Object.keys(reports).length){

document
.getElementById("final-evaluation-btn")
.classList.remove("hidden");

}

}

function closeEvaluation(){

document
.getElementById("evaluation-popup")
.classList.remove("show");

}

function showFinalEvaluation(){

document
.getElementById("evaluation-popup")
.classList.add("show");

document
.getElementById("evaluation-content")
.innerHTML=

`

<h1>
🏆 FINAL PERFORMANCE REVIEW
</h1>

<br>

<h2>
Overall Score:
99.99%
</h2>

<br>

<p>

Reason score is not 100%:

Because employee occasionally forgets
that evaluator requires unlimited attention.

😂❤️

</p>

<br>

<h2>
PROMOTION DECISION
</h2>

<br>

<p>

After thorough review...

After multiple audits...

After examining all evidence...

No major red flags were found.

💚💚💚💚💚

Only green flags everywhere.

</p>

<br>

<h2>

✅ APPROVED

</h2>

<br>

<p>

Position:

Future Husband Candidate ❤️

</p>

<br>

<p>

Unfortunately for you,

your contract with me has been
automatically renewed.

Forever and chosen as the best next life husband candidate.

😂❤️

</p>

`;
}
function openGallery(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("gallery-screen")
    .classList.remove("hidden");

}

function goBackToDashboardFromGallery(){

    document
    .getElementById("gallery-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function showPhoto(id,photo){

const captions=[

"❤️ My favorite human.",
"❤️ Proof that I got lucky.",
"❤️ One photo. A thousand feelings.",
"❤️ One of my happiest memories.",
"❤️ Looking at this still makes me smile.",
"❤️ A tiny moment that became unforgettable.",
"❤️ One of my favorite chapters.",
"❤️ I could stare at this forever."

];

const randomCaption =
captions[
Math.floor(
Math.random()*captions.length
)
];

const stories = {

1:{
img:"images/seashell.jpg",
title:"🐚 The Little Seashell",
text:"Out of all the gifts you've given me, this tiny seashell is still one of my favorites. Tiny shell. Huge memory. ❤️"
},

2:{
img:"images/thalawila.jpg",
title:"⛪ The Prayer",
text:"You went all the way to Thalawila, got down on your knees and prayed for me. Knowing somebody carries my name into their prayers will always be one of the most meaningful gifts I've received. ❤️"
},

3:{
img:"images/tortoise.jpg",
title:"🐢 Our Matching Tortoises",
text:"Different colours. Different messages. Matching tortoises. A tiny reminder that we are always connected. ❤️"
},

4:{
img:"images/fathersday.jpg",
title:"🎂 Father's Day Gift",
text:"A cake. A belt. And a future wish hidden inside those gifts to have lot more spicy nights with my hot, handsome, sexy husband in my next life. ❤️"
},

5:{
img:"images/wallet.jpg",
title:"👛 The Wallet Corner",
text:"The seashell, rosary, key tag, business card. Tiny objects. Huge memories. Most people carry money. I apparently carry you. 😂❤️ This gives me strength mage manika and feels like you are always with me."
},

6:{
img:"images/haircut.jpg",
title:"✂️ My Favorite Haircut",
text:"Ladies and gentlemen... THIS is the haircut. The one that made me stare much longer than necessary. ❤️😂"
},

7:{
img:"images/midnightselfie.jpg",
title:"🌙 Midnight Selfie",
text:"Working late in the office. Puffy sleepy face. Completely unaware of how cute you looked. ❤️😂 My selfie king"
},

8:{
img:"images/blueshirt.jpg",
title:"💙 Blue Polo Era",
text:"Fresh haircut. Groomed beard. Pretty blue polo shirt. Extremely handsome. That's all. Moments I got jealous of him getting attention from girls. But anyway he is mine and um proud to be a gf of a handsome man😂❤️"
},

9:{
img:"images/note.jpg",
title:"📝 The Little Note",
text:"You were busy talking to the Uncle Sanjeewa, I had to leave quickly, so I left a note. The fact that you still keep it means more than you'll ever know. (This was before we got close... oops that means someone had a crush on meeeeee 🙈❤️"
},

10:{
img:"images/medicine.jpg",
title:"💊 Dr. Hena Wishabeeja",
text:"Patient: Hena Wishabeeja. Age: 38. Weight: 98kg. Diagnosis: Annoying Girlfriend Syndrome 😂❤️Tbh this is still with me... I love you loads mage pana❤️"
},

11:{
img:"images/velvetbed.jpg",
title:"🛏️ Written On Velvet",
text:"You ran your fingers across a velvet sheet and wrote 'I love you' — words that one sweep of a hand could wipe away. But you didn't wipe them. You sent them to me. Some words are written on velvet. Yours were written on my heart, and those never wipe off. ❤️"
},

12:{
img:"images/belt.jpg",
title:"🎁 The Belt, Worn",
text:"Remember the Father's Day belt? Seeing you actually wearing it, and sending me a picture like a little proof, made my heart so full. A gift is just a thing until the person you love chooses to wear it. Every time you buckle it, a little part of me is holding on to you. ❤️"
},

13:{
img:"images/nightdress.jpg",
title:"🌙 \"I'm With You\"",
text:"I was having one of my bad days and I couldn't be with you. Then your picture came — you, holding the night dress I left at your place, telling me you were with me. I've never felt hugged from so far away. Thank you for finding a way to hold me when I wasn't even there. ❤️"
},

14:{
img:"images/hairband.jpg",
title:"🎀 The Hair Band",
text:"You wore my hair band on your wrist for just a few seconds. You probably don't even remember it. But I do. So I wore that same band on my wrist and sent you this picture, because a band that touched both our hands isn't just a hair band anymore. I will never forget it. ❤️"
},

15:{
img:"images/birthdayshirt.jpg",
title:"👔 The Birthday Shirt",
text:"The shirt I got you for your birthday. You spent the day before with me, so that morning I was the one who ironed it, pulled off the tags and handed it to you. Then you walked into that party wearing it for the very first time. Everyone saw a handsome man. Only I knew whose hands pressed every crease. 😌❤️"
}

};

let p = stories[id];

document.getElementById("photo-content").innerHTML = `
<img
    src="${p.img}"
    alt="${p.title}"
    style="
        width:100%;
        max-height:500px;
        object-fit:cover;
        border-radius:15px;
    "
>

<br><br>

<h2>${p.title}</h2>

<br>

<p>

<p>${p.text}</p>

<br>

<h3>${randomCaption}</h3>

`;

document
.getElementById("photo-popup")
.classList.add("show");

photo.style.opacity="0.5";

if(!viewedPhotos.includes(id)){

    viewedPhotos.push(id);

}

if(
    viewedPhotos.length === Object.keys(stories).length &&
    !secretPhotoUnlocked
){

    secretPhotoUnlocked = true;

    document
    .getElementById("secret-photo-btn")
    .classList.remove("hidden");

}

}
function closePhoto(){

    document
    .getElementById("photo-popup")
    .classList.remove("show");

}

function showSecretPhoto(){

document
.getElementById("secret-photo-popup")
.classList.add("show");

document
.getElementById("secret-photo-content")
.innerHTML = `

<h2>
🔒 My Most Precious Photo ❤️
</h2>

<br>

<img
    src="images/SpecialPhoto.jpg"
    alt="Favorite Photo"
    style=" 
        width:100%;
        max-height:800px;
        object-fit:cover;
        border-radius:15px;"
>

<br><br>

<p>

I've shown you memories.

<br><br>

I've shown you wishes.

<br><br>

I've shown you letters.

<br><br>

And now I'm showing you my favorite photo.

<br><br>

Because when I look at this picture, I see how comfortable you are with me and just completely being you. My god see how this person is resting on my boobs.

<br><br>

I see one of the greatest blessings of my life.

❤️

</p>

`;

}

function closeSecretPhoto(){

    document
    .getElementById("secret-photo-popup")
    .classList.remove("show");

}


/* ===================================================
   CONFETTI ❤️
=================================================== */

function launchConfetti(){

    const emojis = ["❤️","💖","🎉","✨","🎂","💕","🎈"];

    for(let i = 0; i < 60; i++){

        const c = document.createElement("span");

        c.className = "confetti";

        c.textContent =
        emojis[Math.floor(Math.random()*emojis.length)];

        c.style.left = Math.random()*100 + "vw";
        c.style.fontSize = (16 + Math.random()*22) + "px";
        c.style.animationDuration = (2.5 + Math.random()*2.5) + "s";
        c.style.animationDelay = (Math.random()*1.5) + "s";

        document.body.appendChild(c);

        setTimeout(()=> c.remove(), 7000);

    }

}

/* ===================================================
   TOP SECRET OFFICE FILES 🗂️
=================================================== */

let viewedCases = [];

const officeCases = {

1:`
<span class="stamp">CONFIDENTIAL</span>

<h2>🔑 Case 001: Trusted With Everything</h2>

<p>

To the office, I'm just your intern.

<br><br>

But every time you hand me your vehicle key...

your phone...

your personal things...

without a second thought,

something inside me melts a little.

<br><br>

You never ask twice.

You never check after me.

You just trust me.

<br><br>

Anytime. With anything.

<br><br>

Being loved is beautiful.

But being <b>trusted</b> by the person you love?

That's a quieter kind of love.

It doesn't need words.

<br><br>

So here's my promise, Supervisor:

I will protect that trust with my whole heart. ❤️

</p>
`,

2:`
<span class="stamp">CONFIDENTIAL</span>

<h2>🎥 Case 002: The Interview Footage</h2>

<video
    src="videos/office.mp4"
    controls
    playsinline
    class="case-video"
    onerror="this.style.display='none'">
</video>

<p>

The assignment was simple.

Ask a few people some questions on camera.

Professional. Normal. Easy.

<br><br>

Then it was your turn.

<br><br>

When I watched that video later,

I didn't really hear your answer.

<br><br>

I only saw the way you were looking at me.

<br><br>

Everyone else saw a supervisor answering his intern's question.

<br><br>

I saw a man looking at the person he loves.

<br><br>

<b>Conclusion:</b>

The camera caught exactly what we were trying so hard to hide. 🙈❤️

</p>
`,

3:`
<span class="stamp">CONFIDENTIAL</span>

<h2>🎁 Case 003: Operation Teacher's Day</h2>

<img
    src="images/popupwallet.jpg"
    class="case-img"
    onerror="this.style.display='none'">

<p>

<b>Official story:</b>

A Teacher's Day gift from an intern to her supervisor.

A pop-up wallet with your name on it,

and a polite little note thanking you for guiding me.

<br><br>

<b>The truth:</b>

A girlfriend who simply couldn't wait for a "normal" reason

to spoil the man she loves.

<br><br>

Everyone saw a respectful intern.

Only you knew who was really behind that gift.

<br><br>


That's my favourite secret in the whole office. 🤫❤️

</p>
`,

4:`
<span class="stamp">CONFIDENTIAL</span>

<h2>👔 Case 004: The Birthday Shirt</h2>

<p>

The shirt I got you for your birthday.

<br><br>

You spent the day before with me.

So that morning, I was the one who ironed it.

I was the one who pulled off the tags.

I was the one who handed it to you.

<br><br>

And then you walked into that party

wearing it for the very first time.

<br><br>

People said you looked good.

<br><br>

They had no idea whose hands had pressed every crease,

or whose heart was smiling quietly in the corner.

<br><br>

I knew.

And that was enough for me. ❤️

</p>
`,

5:`
<span class="stamp">EVIDENCE</span>

<h2>🚨 Case 005: Evidence Of Misconduct</h2>

<img
    src="images/hickey.jpg"
    class="case-img"
    onerror="this.style.display='none'">

<p>

<b>Exhibit A:</b> One hickey.

<br>

<b>Suspect:</b> Mage Manika.

<br>

<b>Victim:</b> Me.

<br><br>

I sent you the picture as evidence...

and then wore it like a little secret

nobody else could read. 😌

<br><br>

<b>Victim's statement:</b>

Not pressing charges. 😂

<br><br>

<b>Verdict:</b>

Guilty of loving me a little too hard.

<br><br>

<b>Sentence:</b>

Repeat offence strongly encouraged. 😈❤️

</p>
`

};

function openOffice(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("office-screen")
    .classList.remove("hidden");

}

function goBackToDashboardFromOffice(){

    document
    .getElementById("office-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function showCase(id, file){

    document
    .getElementById("office-content")
    .innerHTML = officeCases[id];

    document
    .getElementById("office-popup")
    .classList.add("show");

    file.classList.add("opened");

    if(!viewedCases.includes(id)){
        viewedCases.push(id);
    }

    const total = Object.keys(officeCases).length;

    document
    .getElementById("case-progress")
    .innerText = `Cases Opened 🔍 ${viewedCases.length}/${total}`;

    if(viewedCases.length === total){

        document
        .getElementById("case-closed-btn")
        .classList.remove("hidden");

    }

}

function closeCase(){

    const popup =
    document.getElementById("office-popup");

    popup.classList.remove("show");

    const video = popup.querySelector("video");

    if(video){ video.pause(); }

}

function showCaseClosed(){

    document
    .getElementById("office-content")
    .innerHTML = `

    <span class="stamp">CASE CLOSED</span>

    <h2>📁 Final Investigation Report</h2>

    <p>

    After reviewing every file...

    every key, every look, every "Teacher's Day" gift...

    <br><br>

    <b>On paper:</b>

    A supervisor and his intern.

    <br><br>

    <b>In reality:</b>

    Two people falling in love

    in the middle of an ordinary office,

    hidden in plain sight, every single day.

    <br><br>

    You taught me my work.

    But you also taught me what it feels like

    to be trusted, seen, protected and loved.

    <br><br>

    That's one lesson I'll never forget, Supervisor. ❤️

    <br><br>

    <b>Happy Birthday, mage watinama wasthuwa. 🎂</b>

    </p>

    `;

    document
    .getElementById("office-popup")
    .classList.add("show");

    launchConfetti();

}

/* ===================================================
   MAKE A WISH 🎂
=================================================== */

let blownCandles = [];

const candleMessages = {

    1:"🕯️ For your kind, kind heart. ❤️",
    2:"🕯️ For every key, every phone, every secret you trusted me with. 🔑",
    3:"🕯️ For every look across the office that nobody else noticed. 👀",
    4:"🕯️ For every bad day you quietly turned soft. 🌙",
    5:"🕯️ And for the next life we're already planning. 💍"

};

function openCake(){

    document
    .getElementById("dashboard-screen")
    .classList.add("hidden");

    document
    .getElementById("cake-screen")
    .classList.remove("hidden");

}

function goBackToDashboardFromCake(){

    document
    .getElementById("cake-screen")
    .classList.add("hidden");

    document
    .getElementById("dashboard-screen")
    .classList.remove("hidden");

}

function blowCandle(id, candle){

    if(blownCandles.includes(id)){ return; }

    blownCandles.push(id);

    candle.innerHTML = "💨";
    candle.classList.add("blown");

    document
    .getElementById("candle-message")
    .innerHTML = candleMessages[id];

    if(blownCandles.length === Object.keys(candleMessages).length){

        setTimeout(()=>{

            document
            .getElementById("cake-final")
            .classList.remove("hidden");

            launchConfetti();

        }, 1200);

    }

}

function relightCandles(){

    blownCandles = [];

    document
    .querySelectorAll(".candle")
    .forEach(c=>{
        c.innerHTML = "🕯️";
        c.classList.remove("blown");
    });

    document
    .getElementById("candle-message")
    .innerHTML = "";

    document
    .getElementById("cake-final")
    .classList.add("hidden");

}
