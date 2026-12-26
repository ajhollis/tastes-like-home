/* =====================================================================
   TASTES LIKE HOME: THE BOOK'S CONTENT
   Every title, name and line of text in the book lives in this file.
   To rename something, change the words between the quotes.
   ===================================================================== */

window.BOOK = {
  title: "Tastes Like Home",
  subtitle: "Familiar Foods, Fond Memories",
  curator: "Alex",
  edition: "Edition 1 · Christmas 2026",
  cover: {
    photo: "photos/cover-layer-cake.jpg", portrait: true,
    alt: "A tall many-layered cake with chocolate icing, one slice cut away to show the thin layers"
  },

  // Opening letter, in Alex's words.
  letter: {
    greeting: "Dear family,",
    paragraphs: [
      "This cookbook is something I started thinking about when Ella moved out for college. Then Jenna got engaged. Then I turned fifty and reflected on getting hand-written recipe cards from Mama over 25 years ago; that small act ensured that family favorites would get made on holidays, for special occasions, and on regular summertime afternoons and wintertime weeknights.",
      "When we gather, no matter how often, we always eat. The food selection doesn’t matter as much as the gathering itself, but no matter how scattered we become, we always come back together, and the familiar tastes of home never fail to unite us.",
      "I want the meals we keep coming back to, the people who brought those foods into our lives, and the stories that come with them to live with all of us. I want the tastes and the tales to continue as the family grows.",
      "This is a living book. I will keep adding recipes, stories, and photos as long as everyone wants to keep sending them to me. If the book works as I expect it to, each time you click it, any changes and updates will be reflected in the version you open. If you see something that needs to be changed or have a new recipe or book feature to suggest, just let me know.",
      "Now, grab a plate and pull up a chair, or just stand by the counter and graze. The food and the company are great either way."
    ],
    signoff: "With love,",
    signature: "Alex",
    quote: { text: "If more of us valued food and cheer and song above hoarded gold, it would be a merrier world.", source: "J. R. R. Tolkien, The Hobbit (1937)" },
    // "About these recipes" box under the letter (Alex, 12/5)
    about: {
      title: "About these recipes",
      paragraphs: [
        "The recipes in this book may not match the handwritten or printed versions exactly. If something seems off, the best fix is to reach out to the cook, or to someone in the family who has made it.",
        "If a version is missing, someone remembers an ingredient that isn't here, or anything else needs a change, pass it along to Alex so he can update the book.",
        "If we want the book to grow beyond the immediate family, send Alex the names of the people involved and how they're related, whether they cook or just shared a recipe, so they can be added."
      ]
    }
  },

  // Every recipe in the first edition (given out Christmas 2026) is an "Original recipe".
  // Recipes added after that carry  added: 2027  (or 2028...) and show up on the What's New page.
  // datesBack: "Made in this family since the 1950s" adds a line for recipes older than their cooks.
  whatsNew: {
    firstEditionNote: "Every recipe in this first edition is an original. Starting in 2027, new additions will show up here, so you can see what's fresh.",
    note: "What was added to the book this year."
  },

  // People who contributed recipes. The key on the left (alex, jon...) is used in each recipe's "contributor".
  // "name" is what shows on recipes. "full" is the full name shown in The Cooks.
  contributors: {
    alex:     { name: "Alex", full: "", photo: null, about: "Curator of this book, keeper of the smoker, and loyal fan of Hershey's Cake." },
    heather:  { name: "Heather", full: "", photo: null, about: "Alex's wife and Ella's mother, and a wonderful cook of everything from appetizers and party food to main dishes and desserts." },
    ella:     { name: "Ella", full: "", photo: null, about: "Alex and Heather's daughter, and an excellent baker. Cookies and cakes are her specialty, and she loves decorating them, especially the Hershey's Cake and cookie cakes." },
    jon:      { name: "Jon", full: "", photo: null, about: "Alex's twin brother, and an experienced baker and cook. He often brings his baked creations to family events and church gatherings, tries everything from family favorites to brand-new recipes, and always has something sweet on his counter. It's hard to pick a favorite when you love everything in the book." },
    jeri:     { name: "Jeri", full: "", photo: null, about: "Jon's wife and Jenna and Kara's mother, and great at making comfort food for her family." },
    jenna:    { name: "Jenna", full: "", photo: null, about: "Jon and Jeri's daughter, who loves to make sweets." },
    kara:     { name: "Kara", full: "", photo: null, about: "Jon and Jeri's daughter." },
    barrett:  { name: "Barrett", full: "", photo: null, about: "Jenna's fiancé." },
    janet:    { name: "Grandmama", treeName: "Grandmama (Janet)", full: "", photo: null, about: "Alex and Jon's mother, and the matriarch of the family. The recipes she gave her sons when they moved out on their own are why Tastes Like Home exists, and she keeps the family favorites tasting just the same every time we come home." },
    tim:      { name: "Pap", full: "", photo: null, about: "Grandmama's husband, and Alex and Jon's stepfather. Grandmama loves anything he cooks on the grill." },
    betty:    { name: "Betty", full: "", photo: null, about: "Grandmama's mother, and Alex and Jon's grandmother." },
    danny:    { name: "Danny", full: "", photo: null, about: "Alex and Jon's late father." },
    evelyn:   { name: "Granny L.", full: "", photo: null, about: "Heather's grandmother, and Robin's mother." },
    tony:     { name: "Tony", full: "", photo: null, about: "Heather's late father." },
    drew:     { name: "Drew", full: "", photo: null, about: "Robin's husband, Heather's stepfather, Alex's father-in-law and Ella's grandfather. He's always ready to fire up the charcoal for a good outdoor meal." },
    kim:      { name: "Aunt Kim", full: "", photo: null, about: "Robin's cousin, the daughter of Granny L.'s sister, Daisy. Heather calls her Aunt Kim, though she isn't technically her aunt." },
    jane:     { name: "Mémé", full: "", photo: null, about: "Alex and Jon's stepmother." },
    jill:     { name: "Jill", full: "", photo: null, friend: true, about: "Grandmama's best friend." },
    virginia: { name: "Grandmama Hollis", full: "", photo: null, about: "Danny's mother, and Alex and Jon's grandmother." },
    rita:     { name: "Nana", full: "", photo: null, about: "Jeri's mother, Nana to Jenna and Kara, and Jon's mother-in-law." },
    sharon:   { name: "Sharon", full: "", photo: null, about: "Barrett's mother, and soon to be Jenna's mother-in-law." },
  },

  // Family members who aren't cooks (yet). They appear on the family tree without a link.
  // To make someone a cook, move them up into contributors and give them a recipe.
  family: {
    robin: { name: "Robin", full: "", photo: null, about: "Heather's mother, and Granny L.'s daughter." },
    evelynsister: { name: "Daisy", full: "", photo: null, about: "Granny L.'s sister, and Aunt Kim's mother." },
    drew: { name: "Drew", full: "", photo: null, about: "Robin's husband, Heather's stepfather, Alex's father-in-law and Ella's grandfather." },
    hannah: { name: "Hannah", full: "", photo: null, about: "Heather's sister." },
    bradley: { name: "Bradley", full: "", photo: null, about: "Hannah's husband." }
  },

  // FAMILY TREE. Rows go from oldest generation (top) to youngest.
  // couples: [a, b, "married" | "engaged" | "divorced"]. children: { parents: [a, b], kids: [...] }  (one parent is fine).
  // siblings: [a, b] joins two people side by side. Friends (friend: true) are left off the tree.
  tree: {
    // Each row is a generation, oldest first. Each spot is one column; "" leaves a spot empty.
    rows: [
      ["", "", "", "betty", "virginia", "", "", "", "evelyn", "", "evelynsister"],
      ["", "rita", "tim", "janet", "danny", "jane", "", "tony", "robin", "drew", "kim"],
      ["sharon", "", "jeri", "jon", "alex", "heather", "hannah", "bradley", "", "", ""],
      ["barrett", "jenna", "kara", "", "", "ella", "", "", "", "", ""]
    ],
    couples: [
      ["tim", "janet", "married"], ["danny", "jane", "married"], ["tony", "robin", "divorced"], ["robin", "drew", "married"], ["hannah", "bradley", "married"],
      ["jeri", "jon", "married"], ["alex", "heather", "married"], ["jenna", "barrett", "engaged"]
    ],
    children: [
      { parents: ["betty"], kids: ["janet"] },
      { parents: ["virginia"], kids: ["danny"] },
      { parents: ["evelyn"], kids: ["robin"] },
      { parents: ["evelynsister"], kids: ["kim"] },
      { parents: ["rita"], kids: ["jeri"] },
      { parents: ["sharon"], kids: ["barrett"] },
      { parents: ["janet", "danny"], kids: ["jon", "alex"] },
      { parents: ["tony", "robin"], kids: ["heather", "hannah"] },
      { parents: ["jeri", "jon"], kids: ["kara", "jenna"] },
      { parents: ["alex", "heather"], kids: ["ella"] }
    ],
    siblings: [["evelyn", "evelynsister"]]
  },

  // ADDITIONAL PHOTOS appendix: extra shots that don't need a spot on a recipe page.
  // The welcome "joke": one free recipe, then a fake $10/month subscription screen that turns out to be a joke.
  // Shows once per phone or browser, then never again. Set on: false to turn it off. Open the book with #joke to see it again.
  // Rub reminder (Alex, 12/5): opening these recipes (a link or Cook mode) first pops up a reminder. Once per recipe per visit.
  rubReminder: {
    on: true,
    recipes: ["smoked-pork-butt", "pork-loin", "thick-cut-pork-chops"],
    title: "Before you start",
    text: "Have your favorite dry rubs and barbecue sauces on hand.",
    button: "Got them. Let's cook"
  },
  // Chili joke (Alex, 12/5): every time someone opens Jon's chili, a pop-up steers them to Alex's first.
  // Set on: false to turn it off.
  chiliJoke: {
    on: true,
    ask: { title: "Are you sure?", text: "Alex's recipe is better.", button: "Show me Alex's chili" },
    choose: { title: "So, which will it be?", text: "You've seen the better one. Now it's decision time.", alex: "Make Alex's (the better one)", jon: "I still want Jon's" },
    end: { title: "Okay, the truth", text: "It doesn't really matter. Both recipes are great, and every bowl of either one is a good day. You decide which route to go.", alex: "Alex's chili", jon: "Jon's chili" }
  },
  joke: {
    on: true,
    welcome: { title: "Welcome to Tastes Like Home!", text: "Your first recipe is on the house. Pick any one you like.", button: "Let\u2019s eat" },
    paywall: { title: "You\u2019ve used your free recipe", text: "Keep cooking with Tastes Like Home Premium.", price: "$10/month \u00b7 cancel anytime",
      perks: ["Every family recipe, unlocked", "Grandmama\u2019s secrets, no longer secret", "Leftovers, now ad-free"],
      button: "Subscribe for $10/month", decline: "No thanks, I\u2019ll go hungry" },
    reveal: { title: "Gotcha! \ud83d\ude04", text: "Nobody\u2019s paying a dime. This book is free, now and forever. It\u2019s a gift from me to all of you.", sign: "Love, Alex", button: "Start cooking" }
  },

  extraPhotos: [
 {
  "src": "photos/hersheys-cake-july-4th.jpg",
  "recipe": "hersheys-cake",
  "caption": "A Fourth of July special edition of Hershey's Cake.",
  "alt": "A sheet cake frosted like an American flag"
 },
 {
  "src": "photos/jon-chili-2.jpg",
  "recipe": "chili",
  "caption": "Another pot of Jon's chili.",
  "alt": "Jon's chili in the slow cooker with a ladle"
 },
 {
  "src": "photos/breakfast-burritos-pan-1.jpg",
  "recipe": "breakfast-burritos",
  "caption": "Breakfast burritos toasting in the skillet.",
  "alt": "Breakfast burritos toasting in a skillet"
 },
 {
  "src": "photos/chili-cheese-tots.jpg",
  "recipe": "chili-alex",
  "caption": "Tatchos with leftover Alex's chili.",
  "alt": "Tater tots piled with chili, shredded cheddar and jalapeño slices"
 },
 {
  "src": "photos/hersheys-cake-a.jpg",
  "recipe": "hersheys-cake",
  "caption": "A Hershey's Cake topped with a chocolate sunburst.",
  "alt": "A Hershey's Cake decorated with a chocolate-bar sunburst"
 },
 {
  "src": "photos/hersheys-cake-b.jpg",
  "recipe": "hersheys-cake",
  "caption": "Sliced, with Hershey bars on top.",
  "alt": "A Hershey's Cake cut open to show three chocolate layers"
 },
 {
  "src": "photos/hersheys-cake-c.jpg",
  "recipe": "hersheys-cake",
  "caption": "A Halloween edition of Hershey's Cake.",
  "alt": "A Hershey's Cake piped with Happy Halloween and chocolate pumpkins"
 },
 {
  "src": "photos/twelve-layer-cake-a.jpg",
  "recipe": "twelve-layer-cake",
  "caption": "Cut open to show every layer.",
  "alt": "A 12-layer chocolate cake cut open to show its thin layers"
 },
 {
  "src": "photos/twelve-layer-cake-iced.jpg",
  "recipe": "twelve-layer-cake",
  "caption": "Freshly iced.",
  "alt": "A freshly iced 12-layer chocolate cake with frosting pooling at the base"
 },
 {
  "src": "photos/ribs-2.jpg",
  "recipe": "ribs",
  "caption": "Baby back ribs going on the smoker.",
  "alt": "Seasoned racks of baby back ribs on the smoker grates"
 },
 {
  "src": "photos/pulled-pork-butt.jpg",
  "recipe": "smoked-pork-butt",
  "caption": "The pork butt off the smoker, ready to pull.",
  "alt": "A smoked pork butt with a dark bark, partly pulled apart"
 },
 {
  "src": "photos/cubed-steak-biscuit.jpg",
  "recipe": "cubed-steak",
  "caption": "Leftover cubed steak in a biscuit.",
  "alt": "A cubed steak biscuit on a paper plate"
 },
 {
  "src": "photos/deviled-eggs-2.jpg",
  "recipe": "deviled-eggs",
  "caption": "A full platter.",
  "alt": "A gold-rimmed platter of deviled eggs"
 },
 {
  "src": "photos/fried-fish-oil.jpg",
  "recipe": "fried-fish",
  "caption": "Fish frying in the hot oil.",
  "alt": "Fish frying in bubbling oil in an electric fryer"
 },
 {
  "src": "photos/jalapeno-poppers-2.jpg",
  "recipe": "stuffed-jalapenos",
  "caption": "Another batch, fresh out of the air fryer.",
  "alt": "Jalapeño poppers on a pineapple-shaped wooden board"
 },
 {
  "src": "photos/jerky-2.jpg",
  "recipe": "beef-jerky",
  "caption": "Venison before it becomes jerky.",
  "alt": "A large piece of seasoned venison on a cutting board"
 },
 {
  "src": "photos/haystacks-2.jpg",
  "recipe": "haystacks",
  "caption": "A full batch setting up.",
  "alt": "Rows of haystacks on wax paper"
 },
 {
  "src": "photos/haystacks-3.jpg",
  "recipe": "haystacks",
  "caption": "Another batch on the counter.",
  "alt": "Butterscotch haystacks setting up on wax paper"
 },
 {
  "src": "photos/peanut-butter-balls-milk.jpg",
  "recipe": "peanut-butter-balls",
  "caption": "Dipped in milk chocolate.",
  "alt": "Trays of peanut butter balls dipped in milk chocolate"
 },
 {
  "src": "photos/peanut-butter-balls-2.jpg",
  "recipe": "peanut-butter-balls",
  "caption": "A tray fresh from dipping.",
  "alt": "A sheet pan of chocolate-dipped peanut butter balls on the stovetop"
 },
 {
  "src": "photos/peanut-butter-balls-drizzle.jpg",
  "recipe": "peanut-butter-balls",
  "caption": "Finished with a chocolate drizzle.",
  "alt": "Peanut butter balls dipped in chocolate and drizzled with more chocolate on a sheet pan"
 },
 {
  "src": "photos/snickers-cake-caramels.jpg",
  "recipe": "snickers-cake",
  "caption": "The caramels, before they're melted down with milk and butter to make the caramel sauce.",
  "alt": "A pile of unwrapped caramel squares"
 },
 {
  "src": "photos/snickers-cake-2.jpg",
  "recipe": "snickers-cake",
  "caption": "A finished Snickers Cake.",
  "alt": "A finished Snickers cake in a glass baking dish on the stovetop"
 },
 {
  "src": "photos/hersheys-cake-halloween-slice.jpg",
  "recipe": "hersheys-cake",
  "caption": "A slice of the Halloween edition.",
  "alt": "A slice of Hershey's Cake with a chocolate pumpkin on a fall paper plate"
 },
 {
  "src": "photos/hersheys-cake-d.jpg",
  "recipe": "hersheys-cake",
  "caption": "Another Hershey's Cake, cut and ready to share.",
  "alt": "A Hershey's Cake topped with shaved chocolate, cut open on a yellow cake plate"
 },
 {
  "src": "photos/twelve-layer-cake-stacking.jpg",
  "recipe": "twelve-layer-cake",
  "caption": "Heather stacking the layers, with the icing in the skillet.",
  "alt": "Heather stacking thin cake layers, with chocolate icing in an iron skillet behind her"
 },
 {
  "src": "photos/twelve-layer-cake-slice.jpg",
  "recipe": "twelve-layer-cake",
  "caption": "A slice by the Christmas tree.",
  "alt": "A slice of 12-layer chocolate cake on a holiday paper plate in front of a lit Christmas tree"
 },
 {
  "src": "photos/chili-alex-slow-cooker.jpg",
  "recipe": "chili-alex",
  "caption": "A pot of Alex's chili in the slow cooker.",
  "alt": "Alex's chili in a lined slow cooker"
 },
 {
  "src": "photos/fried-fish-draining.jpg",
  "recipe": "fried-fish",
  "caption": "Fresh out of the oil and draining.",
  "alt": "Fried fish fillets draining on paper towels"
 },
 {
  "src": "photos/pulled-pork-traeger.jpg",
  "recipe": "smoked-pork-butt",
  "caption": "The pork butt on the Traeger, with the game on.",
  "alt": "A pork butt smoking on the Traeger, with a game on the TV behind it"
 },
 {
  "src": "photos/ribs-rub.jpg",
  "recipe": "ribs",
  "caption": "Mustard and rub on, ready to smoke.",
  "alt": "Two racks of ribs coated in mustard and rub on the Traeger"
 },
 {
  "src": "photos/no-bake-cookies-2.jpg",
  "recipe": "no-bake-cookies",
  "caption": "A Christmas batch setting up on parchment.",
  "alt": "Rows of no-bake chocolate oatmeal cookies on parchment paper, with the Christmas tree in the background"
 },
 {
  "src": "photos/chocolate-chip-cookies-2.jpg",
  "recipe": "chocolate-chip-cookies",
  "caption": "Cooling on the racks.",
  "alt": "Chocolate chip cookies cooling on wire racks"
 },
 {
  "src": "photos/buffalo-chicken-dip-baked.jpg",
  "recipe": "buffalo-chicken-dip",
  "caption": "A full dish, ready for the chips.",
  "alt": "A white baking dish of buffalo chicken dip with melted cheese browned at the edges"
 }
],

  sections: [
    { id: "appetizers", name: "Appetizers",
      intro: "The first plates on the counter, and the first ones empty.",
      photo: "photos/appetizers-jalapenos.jpg", focus: "55% 50%",
      alt: "Bacon and cheese stuffed jalapeños, browned and bubbling, on a round wooden board",
      quote: { text: "One cannot think well, love well, sleep well, if one has not dined well.", source: "Virginia Woolf, A Room of One's Own (1929)" } },
    { id: "main-dishes", name: "Main Dishes",
      intro: "Pull up a chair. There's always enough, and there's always seconds.",
      photo: "photos/cubed-steak.jpg",
      alt: "Cubed steak smothered in white gravy, with lima beans and a biscuit",
      quote: { text: "Food is our common ground, a universal experience.", source: "James Beard" } },
    { id: "sides", name: "Sides",
      intro: "The spoonfuls that fill out the plate, and sometimes steal the show.",
      photo: "photos/sides-mac-and-cheese.jpg",
      alt: "Golden, bubbling mac and cheese in the slow cooker",
      quote: { text: "Anyone can cook.", source: "Ratatouille (Pixar, 2007)" } },
    { id: "breads-breakfast", name: "Breads & Breakfast",
      intro: "Good days start in the kitchen.",
      photo: "photos/breakfast-burritos.jpg", focus: "50% 45%",
      alt: "Toasted breakfast burritos stacked on a platter beside crispy bacon",
      quote: { text: "People who love to eat are always the best people.", source: "Julia Child" } },
    { id: "desserts", name: "Desserts",
      intro: "Always save room. Somebody brought a cake.",
      photo: "photos/desserts-cookies-and-cream-cake.jpg", focus: "50% 45%",
      alt: "Hershey's Cake with a slice cut away to show the dark chocolate layers",
      quote: {"text":"All you need is love. But a little chocolate now and then doesn't hurt.","source":"Charles M. Schulz"} },
    {"id":"holidays","name":"Holidays & Traditions","intro":"Some dishes are more than food. They're how we remember.","photo":"photos/holidays-divider-cake.jpg","focus":"26% 20%","alt":"A slice of 12-layer cake on a Christmas plate in front of the lit Christmas tree","quote":{"text":"Laughter is brightest where food is best.","source":"Irish proverb"}}
  ],

  /* -------------------------------------------------------------------
     RECIPES. Each one appears in its section in the order listed here.
     Ingredients: ["amount", "ingredient", "buying note", "can't find it? use this"] (last two optional).
     Timers are made automatically from the steps and cooking times.
     Optional parts (leave out to hide): methods, convert,
     howWeEatIt, versions, leftovers, spiceUp, toneDown, lovedBy,
     reviews, card, tips.
     sample: true marks a sample layout page.
     ------------------------------------------------------------------- */
  /* -------------------------------------------------------------------
     RECIPES. Each one appears in its section in the order listed here.
     A short line like { id, section, title, contributor } is enough:
     the page shows placeholders for everything not filled in yet.
     Ingredients: ["amount", "ingredient", "buying note", "can't find it? use this"] (last two optional).
     Timers are made automatically from the steps and cooking times.
     Optional parts: methods, convert, howWeEatIt, versions,
     leftovers, spiceUp, toneDown, lovedBy, reviews, card, tips.
     sample: true marks a sample layout page.
     ------------------------------------------------------------------- */
  // time: estimated minutes. prep includes gathering and measuring; wait is hands-off time (marinating, resting, cooling).
  // Total 30 min or less shows as a Quick fix in the contents; 3 hours or more, or overnight, shows as Plan ahead.
  // Special features: a full page that opens a group of recipes inside a section.
  specials: [
    { id: "chili-duel", section: "main-dishes", eyebrow: "A special feature",
      title: "The Chili Duel",
      intro: "Chili has always been a favorite of Alex and Jon's. Each brother has his own recipe: similar, but different.",
      photo: "photos/chili.jpg", alt: "A pot of Jon's chili with kidney beans and ground beef",
      note: "The details are small but mighty. As for which one is best, the truth is held by each person who eats it.",
      recipes: ["chili", "chili-alex"],
      sidebar: {
        title: "Jon's cook-off wins",
        photo: "photos/jon-chili-trophies.jpg", alt: "Jon's chili cook-off trophies: three champion plaques, a crystal Best Chili award, a trophy pot, and two first-place spoons",
        lead: "Six wins, all with the chili on the next page.",
        items: [
          "C.H. Robinson Chili Cook-Off Champion, 2001",
          "C.H. Robinson Chili Cook-Off Champion, 2002",
          "C.H. Robinson Chili Cook-Off Champion, 2013",
          "C.H. Robinson Best Chili, 2016",
          "WBC, 1st place, 2018",
          "WBC, 1st place, 2019"
        ],
        after: "Fine print: Alex's chili was not entered in a single one of these six contests. Jon calls that winning. Alex calls it very, very suspicious."
      },
      howWeEatIt: [
        ["Heather", "With sour cream, cheese, and tortilla chips."],
        ["Alex", "In a bowl with candied jalapeños and saltine crackers."],
        ["Jon", "With tortilla chips or crackers, as nachos, or as Frito pie."]
      ],
      leftovers: [
        ["Chili nachos", "Spoon warm chili over tortilla chips, top with cheese, and broil until melted."],
        ["Chili cheese tots", "Bake a bag of tater tots, then pile on chili and shredded cheddar."]
      ],
      morePhotos: [{ src: "photos/tatchos.jpg", alt: "A bowl of tatchos: tater tots topped with chili, cheddar and jalapeño slices", caption: "Tatchos, made with leftover chili. The best use of leftovers." }]
    }
  ],

  recipes: [
    /* ---------------- APPETIZERS ---------------- */
    {
      id: "stuffed-jalapenos", time: { prep: 25, cook: 25, wait: 0 }, 
      section: "appetizers",
      title: "Jalapeño Poppers",
      contributor: ["alex", "drew"],
      occasions: ["Game day", "Cookout"],
      spicy: true,
      photo: "photos/appetizers-jalapenos.jpg",
      alt: "Eight stuffed jalapeño halves with golden, charred cheese tops",
      prep: "20 min", cook: "20–25 min",
      story: "Heather and I love these as summertime appetizers, and if you want them without the trouble of firing up the grill, they’re great in the air fryer. Make more than you think you’ll need. They disappear fast!",
      storyBy: "Alex",
      methods: [
        { name: "Grill / smoker", preferred: true, heat: "350°F, indirect", time: "20–25 min", note: "Set them in a grill basket away from the flame. A little smoke is the whole point." },
        { name: "Oven", heat: "400°F", time: "18–20 min", note: "Bake on a foil-lined sheet until the cheese bubbles and browns at the edges." },
        { name: "Air fryer", heat: "375°F", time: "8–10 min", note: "Cook in a single layer, in batches if needed." }
      ],
      makes: "Makes 16 halves.",
      ingredients: [
        ["8", "jalapeños, halved lengthwise and seeded", "Pick straight, fat peppers. They hold more filling."],
        ["8 oz", "cream cheese, softened", "One 8-oz block.", "Neufchâtel, the lighter cream cheese sold beside it."],
        ["1 cup", "shredded sharp cheddar (or any shredded cheese you like), divided", "An 8-oz bag holds about 2 cups."],
        ["6 slices", "bacon, cooked and crumbled", "A 12-oz pack has 12 to 16 slices.", "Store-bought bacon crumbles. Quicker than cooking and crumbling your own."],
        ["", "ranch dressing, for dipping (a must)"]
      ],
      stepsNote: "Times and temperatures for each method are above.",
      steps: [
        "Heat your grill, oven, or air fryer to the temperature for your method.",
        "Mix the cream cheese, half the cheese and the bacon until smooth.",
        "Spoon the filling into the jalapeño halves.",
        "Top with the remaining cheddar.",
        "Cook, cut side up, until the cheese is bubbling and the edges are browned. Cool 5 minutes, then serve with ranch for dipping."
      ],
      spiceUp: "Leave a few ribs and seeds in, or use pepper jack in place of cheddar.",
      toneDown: "Scrape the ribs and seeds out completely, and soak the halves in cold water for 15 minutes before filling.",
      tips: [
        ["Wear gloves", "Jalapeño oils linger on your hands for hours, and they find your eyes."],
        ["Swap it", "Use store-bought bacon crumbles in place of cooking and crumbling bacon by hand. It’s much quicker."],
        ["Make ahead", "Stuff them the night before, cover, and refrigerate. Add a few extra minutes to the cook time."]
      ],
      lovedBy: ["Alex", "Heather"]
    },
    {"id":"buffalo-chicken-dip","time":{"prep":10,"cook":5,"wait":0},"section":"appetizers","title":"Buffalo Chicken Dip","contributor":["heather","jeri"],"photo":"photos/buffalo-chicken-dip.jpg","alt":"A scoop of buffalo chicken dip on a tortilla chip on a wooden cutting board","lovedBy":["Alex"],"spicy":true,"occasions":["Game day"],"lineage":"The recipe below is Heather's. Jeri's version is further down the page.","versionsTitle":"Jeri's way","versionsNote":"Many cooks make this dip, and the methods and ingredients can vary a little to taste.","versions":[{"who":"Jeri","title":"Jeri's Buffalo Chicken Dip","note":"Mix everything well. Bake at 350°F for 20 minutes, or cook in a crock-pot on low for 2 to 3 hours.","ingredients":[["3 large cans","chicken, shredded well"],["1 block","cream cheese, softened"],["1 cup","Frank's RedHot"],["1 cup","ranch dressing"],["1 large bag","shredded cheese"]]}],"story":"This dip is quick and easy, and can be easily spiced up or down to suit your taste. It’s a great app to take to parties, or just as a quick snack at home. It can be made and kept warm in a crock pot for those gatherings when people want to graze.","storyBy":"Alex","cook":"5 min","makes":"Makes about 2½ cups.","ingredients":[["8 oz","cream cheese, cubed","One 8-oz block."],["1½ cups","cooked chicken, finely chopped"],["½ cup","ranch dressing"],["½ cup","Buffalo wing sauce (heat to taste)"]],"steps":["Mix everything in a microwave-safe bowl.","Microwave for 5 minutes, or until it's all melted and heated through. You can bake it instead."],"spiceUp":"Use a hotter wing sauce, or add a little more of it.","toneDown":"Use a mild wing sauce, or swap part of it for extra ranch."},
    { id: "spinach-dip", time: { prep: 15, cook: 30, wait: 0 },  section: "appetizers", title: "Spinach Dip", contributor: "heather", photo: "photos/spinach-dip.jpg", alt: "Baked spinach dip in a Christmas-tree-shaped dish",
      story: "Heather’s spinach dip is legendary. Once people try it, they ask for it when they visit, or ask for it to be brought along to gatherings elsewhere. Best served with tortilla chips, but also great on pita squares, crackers, or any dipping food you love. It’s a long-time crowd-pleaser.",
      storyBy: "Alex",
      cook: "20–30 min", convert: { method: "oven", temp: 325, time: [20, 30] },
      ingredients: [
        ["1 pkg", "frozen chopped spinach"],
        ["1 cup", "sour cream"],
        ["1 cup", "mayonnaise"],
        ["6 oz", "cream cheese"],
        ["2 cups", "shredded mozzarella cheese"],
        ["½ cup", "Parmesan cheese"],
        ["", "garlic salt, to taste"]
      ],
      steps: [
        "Cook the spinach and drain it well.",
        "In a pot, melt the cream cheese, then add everything else except the spinach and melt it all together.",
        "Stir in the drained spinach and spoon it into a casserole dish.",
        "Bake at 325°F for 20 to 30 minutes, and serve it piping hot, straight from the oven."
      ],
      lovedBy: ["Everyone"],
      howWeEatIt: [["Alex", "With tortilla chips, going for the browned edges when it comes out of the oven."]],
      tips: [["Heather's way", "Heather doubles everything except the spinach, as written here, and always bakes it in the oven. She never turns it into a crock-pot recipe."]] },
    { id: "salsa", time: { prep: 10, cook: 0, wait: 0 },  section: "appetizers", title: "Salsa", contributor: ["tim", "heather"], photo: null, spicy: true,
      lineage: "Pap's recipe, now made by Heather every summer.",
      story: "Pap made this recipe from fresh, home-grown tomatoes and it quickly became a favorite. Heather makes many batches every summer from fresh tomatoes. Spice it up with jalapeños to taste.",
      storyBy: "Alex",
      ingredients: [
        ["28 oz", "tomatoes, canned or freshly chopped", "One 28-oz can, or about 1¾ lbs fresh."],
        ["½ bunch", "cilantro"],
        ["2 tbsp", "garlic"],
        ["", "jalapeño, to taste"],
        ["¼ cup", "water"],
        ["", "salt, to taste"]
      ],
      steps: [ "Blend everything in a food processor or blender." ],
      lovedBy: ["Everyone. Who doesn't love chips and salsa?"],
      spiceUp: "Add more jalapeño, and leave the seeds in.",
      toneDown: "Seed the jalapeño, or start with half of one and taste." },
    { id: "heathers-fresh-salsa", time: { prep: 10, cook: 0, wait: 120, waitFor: "chilling" },  section: "appetizers", title: "Heather's Fresh Salsa", contributor: "heather", photo: null,
      story: "Heather makes this often during summer when tomatoes are aplenty!", storyBy: "Alex",
      lineage: "A blender salsa from fresh tomatoes, based on the recipe from Butter with a Side of Bread. It sits right next to Pap's salsa.",
      makes: "About 2 cups.",
      ingredients: [
        ["5–6", "fresh tomatoes (or about 20 oz canned, drained)"], ["⅓ bunch", "fresh cilantro (about ⅓ cup)"], ["¼ cup", "red and/or sweet onion, in chunks"],
        ["1 tbsp", "minced garlic"], ["1 tbsp", "lime juice"], ["1 tsp", "salt"], ["1 pinch", "sugar"]
      ],
      steps: [
        "Core the tomatoes, cut them into quarters and scoop out the seeds and watery middles.",
        "Cut the onion into rough 1-inch chunks and cut the cilantro into a few pieces.",
        "Put the tomatoes in the blender and add the cilantro, onion, garlic, lime juice, salt and sugar.",
        "Pulse 5 to 10 times, until it's thinner than chunky but not puréed.",
        "Chill in a jar for at least 2 to 3 hours before serving. It keeps about a week in the fridge."
      ] },
    { id: "sausage-dip", time: { prep: 10, cook: 80, wait: 0 },  section: "appetizers", title: "Sausage Dip", contributor: ["heather", "jeri"], photo: null, occasions: ["Game day"],
      story: "This crock-pot dip is a hearty favorite, especially when heavy apps are on the counter in place of sit-down meals.",
      storyBy: "Alex",
      ingredients: [
        ["1 lb", "ground beef"],
        ["1 lb", "pork sausage"],
        ["", "onion, chopped, to taste"],
        ["", "garlic, to taste"],
        ["", "oregano, to taste"],
        ["1 lb", "American cheese, cubed (pasteurized processed cheese spread, like Velveeta)", "Velveeta comes in 1-lb and 2-lb blocks."],
        ["", "corn chips, for serving"]
      ],
      steps: [
        "In a skillet, combine the beef, sausage and onion. Add the seasonings and brown until done.",
        "Put everything in a slow cooker and add the cheese.",
        "Cook until hot, then keep it on low or simmer to serve, with corn chips on the side."
      ],
      lovedBy: ["Everyone. Dips are universally loved, and this one is a classic for events with heavy hors d'oeuvres."] },
    { id: "corn-dip", time: { prep: 15, cook: 0, wait: 0 },  section: "appetizers", title: "Corn Dip", contributor: ["jon", "jeri"], photo: null, spicy: true, occasions: ["Game day"],
      makes: "Makes about 5 cups.",
      story: "Another great dip for any occasion.",
      storyBy: "Alex",
      lovedBy: ["Everyone"],
      ingredients: [
        ["8 oz", "sour cream", "One 8-oz container."],
        ["1 cup", "mayonnaise"],
        ["2 cans", "Mexican or Fiesta corn, drained well"],
        ["4", "fresh green onions, chopped"],
        ["1 can (7 oz)", "diced jalapeños, drained well", "", "3 fresh jalapeños, seeded and minced, as the original recipe calls for."],
        ["1 can (7 oz)", "diced green chiles, drained well"],
        ["1¼ cups", "shredded cheddar cheese"]
      ],
      steps: [
        "Drain all the canned ingredients very well.",
        "Mix everything together in a medium bowl.",
        "Serve cold, or bake at 350°F for 25 to 30 minutes and serve warm."
      ],
      tips: [["Our way", "The recipe as found calls for 3 fresh jalapeños, seeded and minced. We leave those out and use a 7-oz can of diced jalapeños instead."]],
      spiceUp: "Use fresh jalapeños with some seeds left in, on top of the canned ones.",
      toneDown: "Use half the jalapeños, or leave them out and keep the green chiles." },
    {"id":"deviled-eggs","time":{"prep":15,"cook":15,"wait":15,"waitFor":"cooling the eggs"},"section":"appetizers","title":"Deviled Eggs","contributor":["heather","janet"],"photo":"photos/deviled-eggs.jpg","alt":"A deviled egg dusted with black pepper in a white bowl","occasions":["Thanksgiving","Christmas","Cookout"],"story":"This classic side works well with full meals at the holidays, or as a go-to with a summertime cookout.\n\nElla has loved filling the egg halves ever since she was old enough to help her mom. Alex loves them too, and usually asks for a “taste” before anyone else gets one.","storyBy":"Alex","tips":[["Just right","Finish them with cracked black pepper."],["Easy filling","Spoon the filling into a zip-top bag, snip off a corner and pipe it into the whites."]],"makes":"Makes 12 halves.","ingredients":[["6","large eggs"],["","ice, for an ice bath"],["2 tbsp","mayonnaise"],["1½ tbsp","dill pickle relish"],["1 tsp","Dijon mustard"],["","salt and pepper, to taste"],["","paprika, for the top (optional)"]],"steps":["Bring a large pot of water to a boil over high heat. Lower the eggs in gently and let them boil, without stirring, for 11½ minutes.","While they cook, fill a large bowl halfway with ice and add water to cover.","Move the eggs straight into the ice water with a slotted spoon and leave them until completely cool, at least 5 minutes.","Tap each egg on the counter until the shell is cracked all over, then peel it under cold running water.","Cut the eggs in half lengthwise and pop the yolks into a medium bowl. Set the whites aside.","Mash the yolks and mayonnaise with a fork, then stir in the relish, mustard, salt and pepper.","Spoon or pipe about a tablespoon of filling into each white, and dust with paprika if you like."],"lovedBy":["Alex"]},
    { id: "beef-jerky", timerLabels: { 7: "Cool on a Wire Rack" }, time: { prep: 30, cook: 300, wait: 720, waitFor: "marinating overnight" },  section: "appetizers", title: "Jerky", contributor: "alex", photo: "photos/jerky.jpg", alt: "Strips of jerky drying on a wire rack",
      lineage: "Adapted from Traeger's Spicy Venison Jerky.",
      story: "Alex started making this for his annual deer camp each November, around 2020. It can be done with beef, but it's perfect with a venison backstrap. It's so tender, and it can be spiced up with crushed red pepper and/or jalapeño juice in the marinade.",
      storyBy: "Alex",
      spicy: true, occasions: ["Hunting season"],
      prep: "20 min, plus marinating overnight", cook: "4–5 hr",
      methods: [ { name: "Smoker", preferred: true, heat: "180°F, Super Smoke, cherry pellets", time: "4–5 hr", note: "Lay the strips right on the grates in a single layer." } ],
      makes: "Serves 6.",
      ingredients: [
        ["2 lb", "venison backstrap, trimmed", "", "Beef works too."],
        ["1 tsp", "apple cider vinegar"],
        ["½ tsp", "onion powder"],
        ["1 tsp", "garlic powder"],
        ["1 tsp", "kosher salt"],
        ["½ cup", "soy sauce"],
        ["½ cup", "Worcestershire sauce"],
        ["1 tbsp", "brown sugar"],
        ["2 tsp", "freshly ground black pepper, plus more to taste"],
        ["1 tsp", "paprika"],
        ["2 tsp", "cayenne pepper, plus more to taste"],
        ["2 tsp", "red pepper flakes, plus more to taste"],
        ["2", "habanero peppers, minced"]
      ],
      steps: [
        "With a sharp knife, trim off the fat and connective tissue and slice the venison ¼ inch thick.",
        "In a large bowl, whisk together everything except the venison. Add the meat and toss to coat.",
        "Move the meat and marinade to a large zip-top bag, press out the air, and refrigerate overnight.",
        "Heat the smoker to 180°F on Super Smoke, lid closed, for 15 minutes.",
        "Take the venison out of the bag and throw away the marinade.",
        "Lay the strips in a single layer on the grates and smoke at 180°F for 4 to 5 hours, until dry but still chewy and bendable.",
        "Cool on a wire rack for 1 hour. Store in the refrigerator in an airtight container or zip-top bag."
      ],
      tips: [["Storing it", "Store the cooled jerky in an airtight container or zip-top bag with a folded paper towel inside to soak up extra moisture. Keep it in the refrigerator or a cooler."]],
      spiceUp: "Add crushed red pepper and/or jalapeño juice to the marinade, and sprinkle extra cayenne, red pepper flakes and black pepper over the strips once they're on the grates.",
      toneDown: "Seed the habaneros or leave them out, and cut the cayenne and red pepper flakes in half." },
    { id: "sausage-balls", time: { prep: 20, cook: 15, wait: 0 },  section: "appetizers", title: "Sausage Balls", contributor: null, byline: "Many cooks", photo: null,
      story: "Lots of cooks in the family make these, and the basic recipe is one almost everyone knows.", storyBy: "Alex",
      occasions: ["Christmas"],
      cook: "15 min", convert: { method: "oven", temp: 350, time: [15] },
      makes: "Makes about 3 dozen.",
      ingredients: [
        ["3 cups", "Bisquick"],
        ["2 cups", "grated cheddar cheese"],
        ["1 lb", "fresh ground sausage, hot or mild"]
      ],
      steps: [
        "Heat the oven to 350°F.",
        "Mix everything together in a large bowl. If it's too dry to hold together, add a little water.",
        "Roll the mixture into 1-inch balls and set them on a baking sheet.",
        "Bake for 15 minutes.",
        "Drain on paper towels and serve warm."
      ],
      spiceUp: "Use hot sausage.",
      toneDown: "Use mild sausage.",
      tips: [["Make ahead", "They freeze well, before or after baking."]] },
    /* ---------------- MAIN DISHES ---------------- */
    { id: "smoked-pork-butt", time: { prep: 20, cook: 840, wait: 240, waitFor: "resting before and after the smoke" },  section: "main-dishes", title: "Overnight Pulled Pork", contributor: "alex", photo: "photos/pulled-pork.jpg", alt: "A sheet pan piled with pulled pork from a smoked pork butt", lovedBy: ["Alex"],
      lineage: "Low and slow pulled pork on a pellet grill.",
      story: "Alex has tinkered with pulled pork recipes for many years, but after getting his Traeger pellet grill and smoker, he discovered this recipe and has tweaked it to perfection. Pulled pork is easy to make, though it takes a while, and it can feed a large crowd. There are many variations, but the real key is cooking low and slow until the bone slides right out of the pork butt, nice and clean. Time varies with the outside temperature and the size of the pork butt, but count on at least 12 to 15 hours of cooking, and at least 2 hours of rest time for the meat before pulling and eating.",
      storyBy: "Alex",
      occasions: ["Cookout"],
      prep: "15 min, plus at least 2 hr resting", cook: "8 hr at 200°F, then 220–230°F until done",
      ingredients: [
        ["8–10 lb", "pork butt"],
        ["2 tbsp", "BBQ rub of choice"],
        ["2 tbsp", "all-purpose rub (salt, pepper, garlic)"],
        ["", "yellow mustard, optional, as a binder"]
      ],
      steps: [
        "Dry the pork butt with paper towels. If you like, rub the whole butt with a thin layer of mustard as a binder.",
        "Season all sides of the pork butt with both rubs.",
        "Rest the pork butt on a wire cooling rack in the refrigerator for at least 2 hours.",
        "Set up the pellet grill for low and slow smoking at 200°F.",
        "Place the pork butt on the cooking grate, fat side down.",
        "Smoke for 8 hours at 200°F, then raise the temperature to 220–230°F.",
        "Keep cooking until the inside reaches 205°F, or a probe thermometer slides in with little to no resistance.",
        "Take the pork butt off the grill. Rest it at least 2 hours before pulling, wrapped, in a cooler or a very low oven."
      ],
      tips: [
        ["Hold it", "Wrapped well and kept in a cooler, the meat stays hot for up to 6 hours."]
      ] },
    { id: "brisket", time: { prep: 15, cook: 660, wait: 750, waitFor: "seasoning overnight and resting" },  section: "main-dishes", title: "Brisket", contributor: "alex", photo: "photos/main-dishes-brisket.jpg", focus: "45% 45%", alt: "A smoked brisket with a dark bark, two slices cut to show the smoke ring",
      lineage: "A Traeger smoker recipe.",
      story: "No real story here, just a nice smoker recipe that rarely gets made, since brisket is an expensive treat.",
      storyBy: "Alex",
      occasions: ["Cookout"],
      prep: "15 min, plus 12–24 hr in the refrigerator", cook: "10–12 hr at 225°F",
      methods: [ { name: "Smoker", preferred: true, heat: "225°F", time: "10–12 hr", note: "About 6 hours unwrapped to 160°F, then 4 to 6 more wrapped in foil to 204°F." } ],
      ingredients: [
        ["1 (12–14 lb)", "whole packer brisket, trimmed"],
        ["", "dry rub of your choice, as needed"],
        ["", "heavy-duty aluminum foil"]
      ],
      steps: [
        "Season the brisket liberally with the dry rub, then wrap it in plastic wrap. Refrigerate for 12 to 24 hours.",
        "When you're ready to cook, set the smoker to 225°F and preheat with the lid closed for 15 minutes.",
        "Unwrap the brisket. Put a meat thermometer in the thickest part and lay it right on the grates, fat side down. Close the lid and cook at 225°F until the inside reaches 160°F, about 6 hours.",
        "Take the brisket off the grill and wrap it in a double layer of heavy-duty foil.",
        "Put the wrapped brisket back on the grill and cook at 225°F until the inside reaches 204°F, about 4 to 6 hours more.",
        "Take it off the grill and let it rest in the foil for at least 30 minutes. Unwrap and slice against the grain."
      ],
      tips: [["Flat and point", "A full packer brisket has both the flat and the point, so you get the best of both in one cut. The flat is leaner and better for slicing. The point is fattier and more flavorful, perfect for shredding or burnt ends."], ["When to wrap", "Wrapping in foil at about 160–170°F locks in moisture and pushes through the stall, while keeping the bark and leaving the meat tender and juicy."]] },
    /* The Chili Duel: a special feature (see BOOK.specials). Jon's and Alex's chili each get a full page. */
    { id: "chili", time: { prep: 15, cook: 240, wait: 0 },
      section: "main-dishes", special: "chili-duel",
      title: "Jon's 6x Award-Winning Chili",
      contributor: "jon",
      lineage: "Blended from Daddy's chili and Jon's best friend PD's salsa chili.",
      occasions: ["Game day", "Cold nights", "Cook-off"],
      spicy: true,
      photo: "photos/jon-chili.jpg",
      alt: "A slow cooker full of Jon's chili with beans and ground beef",
      story: "This is a recipe that was developed by blending elements of Daddy’s chili and one of my best friends’, PD, which came from his mother. In particular the salsa part came from PD, and he’d make this when we were roommates. I wanted it one day but didn’t have the full list of ingredients, so I combined what I knew of Daddy’s recipe with the salsa. It’s super easy, and super versatile. I’ve won 6 chili cook-offs with this recipe!",
      storyBy: "Jon",
      lovedBy: ["Jenna"],
      methods: [
        { name: "Crock-pot, high", heat: "High", time: "4 hr", note: "The quicker way." },
        { name: "Crock-pot, low", heat: "Low", time: "6 hr", note: "The longer the better, to let the flavors come together." }
      ],
      ingredients: [
        ["2 jars (16 oz)", "chunky salsa, at the spice level you like", "Jon uses Pace."],
        ["2 cans", "light red kidney beans"],
        ["2 cans", "pinto beans", "", "Chili hot beans, for more spice."],
        ["2 packets", "French's Chili-O seasoning (original)"],
        ["2 lb", "ground beef (85/15 or 80/20)", "Higher fat adds flavor."],
        ["1 can", "tomato sauce"],
        ["1 can", "tomato paste"],
        ["1 can", "mushroom stems and pieces (optional)"]
      ],
      stepsNote: "High or low times are above.",
      steps: [
        "Brown the ground beef. Be careful not to overcook it, or it dries out and loses its flavor and juices.",
        "Dump the beef and everything else into a crock-pot and stir.",
        "Cook 4 hours on high or 6 hours on low. The longer the better, to let the flavors come together."
      ],
      howWeEatIt: [["Jon", "In a bowl with tortilla chips or crackers, as nachos, or as Frito pie. So many options!"]],
      spiceUp: "Use hot salsa, and swap the pinto beans for chili hot beans.",
      toneDown: "Use mild salsa. Jon normally uses medium, but it depends on who you're feeding.",
      tips: [["Don't overcook the beef", "Overcooked beef gets dry and loses its flavor and juices."], ["Fat is flavor", "85/15 or 80/20 ground beef makes a better pot than lean."]] },
    { id: "chili-alex", time: { prep: 20, cook: 360, wait: 0 },
      section: "main-dishes", special: "chili-duel",
      title: "Alex's Not-Award-Winning Chili",
      contributor: "alex",
      occasions: ["Game day", "Cold nights"],
      spicy: true,
      photo: null,
      lineage: "Jon's recipe, Alex's way: venison, tomatoes instead of salsa, and plenty of beans.",
      story: "Alex usually makes his chili with a venison and beef combo: either 80/20 ground beef, or ground venison with 20% beef fat. He prefers regular canned tomatoes instead of salsa, and he goes heavy on beans. He always slow cooks it, putting the browned meat in the crock-pot with everything else for at least six hours. Garnishing a bowl with sweet pickle juice (just a teaspoon or so) adds a hint of sweetness, going back to when Mama would do that during childhood. The modern version adds sweetness and spice with candied jalapeños instead.",
      storyBy: "Alex",
      methods: [ { name: "Crock-pot, low", preferred: true, heat: "Low", time: "6 hr or more", note: "Always slow cooked." } ],
      ingredients: [
        ["2 lb", "80/20 ground beef, or ground venison with 20% beef fat"],
        ["2 cans (14.5 oz)", "diced tomatoes", "Alex uses regular canned tomatoes instead of salsa."],
        ["5–6 cans", "beans: any mix of light red kidney, dark red kidney, pinto and black beans"],
        ["2 packets", "French's Chili-O seasoning (original)"],
        ["1 can", "tomato sauce"],
        ["1 can", "tomato paste"],
        ["", "candied jalapeños, or sweet pickle juice, for garnish"]
      ],
      steps: [
        "Brown the meat.",
        "Put the browned meat in a crock-pot with everything except the garnish, and stir.",
        "Cook on low for at least 6 hours.",
        "Serve each bowl topped with candied jalapeños, or a teaspoon or so of sweet pickle juice."
      ],
      tips: [["Mama's touch", "A teaspoon of sweet pickle juice in the bowl adds a hint of sweetness, the way Mama did it when Alex and Jon were kids. Candied jalapeños do the same with some heat."]],
      howWeEatIt: [["Alex", "In a bowl with candied jalapeños and saltine crackers."]] },
    {"id":"white-chicken-chili","time":{"prep":15,"cook":540,"wait":0},"section":"main-dishes","title":"White Chicken Chili","contributor":"heather","photo":null,"lovedBy":["Alex","Heather","Ella"],"makes":"Fills a large crock-pot.","ingredients":[["6 cups","chicken broth, divided"],["4 cans (15½ oz)","Great Northern beans, drained and rinsed"],["3 large","boneless, skinless chicken breasts"],["2 cans (4 oz)","diced green chiles"],["2 packets","white chicken chili seasoning"],["1 container (12 oz)","sour cream"],["2 cups","shredded Mexican cheese"]],"steps":["Put the chicken breasts and 2 cups of the broth in a large crock-pot and cook on low for 8 hours, until the chicken shreds easily.","Shred the chicken, in the pot or on a board. Keep the cooking liquid, and put the chicken back in with it if you took it out.","Add everything else except the sour cream and cheese. Turn the crock-pot to high and cook for at least an hour, until it all comes together.","A little before serving, stir in the sour cream and cheese. Keep it on high and stir until the cheese melts."],"story":"This is Heather's version. Mama (Janet) talks about her mother making white chicken chili, but nobody's sure how close the two recipes are.","storyBy":"Alex","howWeEatIt":[["Heather","With tortilla chips and more cheese on top."],["Alex","In a bowl with saltine crackers and a generous amount of Texas Pete."],["Ella","Just like Alex, minus the Texas Pete."]],"spiceUp":"Shake Texas Pete into your bowl, the way Alex does."},
    {"id":"taco-soup","time":{"prep":20,"cook":60,"wait":0},"section":"main-dishes","title":"Taco Soup","contributor":"jon","photo":null,"occasions":["Cold nights","Game day"],"methods":[{"name":"Stovetop","preferred":true,"heat":"Boil, then low, covered","time":"1 hr","note":"Bring to a boil, then cover and cook on low."},{"name":"Crock-pot","heat":"Low","time":"8 hr","note":"Mix everything in the crock-pot and let it go all day."}],"ingredients":[["2 lb","ground round"],["","salt, pepper and garlic powder, for the beef"],["1","onion, chopped"],["1 packet","taco seasoning"],["1 packet","ranch dressing mix"],["2 cans","pinto beans, with their juices"],["1 can","light red kidney beans, with their juices"],["2 cans","diced tomatoes, with their juices"],["1 can","mild Rotel, with its juices"],["1 can","corn, drained"],["1 can","medium black olives, drained and sliced"],["","green olives, sliced"],["","corn chips, for serving"],["","Mexican grated cheese, for serving"],["","sour cream, for serving (optional)"]],"stepsNote":"Stovetop and crock-pot times are above.","steps":["Season the ground beef with salt, pepper and garlic powder and brown it. Drain and put it into a large stock pot.","Sauté the onion, then add it to the pot.","Cover the meat and onion with the taco and ranch seasoning packets.","Add the pinto and kidney beans with their juices, then the tomatoes and Rotel with their juices.","Add the drained corn and the sliced black and green olives, and mix together.","Cook on the stove for 1 hour (bring to a boil, then cook on low with the lid on), or in a crock-pot for 8 hours on low.","Serve with corn chips, cheese, and sour cream if you like."],"story":"Jon makes this one, and Jenna especially likes it.","storyBy":"Alex","lovedBy":["Jenna"]},
    { id: "shepherds-pie", time: { prep: 30, cook: 25, wait: 0 },  section: "main-dishes", title: "Shepherd's Pie", contributor: "jeri", photo: null, lovedBy: ["Jenna"],
      cook: "20–25 min", convert: { method: "oven", temp: 350, time: [20, 25] },
      ingredients: [
        ["1 lb", "ground beef"],
        ["2 cans", "corn"],
        ["4–6 cups", "mashed potatoes"],
        ["1 large bag", "shredded cheese"]
      ],
      steps: [
        "Heat the oven to 350°F.",
        "Brown the ground beef.",
        "Spray a 9x13 casserole dish and spread the beef across the bottom.",
        "Spoon the corn over the beef.",
        "Make the mashed potatoes and spread them over the corn.",
        "Cover the top with the cheese and bake until it melts, 20 to 25 minutes."
      ] },
    {"id":"cubed-steak","time":{"prep":15,"cook":25,"wait":0},"section":"main-dishes","title":"Cubed Steak","contributor":"heather","photo":"photos/cubed-steak.jpg","alt":"Cubed steak smothered in white gravy, with lima beans and a biscuit","story":"Heather usually makes it with venison cube steak from the deer Alex hunts during the year. Venison is very tender for cube steak, so there's not much to do to get the meat ready.","storyBy":"Alex","cook":"About 20 min, with the gravy","ingredients":[["1 to 1½ lb","venison or beef cube steak","Heather usually uses venison."],["2","eggs"],["½ cup","milk"],["½ sleeve","saltine crackers, finely crushed"],["2 cups","all-purpose flour"],["½ tsp","garlic powder"],["½ tsp","salt"],["½ tsp","black pepper"],["","oil, for frying"],["¼ cup","flour, for homemade gravy"],["2 cups","milk, for homemade gravy"],["1 or 2 packages","Pioneer Country Gravy mix, for a quicker gravy"]],"steps":["Pat the steaks dry.","Whisk the eggs and milk in a shallow bowl. In another, mix the crushed crackers and flour with the garlic powder, salt and pepper.","Dip each steak in the egg wash, then coat it well in the cracker and flour mix.","Heat 1½ to 2 inches of oil in a heavy skillet to about 325°F.","Fry the steaks a few at a time, 2 to 3 minutes per side, until they're brown and crispy.","Drain them on paper towels.","For homemade gravy, pour off all but about ¼ cup of the oil, keeping the browned bits in the pan. Whisk in ¼ cup of flour over medium-low heat and cook until it starts to brown, about 2 minutes.","Slowly whisk in 2 cups of milk and keep whisking until the gravy thickens, 5 to 7 minutes. Season with salt and pepper.","For a quicker gravy, pour off all the oil but don't wash the pan. Make a store-bought white or brown gravy mix in it, following the package directions. Heather likes Pioneer Country Gravy, which makes more than the small packets. Use two packages if you want extra for the rice or potatoes.","Spoon the gravy over the steaks and serve hot, with rice or mashed potatoes."],"howWeEatIt":[["Heather","Smothered in pan gravy, with rice or mashed potatoes."]]},
    {"id":"beef-roast","time":{"prep":15,"cook":480,"wait":0},"section":"main-dishes","title":"Beef Roast","contributor":"heather","photo":null,"makes":"Serves 6.","methods":[{"name":"Crock-pot on low","preferred":true,"heat":"Low","time":"8–9 hr","note":"Heather's way on a workday."},{"name":"Crock-pot on high","heat":"High","time":"5–6 hr","note":"When you start later in the day."}],"stepsNote":"Low and high times are above.","ingredients":[["3–4 lb","beef chuck roast"],["4–6","carrots, peeled and cut in large chunks (or 1 lb baby carrots)"],["1 medium","yellow onion, sliced or chopped (optional)"],["1½–2 cups","beef broth"],["1 tbsp","Worcestershire sauce"],["","salt and pepper, to taste"],["2 tbsp","cornstarch, stirred into 2–3 tbsp cold water, for gravy (optional)"]],"steps":["Pat the roast dry, season it well with salt and pepper, and set it in the crock-pot.","Pour the beef broth and Worcestershire sauce over it.","Add the carrots, and the onion if you're using it.","Cover and cook on low for 8 to 9 hours, or on high for 5 to 6, until the beef is fork-tender and the carrots are soft.","Lift out the roast and vegetables, and shred or slice the beef.","For gravy, stir the cornstarch mixture into the hot cooking liquid, in a saucepan over medium-high heat or right in the crock-pot, until it thickens, 3 to 5 minutes. Spoon it over the meat and carrots.","Serve with rice or mashed potatoes."],"quote":{"text":"Walking into a house and smelling beef roast in the crock pot is one of the best smells in the world!","source":"Alex"},"story":"A roast that works a hundred different ways, and everybody has a favorite.","storyBy":"Alex","lovedBy":["Alex","Heather","Pap"],"howWeEatIt":[["Alex","With mashed potatoes and onions."],["Heather","Over rice."],["Pap","Any way at all."]],"tips":[["Carrots","Heather cooks the roast by itself on low through the workday, then adds baby carrots around 4:00 so they don't get mushy."]]},
    {"id":"thick-cut-pork-chops","time":{"prep":5,"cook":45,"wait":5,"waitFor":"resting"},"section":"main-dishes","title":"Thick-Cut Grilled/Smoked Pork Chops","contributor":"alex","photo":"photos/pork-loin.jpg","alt":"Thick-cut pork chops with dark grill marks on a plate","lineage":"Alex's way, on the Traeger.","ingredients":[["2","pork chops, 1½ inches thick"],["¼ cup","olive oil (optional)"],["","dry rub of your choice"]],"steps":["Pat the chops dry with a paper towel.","Brush them with the olive oil, or skip it, and coat them with dry rub. Refrigerate for up to 2 hours.","Heat the Traeger to 450°F with the lid closed. It takes at least 15 minutes.","Push a leave-in thermometer into the middle of the thickest chop, away from the bone, and set the chops on the grill.","Close the lid and cook, turning them once about halfway, until the inside reaches about 145°F, 25 to 30 minutes.","Let them rest 5 minutes before serving."],"howWeEatIt":[["Sauce or not","Great plain, or with your choice of barbecue sauce for dipping."],["By the season","Fresh vegetables in the summer, potatoes or rice in the winter."]],"morePhotos":[{"src":"photos/pork-chops.jpg","alt":"Grilled pork chops with dark grill marks","caption":"Off the grill.","portrait":true}]},
    {"id":"pork-loin","time":{"prep":15,"cook":90,"wait":10,"waitFor":"resting"},"section":"main-dishes","title":"Pork Tenderloin","contributor":["alex","heather"],"photo":"photos/smoked-pork-tenderloin.jpg","alt":"A smoked pork tenderloin on a cutting board, half of it sliced","lineage":"Smoked or grilled on the Traeger, or Heather's way in the air fryer.","methods":[{"name":"Smoked low and slow","heat":"225°F on the Traeger","time":"1–2 hr","note":"The most smoke flavor. If you're glazing it with barbecue or fruit sauce, brush it on in the last 20 to 30 minutes."},{"name":"Grilled hot and fast","heat":"375–400°F on the Traeger","time":"15–25 min","note":"A quick weeknight way. Turn it every few minutes, or sear each side."},{"name":"Heather's air fryer","heat":"400°F","time":"18–22 min","note":"Turn it over halfway. Cut it in half if it won't lie flat in the basket."}],"stepsNote":"Heat and times for each way are above.","ingredients":[["1–1½ lb","pork tenderloin"],["1 tbsp","olive oil"],["","dry rub or marinade of your choice"]],"steps":["Slide a thin knife under the shiny silver skin and peel it off, so the meat stays tender. Pat the tenderloin dry.","Rub it all over with the olive oil and dry rub, or marinate it ahead of time. If you marinate it, pat it dry and throw the leftover marinade away instead of brushing it on later.","Heat the Traeger with the lid closed for 15 minutes, or the air fryer for 3 to 5, at the heat above.","Cook it with a thermometer in the thickest part until it reads 145°F. On the grill it goes right on the grates. In the air fryer, turn it halfway and start checking around 16 minutes.","Let it rest 5 to 10 minutes, then slice it against the grain into ½-inch medallions and spoon any juices over the top."],"tips":[["Pellets","Apple, cherry, hickory or a fruit blend all go well with lean pork."],["Marinade idea","Apple juice, brown sugar and pork rub."],["Pull it early","Take it off at 140°F and it will reach 145°F as it rests."]]},
    {"id":"ribs","time":{"prep":15,"cook":360,"wait":10,"waitFor":"resting"},"section":"main-dishes","title":"3-2-1 Smoked Baby Back Ribs","contributor":"alex","photo":"photos/ribs.jpg","portrait":true,"alt":"Three racks of smoked baby back ribs on a copper sheet pan, two glazed with barbecue sauce","makes":"Serves 6.","occasions":["Fourth of July"],"ingredients":[["2 racks","baby back ribs"],["⅓ cup","yellow mustard"],["½ cup","apple juice, divided"],["1 tbsp","Worcestershire sauce"],["¼ cup","barbecue dry rub"],["","brown sugar, to taste, for the wrap"],["","honey, warmed, to taste, for the wrap"],["1 cup","barbecue sauce"]],"steps":["Peel the thin membrane off the bone side: slide a butter knife under it, grab it with a paper towel and pull.","Whisk the mustard, ¼ cup of the apple juice and the Worcestershire. Brush a thin coat on both sides of the ribs, then cover them well with rub.","The 3: Heat the Traeger to 180°F. Smoke the ribs bone side down on the grates for 3 hours, to about 160°F inside.","The 2: Turn the grill up to 225°F. Lay each rack meat side down on two big sheets of heavy-duty foil, top with brown sugar and warm honey to taste, and pour in the rest of the apple juice. Seal the foil tight and cook for 2 hours, to 200–205°F.","The 1: Open the foil and throw it away. Put the ribs back on the grill meat side up, brush both sides with sauce, and cook uncovered at 225°F for 30 to 60 minutes, until the sauce sets into a sticky glaze.","Rest them 10 minutes, then turn them bone side up and slice between the bones."],"story":"Alex likes to cook these for the Fourth of July.","storyBy":"Alex","tips":[["Brown sugar and honey","Alex goes by hand and eye. Don't overdo it, but use enough that the flavor spreads well over all the ribs in the foil."],["Pellets","Hickory, apple or a signature blend."],["More bite","Baby backs are leaner than spare ribs. For a little chew instead of fall-off-the-bone, cut the foil stage to 1½ hours and pull them around 195°F."],["In the foil","Swap the apple juice for apple cider, beer or a few pats of butter."]]},
    {"id":"venison-backstrap","time":{"prep":30,"cook":45,"wait":0},"section":"main-dishes","title":"Bacon-Wrapped Venison Backstrap with Cream Cheese","contributor":"alex","photo":"photos/venison-backstrap.jpg","alt":"Four bacon-wrapped venison backstrap rolls stuffed with cream cheese, grilled and charred, on a cutting board","lineage":"Alex got this recipe from Drew, Heather's stepdad.","ingredients":[["1","venison backstrap"],["a few tbsp","olive oil"],["","salt, pepper and a little garlic, or other simple seasoning"],["","cream cheese"],["","bacon"],["","toothpicks"]],"steps":["Pat the backstrap dry with paper towels.","Butterfly it into one long, thin piece, or cut it into smaller pieces to make several rolls.","Rub the meat with a few tablespoons of olive oil and season it simply, with salt, pepper and maybe a little garlic.","Spread a thin layer of cream cheese over the meat and roll it up so the cream cheese is in the middle.","Wrap the roll in bacon and pin it with toothpicks.","Cook on a hot grill or smoker until the meat reaches about 145°F and the cream cheese is warm."],"story":"Alex first had this at Deer Camp, and now he makes it for Heather.","storyBy":"Alex","occasions":["Deer Camp"]},
    { id: "grilled-burgers", time: { prep: 10, cook: 15, wait: 0 },  section: "main-dishes", title: "Grilled Burgers", contributor: "alex", photo: "photos/grilled-burgers.jpg", alt: "Cheeseburgers on the grill with flames rising behind them",
      story: "Both kinds of burgers are really good for a quick and easy meal in the summertime, when grilling is ideal and you don't want to heat up the kitchen. And a burger is hard to beat when you're sitting down with a cold beer to watch a game.", storyBy: "Alex",
      cook: "About 10–15 min",
      ingredients: [
        ["⅓–½ lb per burger", "good ground beef, at least 80/20", "The fat keeps them from drying out."],
        ["", "Weber Gourmet Burger seasoning"],
        ["", "cheese of your choice"]
      ],
      steps: [
        "Heat the grill to about 400°F.",
        "Roll the beef by hand into balls of ⅓ to ½ pound each.",
        "Flatten each ball into a patty with a burger press, or by hand.",
        "Season the burgers with Weber Gourmet Burger seasoning.",
        "Grill 4 to 5 minutes, until juices pool on top, then flip once.",
        "Keep grilling until a thermometer in the middle reads 160°F.",
        "When they're close to done, top each burger with cheese and let it melt well.",
        "Serve them nice and hot."
      ] },
    { id: "smash-burgers", time: { prep: 10, cook: 10, wait: 0 },  section: "main-dishes", title: "Smash Burgers", contributor: "alex", photo: "photos/smash-burgers.jpg", alt: "Smash burgers with melted cheese and grilled onions in a foil pan",
      story: "Both kinds of burgers are really good for a quick and easy meal in the summertime, when grilling is ideal and you don't want to heat up the kitchen. And a burger is hard to beat when you're sitting down with a cold beer to watch a game.", storyBy: "Alex",
      cook: "About 3–4 min",
      ingredients: [
        ["¼ lb per burger", "good ground beef, at least 80/20", "The same meat as the Grilled Burgers."],
        ["", "Weber Gourmet Burger seasoning"],
        ["", "cheese, cooked onions or any toppings you like"]
      ],
      steps: [
        "Heat the griddle until it's very hot, at least 450°F.",
        "Roll the beef by hand into balls of about ¼ pound. Keep them as balls until they go on the griddle.",
        "Set a ball on the hot griddle and season it with Weber Gourmet Burger seasoning.",
        "Lay butcher paper or another heat-safe paper over it and smash it with a burger press as thin as you can get it, so the edges get crispy. Hold it there.",
        "When a crust forms, after about 1 to 1½ minutes, flip the burger and give it another good press.",
        "Cook until it's done all the way through, to 160°F. It goes quickly on a hot griddle.",
        "Top with cheese, cooked onions or whatever you like, and serve them nice and hot."
      ] },
    { id: "fried-fish", time: { prep: 15, cook: 20, wait: 30, waitFor: "chilling the coated fish" },  section: "main-dishes", title: "Fried Fish", contributor: "alex", photo: "photos/fried-fish.jpg", portrait: true, focus: "35% 55%", alt: "Fried fish fillets with coleslaw, a tomato slice and toast",
      story: "Alex fishes for red snapper at least once a year and usually has some on hand to cook.", storyBy: "Alex",
      cook: "About 3–5 min per batch",
      ingredients: [
        ["1–2 lb", "fish fillets, red snapper or any fish you like", "Thaw frozen fish completely first."],
        ["", "yellow mustard"],
        ["", "Louisiana Fish Fry seasoned coating mix"],
        ["", "peanut or canola oil, for frying"]
      ],
      steps: [
        "If the fish was frozen, make sure it's completely thawed. Take it out of the refrigerator and pat it dry with paper towels.",
        "Brush on a very light coat of yellow mustard. It holds the coating on.",
        "Press each fillet into the Louisiana Fish Fry mix until it's well coated on all sides, and shake off the extra.",
        "Lay the fish in a single layer on a baking pan lined with wax paper, and refrigerate it for at least 30 minutes.",
        "Meanwhile, heat the oil to 350°F in a deep pan on the stove or in a deep fryer. Use enough oil to cover the fish, so you don't have to turn it.",
        "Fry the fish until it's golden brown, about 3 to 5 minutes, depending on how thick it is.",
        "Serve it hot."
      ] },
    {"id":"tomato-sandwich","time":{"prep":5,"cook":0,"wait":0},"section":"main-dishes","title":"Tomato Sandwich","contributor":null,"story":"A summertime classic. Crispy bacon is always welcome, but it's just as good without it.","photo":"photos/tomato-sandwich.jpg","alt":"A thick tomato sandwich on white bread","ingredients":[["","fresh white sandwich bread"],["","fresh-grown tomatoes"],["","Duke's mayonnaise"],["","salt and pepper, to taste"],["","crispy bacon (optional)"]],"steps":["Spread Duke's on two slices of bread.","Slice the tomatoes and layer them on.","Season with salt and pepper, add bacon if you like, and close it up."],"storyBy":"Alex","lovedBy":["Grandmama","Pap","Jon","Alex","Heather"]},
    {"id":"meat-loaf","time":{"prep":15,"cook":60,"wait":0},"section":"main-dishes","title":"Meat Loaf","contributor":"janet","photo":null,"cook":"1 hr","convert":{"method":"oven","temp":350,"time":[60]},"ingredients":[["1 package","Lipton onion soup mix"],["2 lbs","beef"],["¾ cup","breadcrumbs, or 4–5 wet bread slices"],["2","eggs"],["¾ cup","water"],["⅓ cup","ketchup"],["1 tbsp","Worcestershire sauce"],["","salt and pepper"],["1 tbsp","brown sugar, for the topping"],["1 tsp","yellow mustard, for the topping"],["⅓ cup","ketchup, for the topping"]],"steps":["Heat the oven to 350°F.","Mix everything except the topping and shape into a loaf.","Stir the brown sugar, mustard and ketchup together and spread the topping on before baking.","Bake uncovered for 1 hour. Pour the grease off near the end of baking."],"card":{"front":"photos/cards/meat-loaf.jpg","back":null,"label":"Handwritten card"},"story":"A longtime family comfort recipe. Jon has always loved meat loaf, and Alex says it's hard to beat a plate of fresh meat loaf, mashed potatoes and fried okra.","storyBy":"Alex","lovedBy":["Jon"]},
    {"id":"meat-loaf-muffins","time":{"prep":20,"cook":25,"wait":0},"section":"main-dishes","title":"Meat Loaf Muffins","contributor":"heather","photo":null,"cook":"25 min","convert":{"method":"oven","temp":350,"time":[25]},"makes":"Makes 12.","ingredients":[["","oil, to sauté"],["1 cup","chopped onion"],["2","garlic cloves, minced"],["1 tsp","dried oregano"],["½ cup","carrot, finely chopped"],["1 cup","ketchup, divided"],["1½ lbs","ground beef (raw)"],["1 cup","crushed saltines"],["2 tbsp","mustard"],["1 tsp","Worcestershire sauce"],["2","eggs"]],"steps":["Heat the oven to 350°F. Heat the oil and sauté the onion, carrot, garlic and oregano.","Combine with ½ cup ketchup and the remaining ingredients.","Divide into 12 muffin cups and top with the rest of the ketchup.","Bake for 25 minutes, or until a thermometer reaches 160°F."],"card":{"front":"photos/cards/meat-loaf-muffins.jpg","back":null,"label":"Handwritten card"},"story":"Heather started making these when Ella was little, and Ella has always loved them. They go with just about any side, any time of year.","storyBy":"Alex","lovedBy":["Ella"]},
    { id: "pork-loin-apple-cider", time: { prep: 20, cook: 50, wait: 0 },  section: "main-dishes", title: "Pork Loin with Apple Cider Sauce", contributor: "heather", photo: null,
      ingredients: [
        ["", "Italian seasoning, garlic, salt and pepper"], ["", "pork loin"], ["", "olive oil, if needed"], ["", "apples, sliced thin"], ["", "lemon juice"],
        ["14 oz", "chicken broth"], ["1 cup", "apple cider or juice"], ["3 tsp", "cornstarch"], ["¼ cup", "brown sugar"], ["1 tbsp", "butter"]
      ],
      steps: [
        "Combine the spices and rub them on the pork loin, with a little olive oil if needed.",
        "In a cast-iron skillet, brown the loin 2 to 4 minutes on all sides.",
        "Put the pork in a 400°F oven until a thermometer reads 150°F.",
        "Sprinkle the apples with lemon juice.",
        "Take the pork out of the pan. Whisk the broth, cider and cornstarch into the pan drippings.",
        "Add the apples and cook until done. Add the butter last."
      ],
      tips: [["Swap it", "You can add cinnamon or apple pie spice to the apples."], ["Brown sugar", "The page lists ¼ cup brown sugar beside the cornstarch. It most likely goes in the sauce."]],
      card: { front: "photos/cards/pork-loin-apple-cider.jpg", back: null, label: "Handwritten card" } },
    { id: "crab-cakes", time: { prep: 20, cook: 15, wait: 0 },  section: "main-dishes", title: "Crab Cakes", contributor: "heather", photo: null,
      ingredients: [
        ["1 lb", "crabmeat"], ["½ cup", "mayonnaise"], ["1", "egg, beaten"], ["1 tbsp", "parsley"], ["1½ tsp", "Old Bay"], ["½ tsp", "pepper"],
        ["½ tsp", "Worcestershire sauce"], ["10–15", "saltines, finely crushed (may need more)"], ["2 tbsp", "olive oil, for frying"], ["2 tbsp", "butter, for frying"]
      ],
      steps: [
        "Mix all the ingredients and shape into patties the size you like.",
        "Heat the olive oil and butter in a pan.",
        "Fry over low to medium heat until browned and done. Flip only once so they don't break apart."
      ],
      card: { front: "photos/cards/crab-cakes.jpg", back: null, label: "Handwritten card" } },
    { id: "salisbury-steak", time: { prep: 20, cook: 40, wait: 0 },  section: "main-dishes", title: "Salisbury Steak", contributor: "heather", photo: "photos/salisbury-steak.jpg", alt: "Salisbury steak in mushroom gravy with mashed potatoes and fried okra",
      ingredients: [
        ["1½ lb", "ground chuck"], ["¼ cup", "Italian breadcrumbs"], ["1", "egg"], ["3 tbsp", "Worcestershire sauce"], ["1 tbsp", "fresh parsley"],
        ["2 cloves", "garlic, minced"], ["", "salt and pepper"], ["8 oz", "fresh mushrooms, sliced"], ["1 can", "French onion soup"],
        ["1 can", "beef consommé"], ["1 packet (1.61 oz)", "brown gravy mix (may need 2)", "The page notes a 0.87-oz packet size too, so check yours."]
      ],
      steps: [
        "In a large bowl, mix the meat, breadcrumbs, egg, Worcestershire, garlic, salt and pepper. Shape into patties.",
        "Cook in a frying pan 5 minutes on each side. Take the patties out.",
        "Drain the skillet, saving 1 tablespoon of drippings. Add the mushrooms.",
        "Add the soups and gravy mix to the pan and combine.",
        "Add the patties back and simmer 20 to 30 minutes, until the sauce thickens and the patties are done."
      ],
      tips: [["No French onion soup?", "Sauté onions with the mushrooms and use beef broth instead."]],
      card: { front: "photos/cards/salisbury-steak.jpg", back: null, label: "Handwritten card" } },
    { id: "crab-stew", time: { prep: 10, cook: 25, wait: 0 },  section: "main-dishes", title: "Crab Stew", contributor: "heather", photo: null,
      story: "Adapted from a Paula Deen recipe, this one is a special treat!", storyBy: "Alex", lineage: "Heather's version of Paula Deen's Quick Crab Stew.",
      ingredients: [
        ["2 tbsp", "butter", "The page says 2 tsp; tablespoons is more usual for sautéing. Use what you like."], ["1 small", "onion, chopped"], ["1 can", "cream of potato soup"],
        ["1 can", "cream of celery soup"], ["1 soup can", "milk"], ["1 soup can", "half-and-half"], ["1 lb", "claw crabmeat, or 2 cans crabmeat"],
        ["", "salt and pepper"], ["", "Old Bay seasoning"]
      ],
      steps: [
        "In a pot, melt the butter and sauté the onion.",
        "Add the soups, milk and half-and-half. Whisk until smooth.",
        "Add the crabmeat and seasonings, bring to a boil, then simmer."
      ],
      card: { front: "photos/cards/crab-stew.jpg", back: null, label: "Handwritten card" } },
    { id: "air-fryer-salmon", time: { prep: 5, cook: 10, wait: 20, waitFor: "marinating" },  section: "main-dishes", title: "Air Fryer Salmon", contributor: "heather", photo: null,
      story: "A relatively new favorite for Alex and Heather. Super easy for weeknights, and great with fresh veggies.", storyBy: "Alex", lovedBy: ["Alex", "Heather"],
      lineage: "Based on the marinated air fryer salmon from My Forking Life.",
      methods: [ { name: "Air fryer", preferred: true, heat: "400°F", time: "7–12 min", note: "Thicker fillets take the longer time." } ],
      makes: "Serves 4.",
      ingredients: [
        ["4", "salmon fillets (or 1 lb, cut into 4 pieces)"], ["6 tbsp", "soy sauce"], ["¼ cup", "Dijon mustard"], ["1 tbsp", "brown sugar"], ["½ tbsp", "minced garlic"], ["1", "green onion, finely chopped, to garnish (optional)"]
      ],
      steps: [
        "Whisk the soy sauce, Dijon mustard, brown sugar and garlic together.",
        "Pour it over the salmon so every piece is coated, and refrigerate 15 to 20 minutes.",
        "Lift the salmon out of the marinade and set it in a greased or parchment-lined air fryer basket, with space between the pieces.",
        "Air fry at 400°F for 7 to 12 minutes, depending on how thick the fillets are.",
        "Sprinkle with green onion and serve."
      ],
      howWeEatIt: [["On the side", "Great with fresh veggies."]] },
    { id: "beef-stroganoff", time: { prep: 20, cook: 60, wait: 0 },  section: "main-dishes", title: "Baked Beef Stroganoff", contributor: "heather", photo: null,
      cook: "50 min", convert: { method: "oven", temp: 350, time: [50] }, makes: "Serves 4.",
      ingredients: [
        ["1 tsp", "oil"], ["1 lb", "beef top round steak, in strips (or stew meat)"], ["½ cup", "chopped onion"], ["", "garlic"],
        ["1 can", "cream of mushroom soup"], ["1 can", "condensed beef broth"], ["1 jar", "mushrooms"], ["", "paprika"],
        ["8 oz", "uncooked egg noodles"], ["8 oz", "sour cream"]
      ],
      steps: [
        "Heat the oven to 350°F. Heat the oil in a large skillet.",
        "Add the beef, onion and garlic and cook until the beef is no longer pink.",
        "Add the soup, broth, mushrooms and paprika. Put it in a casserole dish and cover with foil.",
        "Bake for 50 minutes. Cook the noodles separately.",
        "Whisk the sour cream into the beef mixture and serve over the noodles."
      ],
      tips: [["Swap it", "You can use 1 can cream of onion and golden mushroom soup in place of the regular mushroom soup."], ["Slow cooker", "Cook it in a slow cooker for 8 hours. Stir in the sour cream before serving."]],
      card: { front: "photos/cards/beef-stroganoff.jpg", back: null, label: "Handwritten card" } },
    {"id":"stuffed-manicotti","time":{"prep":30,"cook":50,"wait":0},"section":"main-dishes","title":"Stuffed Manicotti","contributor":"heather","photo":null,"cook":"50 min","convert":{"method":"oven","temp":350,"time":[45]},"makes":"Serves 6.","ingredients":[["1 pkg (8 oz)","manicotti"],["1 jar","spaghetti sauce"],["2","eggs"],["15 oz","ricotta cheese"],["4 cups","shredded mozzarella, divided"],["1 cup","Parmesan cheese, divided"],["1 lb","ground beef, cooked (optional)"],["","parsley"]],"steps":["Cook the noodles. Spray a 15×10 dish.","In a large bowl, beat the eggs. Stir in the ricotta, 3 cups mozzarella, ¾ cup Parmesan, the parsley and the meat.","Spread half the sauce in the bottom of the dish. Fill each shell with the mixture and arrange in the dish.","Top with the rest of the cheeses and sauce.","Cover with foil and bake at 350°F for 45 minutes. Uncover and cook 5 minutes more."],"tips":[["Another version","There's another manicotti recipe in the Southern Living Christmas book."]],"card":{"front":"photos/cards/stuffed-manicotti.jpg","back":null,"label":"Handwritten card"}},
    { id: "chicken-noodle-delight", time: { prep: 25, cook: 30, wait: 0 },  section: "main-dishes", title: "Chicken Noodle Delight", contributor: "janet", photo: null,
      cook: "30 min", convert: { method: "oven", temp: 350, time: [30] },
      ingredients: [
        ["16 oz", "sour cream"], ["2 cans", "cream of chicken soup"], ["1 pkg", "chicken (about 3 breasts), cooked and shredded"],
        ["16 oz", "egg noodles, cooked"], ["1 sleeve", "Ritz crackers, crushed"], ["½ stick", "butter, melted"]
      ],
      steps: [
        "Mix the sour cream and soup. Add the chicken, noodles, salt and pepper.",
        "Top with the crushed crackers and melted butter.",
        "Bake 30 minutes at 350°F."
      ],
      card: { front: "photos/cards/chicken-noodle-delight.jpg", back: null, label: "Handwritten card" } },
    { id: "honey-sesame-chicken", time: { prep: 10, cook: 240, wait: 0 },  section: "main-dishes", title: "Crock Pot Honey Sesame Chicken", contributor: "heather", photo: null,
      lineage: "From a BabyCenter recipe, with Heather's changes.",
      cook: "4 hr",
      ingredients: [
        ["2½ lb", "boneless, skinless chicken breasts (thighs are fine too)"], ["", "salt and pepper"], ["1 cup", "honey"], ["½ cup", "soy sauce"],
        ["1 tbsp", "minced onion"], ["4 tbsp", "ketchup"], ["2 tbsp", "canola oil"], ["1 tsp", "garlic (from the jar)"], ["", "sesame seeds"]
      ],
      steps: [
        "Season both sides of the chicken lightly with salt and pepper and put it in the crock pot.",
        "Add the honey, soy sauce, onion, ketchup, oil and garlic, and whisk well.",
        "Cook on low for 4 hours.",
        "Sprinkle with sesame seeds to serve."
      ],
      tips: [["Heather's changes", "Minced onion instead of diced, jarred garlic, no pepper flakes, low for 4 hours, and no cornstarch."]] },
    { id: "hot-dog-chili", time: { prep: 10, cook: 20, wait: 0 },  section: "main-dishes", title: "Hot Dog Chili", contributor: "tony", photo: null,
      ingredients: [
        ["", "onion, to taste"], ["4 tbsp", "mustard"], ["3 tsp", "sugar"], ["2 tsp", "chili powder"], ["1 cup", "ketchup"],
        ["1 tsp", "paprika"], ["½ cup", "water"], ["1 lb", "ground beef"]
      ],
      steps: [
        "Brown the meat and drain.",
        "Add the meat and all the ingredients to a pot and simmer until heated."
      ],
      tips: [["Another way", "Instead of browning the meat, put the raw meat in the pot, cover it with water and cook it down, then add the other ingredients."],
        ["The sticky-note version", "Cover with water, then add diced onion, 1 tsp salt and pepper, 1 tsp onion powder, ½ tsp Worcestershire, ½ tsp paprika, a pinch of sugar, 2 tbsp chili powder and ⅛ cup ketchup."]],
      card: { front: "photos/cards/hot-dog-chili.jpg", back: null, label: "Handwritten card" } },
    { id: "traeger-chicken-wings", time: { prep: 15, cook: 75, wait: 0 },  section: "main-dishes", title: "Traeger Chicken Wings", contributor: "alex", photo: "photos/traeger-chicken-wings.jpg", alt: "Seasoned chicken wings on the grill grates", occasions: ["Game day"],
      cook: "1 hr", methods: [ { name: "Pellet grill", preferred: true, heat: "225°F, then 450°F", time: "30 min, then 25–30 min", note: "Low first to take on smoke, then high to crisp." } ],
      makes: "Seasoning for 1 lb of wings. Triple it for 3 lb.",
      ingredients: [
        ["", "chicken wings (1 lb per batch of seasoning)"], ["1 tbsp", "baking powder"], ["1 tsp", "sea salt"], ["1 tsp", "garlic powder"], ["1 tsp", "onion powder"], ["1 tsp", "chili powder"]
      ],
      steps: [
        "Toss the wings in the seasoning.",
        "Cook 30 minutes at 225°F.",
        "Turn the grill up to 450°F and flip the wings.",
        "Cook another 25 to 30 minutes, flipping every 5 to 6 minutes, until they reach 165°F, or 180–190°F for extra crispy."
      ],
      story: "The basic recipe is Alex's, and the whole family has enjoyed eating them. Wings are always popular at a gathering, for watching a football game, or for hanging out with an appetizer in the middle of the afternoon before a bigger meal later in the day.", storyBy: "Alex",
      tips: [["Make it your own", "Change the flavor however you like. Use a dry rub, or toss the wings in a sauce after they come off. Some people brush on barbecue sauce near the end, while they're still cooking."]],
      card: { front: "photos/cards/traeger-chicken-wings.jpg", back: null, label: "Handwritten note" } },
    { id: "beer-can-chicken", time: { prep: 15, cook: 75, wait: 10, waitFor: "resting" },  section: "main-dishes", title: "Beer Can Chicken", contributor: "alex", photo: null,
      lineage: "Alex makes it on the Traeger. This version starts from Traeger's basic beer can chicken recipe.",
      methods: [ { name: "Pellet grill", preferred: true, heat: "350°F", time: "60–75 min", note: "Traeger suggests mesquite pellets." } ],
      makes: "Serves 4.",
      ingredients: [
        ["1", "whole chicken, 3 to 5 lb"], ["", "chicken rub, as much as you like"], ["1 can", "beer"]
      ],
      steps: [
        "Coat the chicken all over with the rub, inside the cavity too, and tuck the wing tips behind the back.",
        "Heat the Traeger to 350°F with the lid closed for about 15 minutes.",
        "Open the beer and lower the chicken onto the can so the can sits inside it, with only the bottom inch and a half showing. You can also stand the can on the grate and set the chicken over it there.",
        "Stand the chicken on the grate on its can and cook 60 to 75 minutes, until the thickest part of the breast reaches 165°F.",
        "Move it to a sheet pan and let it rest 5 to 10 minutes. Tip it onto its back, lift out the can, and carve."
      ],
      tips: [["Careful with the can", "The can and the beer inside are very hot when it comes off. Use tongs and an oven mitt to pull it out."]],
      source: "Adapted from Traeger's Roasted Beer Can Chicken recipe." },
    {"id":"baked-nachos","time":{"prep":20,"cook":20,"wait":0},"section":"main-dishes","title":"Baked Nachos","contributor":["janet","jon","alex"],"photo":"photos/baked-nachos.jpg","alt":"Baked nachos on a foil-lined pizza pan, with beans, ground meat, melted cheese and jalapeño slices","lineage":"Grandmama's dish, now made by Jon and Alex.","lovedBy":["Alex","Jon","Ella"],"story":"Grandmama came up with these. When Jon and Alex were little, she could hardly keep up with them. They gobbled each batch down so fast that she barely got the next pan in the oven before they wanted more, and Alex still thinks of that whenever he makes them. Jon and Alex both make them now, and Alex has changed a few things from the way his mom made them. Jon makes a combination of the two, closer to Alex's.","storyBy":"Alex","versionsTitle":"Two ways to make it","versions":[{"who":"Grandmama","title":"The original","note":"Spread refried beans on each chip, then cover the chips with the nacho cheese soup. Bake at 350°F for 10 to 15 minutes, until the cheese is melted and browned.","ingredients":[["1 bag","round tortilla chips"],["","refried beans"],["","Campbell's nacho cheese soup"]]},{"who":"Alex","title":"Alex's version","note":"Same chips and refried beans as the original, with shredded cheese in place of the nacho cheese soup. On each chip, add a drop or so of Taco Bell hot sauce, then top with the cheese and pickled jalapeños. Bake at 350°F for 10 to 15 minutes, until the cheese is good and melted. Keep an eye on them so the chip edges don't get too brown. A favorite summertime addition: freshly chopped homegrown tomatoes on top once the nachos are plated.","ingredients":[["1 bag","round tortilla chips"],["","refried beans"],["","Taco Bell hot sauce"],["","fresh shredded Mexican blend cheese"],["","pickled jalapeños (not fresh)"],["","freshly chopped homegrown tomatoes, in summer (optional)"]]}],"morePhotos":[{"src":"photos/baked-nachos-2.jpg","alt":"A pan of baked nachos seen from above","caption":"Straight from the oven."},{"src":"photos/baked-nachos-3.jpg","alt":"A close-up of baked nachos with melted cheese and jalapeños","caption":"Up close."}]},
    {"id":"heathers-chicken-and-dumplings","time":{"prep":15,"cook":285,"wait":5,"waitFor":"resting"},"section":"main-dishes","title":"Heather's Chicken and Dumplings","contributor":"heather","photo":null,"cook":"4 hr on high in the crockpot (or 6 to 7 on low), then about 45 min on the stove","makes":"Serves 6 to 8.","ingredients":[["2 to 2½ lb","frozen boneless, skinless chicken breasts (about 4 or 5), for the crockpot"],["2 cups","chicken broth, for the crockpot"],["½ tsp","black pepper, for the crockpot"],["½ tsp","salt, for the crockpot (optional, depending on the broth)"],["6 cups","more chicken broth, for the pot, plus an extra cup on hand in case it gets too thick"],["1 package (24 oz)","Mary B's frozen dumplings, kept frozen until you drop them in"],["2 tsp","poultry seasoning"],["3 tbsp","butter (optional)","It adds richness and keeps the broth from foaming over."],["","salt and black pepper, to taste"]],"steps":["Slow cook the chicken: put the frozen chicken breasts in the bottom of the crockpot, pour in the 2 cups of broth, and season with the salt and pepper. Cover and cook on high for 4 hours or low for 6 to 7 hours, until the chicken reaches 165°F and shreds easily.","Shred the chicken: take it out of the crockpot and shred it with two forks. Keep the cooking liquid.","Make the stovetop broth: pour the liquid from the crockpot into a large Dutch oven or heavy stockpot. Add enough fresh broth to make 8 cups (2 quarts) in all. Stir in the poultry seasoning and butter, and bring it to a rolling boil over medium-high heat.","Drop the dumplings: take the frozen Mary B's strips straight from the freezer and break or cut each into 2- to 3-inch pieces, 3 or 4 per strip. Drop them into the boiling broth one at a time, stirring gently so they don't clump together.","Simmer until tender and thick: turn the heat to medium or medium-low for a steady, gentle simmer. Cook uncovered or partly covered for 30 to 40 minutes, stirring gently every few minutes and scraping the bottom so the gravy doesn't scorch. If the broth cooks down too much before the dumplings are tender, add ½ cup of warm broth or water.","Finish with the chicken: stir the shredded chicken in during the last 5 to 10 minutes so it warms through. Taste and add pepper, salt or a pinch more poultry seasoning. Let the pot rest off the heat for 5 minutes to thicken before serving."]},
    {"id":"chicken-and-dumplings","time":{"prep":15,"cook":75,"wait":0},"section":"main-dishes","title":"Chicken and Dumplings","contributor":"rita","photo":null,"lineage":"Nana's recipe, from her text messages.","lovedBy":["Jenna"],"ingredients":[["3","boneless chicken breasts"],["1 box","chicken broth"],["½–1 stick","butter"],["1 pack","Anne's flat dumplings (frozen bread section)"],["1 can","evaporated milk"]],"steps":["Put the chicken in a pot with just enough water to cover it. Boil about 30 minutes, until it pulls apart easily, then take it out.","Add the box of broth and the butter to the cooking water and bring it to a boil.","Break each dumpling into thirds. Cook the whole pack as the package directs.","Drop the dumplings in a few at a time at a medium boil, stirring often but gently so they don't stick together. Getting them all in takes a while.","Let them simmer until soft and the broth thickens.","Stir in the evaporated milk a little at a time until it's as thick as you like.","Shred or pull the chicken, put it back in the pot and stir."],"tips":[["Easiest chicken","Nana says boneless breasts are the easiest."]],"card":{"front":"photos/cards/chicken-and-dumplings-1.jpg","back":"photos/cards/chicken-and-dumplings-2.jpg","label":"Nana's text messages"}},
    // Alex (12/19): Heather's and Sharon's are separate recipes, Heather's first. Heather's ingredients and steps are still to come.
    {"id":"heathers-chicken-pot-pie","section":"main-dishes","title":"Heather's Chicken Pot Pie","contributor":"heather","photo":"photos/chicken-pot-pie-heather.jpg","alt":"Heather's chicken pot pie in a white pie dish, with a golden top crust and a slice taken out","story":"This is one of Ella's favorite foods.","storyBy":"Alex","lovedBy":["Ella"],"morePhotos":[{"src":"photos/chicken-pot-pie-heather-2.jpg","alt":"A bowl of Heather's chicken pot pie with chicken, peas, carrots and egg","caption":"A bowl of Heather's."}],"time":{"prep":10,"cook":40,"wait":0},"cook":"30 to 40 min at 350°F","makes":"Serves 10.","ingredients":[["1 box","refrigerated pie crusts (2 crusts)"],["1 can (10¾ oz)","cream of chicken soup"],["½ can","green peas"],["1 can","thinly sliced carrots"],["1 small can","sliced mushrooms"],["2","hard-boiled eggs, sliced"],["2 cups","chopped cooked chicken breast"],["1 cup","chicken broth"],["","salt and pepper, if desired"]],"steps":["Preheat the oven to 350°F.","Grease a pie pan and line the bottom and sides with one pie crust.","Add the chicken, carrots, peas and mushrooms.","Mix the soup and chicken broth, season with salt and pepper if you like, and pour it over the filling.","Cover the mixture with the sliced eggs.","Cover it all with the second pie crust and crimp the edges to seal.","Cover the edges with a pie shield or aluminum foil so they don't over-brown.","Bake until the top is golden brown, 30 to 40 minutes."]},
    {"id":"chicken-pot-pie","time":{"prep":30,"cook":30,"wait":15,"waitFor":"setting"},"section":"main-dishes","title":"Sharon's Chicken Pot Pie","contributor":"sharon","photo":null,"cook":"About 30 min at 375°F","ingredients":[["2","chicken breasts"],["1 bag","frozen mixed vegetables"],["2 cans","cream of chicken soup"],["3 cups","chicken broth"],["1 cup","self-rising flour"],["1 cup","milk"],["1 stick","butter, melted"]],"steps":["Boil the chicken, shred it, and spread it in the bottom of a pie dish.","Pour the frozen vegetables over the chicken.","Stir the soup and broth together and pour it over the chicken and vegetables.","Mix the melted butter with the flour and milk, and pour it over the top.","Bake at 375°F for about 30 minutes, until brown.","Take it out of the oven and let it sit to firm up before serving."],"card":{"front":"photos/cards/chicken-pot-pie.jpg","back":null,"label":"Sharon's card"}},
    {"id":"pork-chop-casserole","time":{"prep":20,"cook":45,"wait":0},"section":"main-dishes","title":"Pork Chop Casserole","contributor":"sharon","photo":null,"cook":"45 min at 375°F","ingredients":[["5 or 6","pork chops, salted and peppered"],["1 cup","rice"],["1 can","beef consommé"],["1 can","French onion soup"],["1","green bell pepper, sliced"],["1 medium","onion, sliced"]],"steps":["Spread the rice in the bottom of a 9x13 casserole dish and pour both cans of soup over it.","Brown the chops and lay them on top of the rice.","Top the chops with the onion and pepper.","Cover with foil and bake at 375°F for 45 minutes, or until the rice is tender."],"tips":[["Add-in","Sharon says you can add mushrooms if you like them."]],"card":{"front":"photos/cards/pork-chop-casserole.jpg","back":null,"label":"Sharon's card"}},
    /* ---------------- SIDES ---------------- */
    { id: "cole-slaw", time: { prep: 15, cook: 0, wait: 60, waitFor: "chilling" },  section: "sides", title: "Cole Slaw", contributor: "alex", photo: "photos/cole-slaw.jpg", alt: "Creamy coleslaw beside a pulled pork sandwich and chips",
      story: "A pretty easy one, and an excellent side with pulled pork or burgers.", storyBy: "Alex",
      ingredients: [
        ["1 bag", "coleslaw mix, or 1 fresh head of cabbage", "Mixes with carrots, or green and purple cabbage, are fine."],
        ["", "store-bought coleslaw dressing, to taste"],
        ["", "ground black pepper, for serving"]
      ],
      steps: [
        "If you're starting with a head of cabbage, chop it. Alex likes it very finely chopped, and Heather likes it a little less fine.",
        "Put the whole bag of mix, or the chopped cabbage, in a bowl.",
        "Add the coleslaw dressing a little at a time, mixing, until it tastes right to you.",
        "Refrigerate until it's cold, so the flavors come together.",
        "Serve with ground black pepper on top."
      ],
      howWeEatIt: [["Alex", "Very finely chopped, with ground black pepper on top."], ["Heather", "Chopped a little less fine."]] },
    {"id":"potato-salad","time":{"prep":25,"cook":20,"wait":60,"waitFor":"chilling (longer is better)"},"section":"sides","title":"Heather's Famous Potato Salad","contributor":"heather","photo":null,"lovedBy":["Jeri"],"lineage":"Heather's version of Southern Living's Deviled Egg Potato Salad, by Katie Rosenhouse.","prep":"25 min","cook":"About 20 min","makes":"Serves 6.","ingredients":[["2 lb","Russet potatoes, cut into bite-size chunks"],["8 cups","water"],["","salt, for the cooking water"],["3–4","hard-cooked eggs, peeled","","Store-bought cooked eggs work."],["½ cup","mayonnaise (such as Duke's), plus more to taste"],["⅔ cup","dill relish"],["3 tbsp","Dijon mustard"],["1 tbsp","dill weed"],["","salt and fresh-ground black pepper, to taste"]],"steps":["Put the potatoes, water and a little salt in a large saucepan and bring to a boil over high heat.","Turn the heat to medium-high and simmer, uncovered, until the potatoes are fork-tender. Drain them and let them cool.","Chop the eggs and put them in a large bowl with the potatoes.","Stir together the ½ cup of mayonnaise, the relish, Dijon and dill weed, and season with salt and pepper.","Fold the dressing gently into the potatoes and eggs. Add more mayonnaise a little at a time until it's as creamy as you like.","Serve once it's cooled, or better, chill it in the fridge until it's cold."],"tips":[["Make ahead","It's fine as soon as it cools, but it's best after it's had time in the fridge to get cold."]],"story":"Jeri always says she doesn't eat anybody's potato salad except Heather's.","storyBy":"Alex"},
    {"id":"mac-and-cheese","section":"sides","title":"Mac and Cheese","contributor":null,"byline":"Many cooks, many recipes","photo":"photos/sides-mac-and-cheese.jpg","alt":"Golden mac and cheese in the slow cooker","story":"Mac and cheese is a popular dish, and many in the family make it, each in their own way. Heather and Jeri both make it in the slow cooker.","storyBy":"Alex","versionsTitle":"Ways to make it","versionsNote":"Mac and cheese is a classic that can be made many ways. These are the family's versions. Heather's slow-cooker version is based on a standard Southern recipe, and each cook adjusts it to taste.","versions":[{"who":"Heather","title":"Slow-cooker mac and cheese","note":"Grease a 4-quart slow cooker. Stir together the cooked macaroni, both milks, the melted butter, salt, pepper, eggs and all but ½ cup of the cheese. Scatter the saved cheese and a dash of paprika over the top. Cover and cook on low for about 3 hours 15 minutes, then turn it off, stir well and serve hot. Based on Trisha Yearwood's slow-cooker mac and cheese (Food Network).","ingredients":[["8 oz","elbow macaroni, cooked"],["1 can (12 oz)","evaporated milk"],["1½ cups","whole milk"],["¼ cup (½ stick)","butter, melted"],["1 tsp","salt"],["","a dash of pepper"],["2","large eggs, beaten"],["2 blocks (10 oz each)","sharp cheddar, grated (about 5 cups)"],["","a dash of paprika"],["","cooking spray"]]},{"who":"Jeri","title":"Crock Pot Macaroni and Cheese, from the church cookbook","note":"From a very old church cookbook, Greer's Southern Heritage, that Jeri loves cooking from. Mix everything together except ½ cup of the sharp cheese. Put it into a lightly greased crock pot and sprinkle the saved cheese on top. Cook on low for 3 to 4 hours.","ingredients":[["8 oz","macaroni, cooked and drained"],["1 can (8 oz)","evaporated milk"],["1½ cups","milk"],["1 tsp","salt"],["","black pepper, to taste"],["2 cups","shredded sharp cheese, divided"],["1 cup","shredded mozzarella cheese"],["¼ cup","butter"],["2","eggs"]]},{"who":"Heather","title":"Creamy Macaroni and Cheese, baked","note":"Based on Paula Deen's Creamy Macaroni and Cheese (Paula Deen Celebrates!), with Heather's changes. Heat the oven to 350°F and spray a 13x9 dish. Boil the macaroni about 7 minutes, drain it and put it back in the pot. Stir in 2 cups of the cheese until it melts. Add the eggs, sour cream and butter, and stir until the butter melts. Add the evaporated milk, dry mustard, salt and pepper, then another cup of cheese. Heather likes Colby Jack. Mix until everything is melted and well blended. Pour into the dish, sprinkle the rest of the cheese on top, and bake about 40 minutes, until browned and bubbly. Heather doesn't always add the Cheddar cheese soup, especially when she adds another shredded cheese like Colby Jack. You can put it together a day ahead and keep it covered in the fridge; let it come to room temperature before baking.","ingredients":[["16 oz","elbow macaroni"],["3½ cups","shredded cheese, divided (sharp Cheddar, Colby Jack or both)"],["3","eggs, beaten"],["½ cup","sour cream"],["½ stick (4 tbsp)","butter, cut into pieces"],["1 can (12 oz)","evaporated milk","Or 1 cup whole milk."],["½ tsp","dry mustard"],["½ tsp","salt"],["½ tsp","pepper"],["1 can (10.75 oz)","condensed Cheddar cheese soup (optional)"]]}],"card":{"front":"photos/cards/creamy-mac-and-cheese.jpg","back":null,"label":"Heather's cookbook page, with her notes","extra":[{"src":"photos/cards/crock-pot-mac-and-cheese.jpg","alt":"Jeri's Crock Pot Macaroni and Cheese, from the church cookbook"}]}},
    { id: "fried-apples", time: { prep: 10, cook: 20, wait: 0 },  section: "sides", title: "Fried Apples", contributor: "heather", photo: null, occasions: ["Fall"],
      story: "This goes with pork chops, and it's one of Heather's all-time favorites. She loves to make it in the fall right after we've gone to pick fresh apples in North Carolina.", storyBy: "Alex",
      lineage: "From Southern Living's fried apples recipe.",
      makes: "Serves 4.",
      ingredients: [
        ["4", "apples, cored, peeled and sliced (such as Fuji)"], ["6 tbsp", "unsalted butter, divided"], ["6 tbsp", "light brown sugar"], ["2 tbsp", "white sugar"],
        ["3 tbsp", "cornstarch"], ["¾ cup", "apple cider"], ["2 tsp", "ground cinnamon"], ["½ tsp", "nutmeg"], ["1 tbsp", "lemon juice"], ["1 oz", "bourbon (optional)"]
      ],
      steps: [
        "Mix the brown sugar, white sugar, cinnamon and nutmeg in a small bowl.",
        "Melt 4 tablespoons of the butter in a cast-iron skillet over medium heat. Add the apples, the sugar mixture and the lemon juice, and stir until the apples are coated.",
        "Turn the heat to low. If you're using bourbon, add it now and stir to loosen anything on the bottom of the pan. Cover and simmer 12 to 15 minutes, stirring now and then, until the apples are fork-tender.",
        "While they cook, whisk the apple cider and cornstarch together in a small bowl.",
        "Lift the apples into a large bowl with a slotted spoon, leaving the juices in the skillet. Stir the cider mixture into the juices and simmer 1 to 2 minutes, until it starts to thicken.",
        "Put the apples back in the skillet and stir to coat them.",
        "Add the last 2 tablespoons of butter, cold, and simmer until it melts and the sauce turns syrupy, almost like caramel. Take it off the heat and serve."
      ],
      howWeEatIt: [["With pork chops", "Heather serves these alongside pork chops."]] },
    { id: "pineapple-cheese-casserole", time: { prep: 15, cook: 30, wait: 0 },  section: "sides", title: "Pineapple-Cheese Casserole", contributor: "jeri", photo: null,
      lineage: "From a very old church cookbook, Greer's Southern Heritage. Jeri loves cooking from it, and this is one she likes to make.",
      cook: "30 min or more", convert: { method: "oven", temp: 350, time: [30] },
      makes: "Fills a 3-quart casserole dish.",
      ingredients: [
        ["3 cans (15 oz each)", "pineapple tidbits, drained, juice saved"], ["2 cups", "grated cheddar cheese"], ["1½ sticks", "butter, melted"],
        ["½ to ⅔ cup", "sugar"], ["7 tbsp", "all-purpose flour"], ["1½ tubes", "Ritz crackers, crushed with a rolling pin"]
      ],
      steps: [
        "Spray a 3-quart casserole dish with cooking spray and spread the pineapple in the bottom.",
        "Mix the sugar and flour and sprinkle it over the pineapple.",
        "Pour ¾ cup of the saved pineapple juice over everything.",
        "Layer on the cheese, then the cracker crumbs, then the melted butter.",
        "Bake at 350°F for 30 minutes or more, until the cheese has melted."
      ],
      card: { front: "photos/cards/pineapple-cheese-casserole.jpg", back: null, label: "Page from the church cookbook" } },
    // noPhoto: true makes a page designed to have no photo.
    { id: "asparagus-casserole", time: { prep: 20, cook: 30, wait: 0 },  section: "sides", title: "Asparagus Casserole", contributor: "janet", noPhoto: true,
      cook: "30 min", convert: { method: "oven", temp: 350, time: [30] },
      ingredients: [
        ["1 can", "English peas, drained"], ["1 can", "asparagus, drained"], ["2", "boiled eggs"], ["1 cup", "grated cheese"],
        ["1 can", "cream of mushroom soup"], ["½ can", "milk", "Use the empty soup can to measure."], ["½ cup", "Ritz cracker crumbs"],
        ["½ tsp", "salt"], ["¼ tsp", "pepper"], ["½ stick", "butter"]
      ],
      steps: [
        "Place the drained asparagus in the bottom of a buttered baking dish.",
        "Slice the eggs and layer them over the asparagus, then add a layer of grated cheese.",
        "Add a layer of drained English peas. Dot the peas and asparagus with butter, and sprinkle with salt and pepper.",
        "Mix the milk into the mushroom soup and pour it over everything in the baking dish.",
        "Add another layer of cheese, top with the cracker crumbs, and dot with butter.",
        "Bake at 350°F for 30 minutes."
      ],
      card: { front: "photos/cards/asparagus-casserole.jpg", back: null, label: "Grandmama's card, front and back, 12/99" } },
    { id: "baked-beans", time: { prep: 15, cook: 60, wait: 0 },  section: "sides", title: "Grandmama's Baked Beans", contributor: "betty", noPhoto: true, lineage: "The Grandmama on this card is Betty, Alex and Jon's grandmother.",
      cook: "40–45 min", convert: { method: "oven", temp: 325, time: [40, 45] },
      makes: "Serves 6.",
      ingredients: [
        ["1½ lbs", "ground beef"],
        ["1½ tsp", "salt"],
        ["¼ tsp", "pepper"],
        ["1 clove", "garlic, minced", "", "Garlic powder, as the card says."],
        ["3 tbsp", "cooking oil"],
        ["¼ cup", "chopped onion"],
        ["⅓ cup", "chili sauce"],
        ["½ cup", "tomato juice"],
        ["¼ cup", "diced dill pickles"],
        ["3 drops", "Tabasco"],
        ["½ tsp", "Worcestershire sauce"],
        ["2 cans", "pork and beans (1 lb each)", "Today's cans are usually 15 to 16 oz. Buy 2."]
      ],
      steps: [
        "Combine the beef, salt, pepper and garlic.",
        "Brown in the oil over medium heat.",
        "Add the onion and brown for a few minutes.",
        "Remove from the heat and drain.",
        "Add the remaining ingredients.",
        "Pour into a large baking dish and bake at 325°F for 40 to 45 minutes."
      ],
      card: { front: "photos/cards/baked-beans.jpg", back: null, label: "Handwritten card, front and back" } },
    {"id":"regular-baked-beans","time":{"prep":10,"cook":60,"wait":0},"section":"sides","title":"Regular Baked Beans","contributor":"jane","photo":null,"ingredients":[["1 can (31 oz)","pork and beans","Today's large cans are often 28 oz. Two 16-oz cans also work."],["½ cup","brown sugar"],["½ cup","ketchup"],["1 tbsp","Worcestershire sauce"],["1 tbsp","mustard"],["½","onion"],["2 tbsp","vinegar"],["3 slices","bacon"]],"steps":["Heat the oven to 350°F.","Chop the onion.","In a baking dish, stir together the pork and beans, brown sugar, ketchup, Worcestershire sauce, mustard, onion and vinegar.","Lay the bacon slices across the top.","Bake uncovered for about 1 hour, until the beans are thick and bubbly and the bacon is cooked."],"card":{"front":"photos/cards/regular-baked-beans.jpg","back":null,"label":"Handwritten card"},"cook":"About 1 hr at 350°F (estimate)","convert":{"method":"oven","temp":350,"time":[60]},"tips":[["Oven time","The card has no directions, so the oven temperature and time are an estimate based on typical baked bean recipes."]]},
    { id: "sausage-baked-beans", time: { prep: 15, cook: 75, wait: 0 },  section: "sides", title: "Sausage Baked Beans", contributor: "danny", photo: null,
      cook: "1 hr", convert: { method: "oven", temp: 350, time: [60] },
      ingredients: [
        ["3 cans", "pork and beans"], ["1 small", "onion, chopped"], ["1 lb", "hot sausage"], ["1 tbsp", "yellow mustard"],
        ["2 jars", "apricot baby food", "The small 4-oz jars."], ["⅓ cup", "brown sugar"], ["½ tsp", "chili powder"]
      ],
      steps: [
        "Brown the sausage and onion.",
        "Mix in the other ingredients and pour into a baking pan.",
        "Bake at 350°F for 1 hour."
      ],
      card: { front: "photos/cards/sausage-baked-beans.jpg", back: null, label: "Handwritten card" } },
    { id: "brown-rice", time: { prep: 10, cook: 65, wait: 0 },  section: "sides", title: "Brown Rice", contributor: "janet", photo: null,
      cook: "1 hr", convert: { method: "oven", temp: 300, time: [60] },
      ingredients: [
        ["1 can", "beef bouillon (broth)"], ["1 can", "beef consommé"], ["1 stick", "butter"], ["1", "onion, chopped"],
        ["1 cup", "uncooked rice"], ["1 can", "sliced mushrooms"]
      ],
      steps: [
        "Melt the stick of butter in a 9×13 dish in the oven.",
        "Stir in the rice and onion.",
        "Pour in the bouillon and consommé, add the mushrooms, and stir.",
        "Cook for 1 hour at 300°F."
      ],
      tips: [["From the card", "\"We love this one!\" Mama, 12/99"]],
      card: { front: "photos/cards/brown-rice.jpg", back: null, label: "Grandmama's card, front and back, 12/99" } },
    { id: "jills-pasta-salad", time: { prep: 20, cook: 15, wait: 30, waitFor: "cooling the pasta" },  section: "sides", title: "Jill's Pasta Salad", contributor: "jill", photo: null,
      lineage: "Written out by Grandmama, from her best friend Jill.",
      ingredients: [
        ["1 lb", "box of pasta"], ["1 package", "pepperoni, chopped"], ["1 package", "Monterey Jack cheese, cubed"], ["1", "bell pepper, chopped"],
        ["2", "tomatoes, chopped"], ["", "green or ripe olives, chopped"], ["", "Italian dressing"]
      ],
      steps: [
        "Cook the pasta, drain, and cool.",
        "Add the pepperoni, cheese, bell pepper, tomatoes and olives.",
        "Toss in Italian dressing. You may add seasonings as desired."
      ],
      card: { front: "photos/cards/jills-pasta-salad.jpg", back: null, label: "Grandmama's card, 12/19" } },
    {"id":"sharons-pasta-salad","time":{"prep":20,"cook":15,"wait":30,"waitFor":"cooling the pasta"},"section":"sides","title":"Sharon's Pasta Salad","contributor":"sharon","photo":null,"ingredients":[["1 box","tri-color pasta"],["1 pint","small tomatoes"],["1","cucumber, sliced"],["1","green bell pepper, diced"],["2 cups","chopped broccoli"],["At least ½ cup","pepperoni, cut into half-moons, to taste"],["1 small container","feta or Parmesan cheese"],["1 tbsp","dried Italian seasoning"],["","garlic salt and pepper"],["","your favorite Italian dressing"]],"steps":["Cook the pasta, then add all the vegetables and the pepperoni.","Add the seasonings and as much dressing as you like.","Once the pasta has cooled, stir in the cheese.","Taste and adjust the seasonings."],"tips":[["Add-in","Sharon says olives are good in it if you like them."]],"card":{"front":"photos/cards/sharons-pasta-salad.jpg","back":null,"label":"Sharon's card"}},
    { id: "broccoli-casserole", time: { prep: 15, cook: 50, wait: 0 },  section: "sides", title: "Broccoli Casserole Supreme", contributor: "janet", photo: null,
      cook: "40 min", convert: { method: "oven", temp: 350, time: [40] }, makes: "Serves 8 to 10.",
      ingredients: [
        ["2 pkgs", "frozen chopped broccoli"], ["1 can", "cream of mushroom soup"], ["3 tbsp", "grated onion"], ["2", "eggs, beaten"],
        ["1 cup", "mayonnaise"], ["1 cup", "grated cheese"], ["", "salt and pepper, to taste"],
        ["¼ stick", "butter or margarine, for the topping"], ["1 tube", "crackers (like Ritz), for the topping", "One sleeve."]
      ],
      steps: [
        "Cook the broccoli as directed, then drain and cool.",
        "Combine everything except the topping ingredients.",
        "Pour into a greased casserole dish.",
        "Top with the cracker crumbs and dot with butter.",
        "Bake at 350°F for 40 minutes."
      ],
      tips: [["Lighter", "You can use reduced-fat mayonnaise, cheese and soup to cut the fat in the recipe."]],
      card: { front: "photos/cards/broccoli-casserole.jpg", back: null, label: "Card, front and back" } },
    { id: "squash-casserole", time: { prep: 15, cook: 60, wait: 0 },  section: "sides", title: "Squash Casserole", contributor: "janet", photo: null,
      story: "A favorite loved by many. Mama (Janet) is often asked to bring it anytime there's a family gathering.", storyBy: "Alex",
      cook: "40 min", convert: { method: "oven", temp: 375, time: [40] },
      ingredients: [
        ["2 cups", "cooked squash"], ["¾ stick", "butter"], ["2", "eggs"], ["1 tsp", "salt"], ["½ tsp", "pepper"],
        ["1 cup", "chopped onion"], ["1 cup", "grated cheese"], ["1 cup", "evaporated milk", "A 12-oz can holds 1½ cups."], ["2 cups", "soda cracker crumbs", "Saltines."]
      ],
      steps: [
        "Mash the cooked squash.",
        "Add the other ingredients and mix well.",
        "Pour into a greased 1½-quart baking dish.",
        "Bake at 375°F for 40 minutes."
      ],
      tips: [["From the card", "\"I love you!\" Mama, 12/99"]],
      card: { front: "photos/cards/squash-casserole.jpg", back: null, label: "Grandmama's card, front and back, 12/99" } },
    { id: "green-bean-casserole", time: { prep: 25, cook: 30, wait: 0 },  section: "sides", title: "Home-Style Green Bean Casserole", contributor: "heather", photo: null,
      lineage: "From a magazine clipping in Heather's binder.",
      cook: "25–30 min", convert: { method: "oven", temp: 350, time: [25, 30] }, makes: "Serves 8.",
      ingredients: [
        ["1½ lb", "fresh green beans, trimmed"], ["2 tbsp", "butter"], ["¼ cup", "all-purpose flour"], ["1½ cups", "2% milk"],
        ["½ cup", "nonfat buttermilk"], ["1 tbsp", "ranch dressing mix"], ["2 tsp", "chopped fresh thyme"], ["¼ tsp", "salt"], ["¼ tsp", "pepper"],
        ["1 tsp", "butter, for the mushrooms"], ["1 package (8 oz)", "sliced fresh mushrooms"], ["", "cooking spray"],
        ["1 cup", "French fried onions, crushed"], ["½ cup", "panko breadcrumbs"], ["2", "plum tomatoes, seeded and chopped"]
      ],
      steps: [
        "Heat the oven to 350°F. Boil the green beans in salted water for 4 to 6 minutes, until done the way you like. Drain, cool them in ice water, then drain and pat dry.",
        "Melt 2 tablespoons butter in a Dutch oven over medium heat. Whisk in the flour and cook 1 minute, whisking.",
        "Slowly whisk in the milk and cook, whisking, 3 to 4 minutes, until thick and bubbly. Take it off the heat and whisk in the buttermilk, ranch mix, thyme, salt and pepper.",
        "Melt 1 teaspoon butter in a skillet over medium-high heat. Brown the mushrooms 5 to 8 minutes, then let them stand 5 minutes.",
        "Toss the mushrooms and green beans in the sauce and spread in a 13×9 or 3-quart dish coated with cooking spray.",
        "Mix the fried onions, panko and tomatoes and sprinkle over the top.",
        "Bake at 350°F for 25 to 30 minutes, until golden and bubbly."
      ] },
    /* ---------------- BREADS & BREAKFAST ---------------- */
    { id: "banana-bread", time: { prep: 15, cook: 55, wait: 30, waitFor: "cooling" },  section: "breads-breakfast", title: "Banana Bread", contributor: "heather", photo: null,
      story: "Alex loves fresh, warm Banana Bread with butter; he likes it without any nuts in it. It's one of the best smells ever!", storyBy: "Alex", lovedBy: ["Alex"],
      lineage: "Heather's version, based on Spend With Pennies' classic banana bread, made without nuts.",
      cook: "45–60 min", convert: { method: "oven", temp: 350, time: [45, 60] },
      makes: "One 8×4-inch loaf, about 12 slices.",
      ingredients: [
        ["1⅓ cups", "mashed ripe bananas (about 4 small)"], ["2 cups", "all-purpose flour"], ["1 tsp", "baking soda"], ["½ tsp", "salt"], ["½ tsp", "cinnamon"],
        ["½ cup", "unsalted butter, softened (or vegetable oil)"], ["½ cup", "brown sugar"], ["¼ cup", "granulated sugar"], ["2 large", "eggs, at room temperature"], ["1 tsp", "vanilla extract"]
      ],
      steps: [
        "Heat the oven to 350°F. Grease and flour an 8×4-inch loaf pan, or line it with parchment.",
        "Whisk the flour, baking soda, salt and cinnamon together in a small bowl.",
        "In a bigger bowl, beat the butter and both sugars with a hand mixer until fluffy, about 2 minutes. Beat in the eggs one at a time, then the vanilla, and stir in the bananas.",
        "Stir in the flour mixture just until it's mixed. Don't overmix.",
        "Pour it into the pan and bake 45 to 60 minutes, until a toothpick in the center comes out clean. If the top browns too fast, lay a piece of foil over it.",
        "Cool 5 minutes in the pan, then turn it out onto a rack. It slices best once it's cool, but it's hard to wait."
      ],
      tips: [["Ripen bananas fast", "Bake whole bananas at 350°F for about 15 minutes, until the peels turn black. Let them cool before mashing."], ["Serve it warm", "Alex likes it warm with butter."]],
      versionsTitle: "The family card", versionsNote: "The older version from the binder page and Grandmama's card, with nuts.",
      versions: [
        { who: "Grandmama", title: "Banana Bread from the card", note: "Cream the butter and sugar, then beat in the eggs. Add the bananas and the rest of the ingredients. Grease and flour 1 large or 2 small loaf pans, pour in the batter and bake about 1 hour at 300°F, or until done.",
          ingredients: [["1 stick", "butter"], ["1 cup", "sugar"], ["2", "eggs"], ["3", "bananas, smashed"], ["2 cups", "flour"], ["1 tsp", "baking soda"], ["1 tsp", "vanilla"], ["1 cup", "chopped nuts"], ["1 tsp", "baking powder"]] }
      ],
      card: { front: "photos/cards/banana-bread.jpg", back: "photos/cards/banana-bread-mama-card.jpg", label: "Binder page, and Grandmama's card" } },
    { id: "pumpkin-bread", time: { prep: 15, cook: 65, wait: 30, waitFor: "cooling" },  section: "breads-breakfast", title: "Pumpkin Bread", contributor: "heather", photo: null,
      story: "Another of Heather's favorite fall recipes (it can be made into muffins, too).", storyBy: "Alex",
      cook: "60–70 min", convert: { method: "oven", temp: 350, time: [60, 70] },
      makes: "One 9×5-inch loaf.",
      ingredients: [
        ["1 can (15 oz)", "pumpkin purée"], ["2 large", "eggs"], ["1¾ cups", "all-purpose flour"], ["½ tsp", "baking powder"], ["1 tsp", "baking soda"],
        ["½ cup", "light brown sugar, packed"], ["1 tsp", "ground cinnamon"], ["1 tbsp", "pumpkin pie spice"], ["½ tsp", "salt"], ["2 tsp", "vanilla extract"],
        ["1 cup", "white sugar"], ["½ cup", "oil"]
      ],
      steps: [
        "Heat the oven to 350°F and grease a 9×5-inch loaf pan.",
        "Whisk the flour, baking powder, baking soda, cinnamon, pumpkin pie spice and salt in a bowl.",
        "In a large bowl, whisk the pumpkin, eggs, oil, both sugars and vanilla until smooth.",
        "Stir the flour mixture into the pumpkin mixture just until no dry flour shows.",
        "Pour it into the pan and bake 60 to 70 minutes, until a toothpick in the center comes out clean.",
        "Cool 10 minutes in the pan, then turn it out onto a rack to finish cooling."
      ],
      tips: [["As muffins", "Fill lined muffin cups about three-quarters full and bake at 350°F for 20 to 25 minutes, until a toothpick comes out clean."], ["Oven and pan", "The recipe didn't give an oven temperature or pan, so these use the standard 350°F and a 9×5 loaf pan for pumpkin bread."]] },
    {"id":"breakfast-casserole","time":{"prep":20,"cook":20,"wait":5,"waitFor":"standing"},"section":"breads-breakfast","title":"Breakfast Casserole","contributor":"jeri","photo":null,"howWeEatIt":[["With hot sauce","Alex says it's great with Texas Pete sprinkled on top."]],"cook":"20 min","convert":{"method":"oven","temp":400,"time":[20]},"ingredients":[["4–6","eggs, beaten"],["¾ cup","milk"],["¼ tsp","salt"],["¼ tsp","pepper"],["2 cups","mozzarella"],["8-oz can","crescent rolls"],["1 lb","mild ground sausage, cooked"]],"steps":["Line a 13×9 pan with the crescent rolls, pressed into the bottom and up the sides.","Sprinkle the sausage and cheese over the rolls.","Pour the remaining ingredients over the sausage.","Bake at 400°F for 20 minutes, until the middle is set. Let stand 5 minutes before serving."],"tips":[["Another way","Bake at 375°F for 30 minutes instead. Cover the edges of the crust with foil so they don't over-brown, and bake until the middle is fully set."]],"card":{"front":"photos/cards/breakfast-casserole.jpg","back":null,"label":"Handwritten card"}},
    {"id":"breakfast-burritos","time":{"prep":10,"cook":30,"wait":0},"section":"breads-breakfast","title":"Breakfast Burritos","contributor":"heather","photo":"photos/breakfast-burritos.jpg","alt":"Toasted breakfast burritos stacked on a platter beside crispy bacon","story":"Ella and Alex both really love these.","storyBy":"Alex","lovedBy":["Ella","Alex"],"ingredients":[["1½ tbsp","vegetable or canola oil"],["4 cups","frozen Potatoes O'Brien (with onions and peppers)"],["¾ tsp","salt"],["⅓ tsp","black pepper"],["2½ tbsp","butter"],["10","large eggs"],["2½ tbsp","milk or water (optional, for fluffier eggs)"],["2 cups","shredded cheddar or Mexican blend cheese (¼ cup per burrito)"],["8","large (10-inch) burrito-size flour tortillas"],["¾ lb","cooked, crumbled breakfast sausage or bacon (optional)"]],"steps":["Heat the oil in a large skillet and cook the Potatoes O'Brien with the salt and pepper until they're hot and browned. Depending on your skillet, you may need to cook them in batches.","Melt the butter in a pan. Whisk the eggs with the milk or water, if you're using it, and scramble them.","Gently warm the tortillas in the microwave.","Fill each tortilla with eggs and potatoes, add ¼ cup of cheese and any sausage or bacon, and roll it up.","Heat the burritos in a lightly oiled pan, turning them, until they're hot through and browned and crispy outside."],"tips":[["Toppings","Salsa, sour cream or sliced avocado."],["Make ahead","Cook the fillings, roll them in the tortillas, and keep them in a container in the refrigerator. They're ready to heat up for breakfast over the next couple of days."]],"makes":"Makes 8 burritos."},
    /* ---------------- DESSERTS ---------------- */
    {
      id: "hersheys-cake", time: { prep: 15, cook: 25, wait: 60, waitFor: "cooling before frosting" }, 
      section: "desserts",
      title: "Hershey's Cake",
      contributor: ["jon", "ella"],
      cookPhotos: { jon: "photos/hersheys-cake-july-4th.jpg" },
      lineage: "Jon's recipe, now made by Ella, who made it her own. Its original name is Swiss Chocolate Cake, but it's usually called the Hershey Bar Cake.",
      occasions: ["Birthday", "Fourth of July"],
      spicy: false,
      photo: "photos/hersheys-cake.jpg",
      photoCredit: { text: "Ella's cake", contributor: "ella" },
      morePhotos: [{ src: "photos/desserts-cookies-and-cream-cake.jpg", alt: "Hershey's Cake sliced to show the dark chocolate layers", caption: "Sliced, with a Hershey's bar on top." }],
      alt: "A tall cake with cookies-and-cream style frosting, topped with chocolate shavings",
      story: "My favorite! I love when Ella bakes it for my birthday. She got the recipe from Jon and made it her own.",
      storyBy: "Alex",
      lovedBy: ["Alex", "Kara"],
      cook: "20–25 min", convert: { method: "oven", temp: 350, time: [20, 25] },
      ingredients: [
        ["1 box", "Swiss chocolate cake mix", "", "Any chocolate cake mix, or dark chocolate for a richer cake."], ["1 box (3.75 oz)", "instant vanilla pudding"], ["1½ cups", "milk"], ["½ cup", "vegetable oil"], ["3", "eggs"],
        ["8 oz", "cream cheese, softened, for the frosting", "One 8-oz block."], ["¾ cup", "powdered sugar, for the frosting"], ["½ cup", "regular sugar, for the frosting"],
        ["12 oz", "Cool Whip, for the frosting", "One 12-oz carton."], ["5", "Hershey bars: 4 grated into the frosting, 1 grated on top"]
      ],
      steps: [
        "Mix the cake mix, pudding mix, milk, oil and eggs until blended, then beat on medium for 2 minutes.",
        "Pour into 3 greased and floured 9-inch round cake pans, or one 9×13 pan.",
        "Bake at 350°F for 20 to 25 minutes. Cool completely.",
        "For the frosting, beat the cream cheese and both sugars until blended.",
        "Beat in the Cool Whip.",
        "Fold in the grated Hershey bars (a food processor makes quick work of grating them).",
        "Frost the cooled cake and grate the last bar over the top."
      ],
      tips: [["Dark chocolate", "The typed recipe's own note: use a dark chocolate cake mix, chocolate pudding mix and Hershey's Special Dark bars if you love dark chocolate. Stick with the original for milk chocolate."],
        ["Fourth of July", "Bake it in a 9×13 and decorate the top like a flag. There's a photo in the Additional Photos appendix."]],
      card: { front: "photos/cards/hersheys-cake.jpg", back: "photos/cards/hersheys-swiss-chocolate-cake.jpg", label: "Handwritten page from Grandmama, and the typed Swiss Chocolate Cake recipe" }
    },
    { id: "snickers-cake", time: { prep: 15, cook: 35, wait: 30, waitFor: "cooling" },  section: "desserts", title: "Snickers Cake", contributor: "janet", photo: "photos/snickers-cake.jpg", alt: "A Snickers cake in a glass baking dish",
      cook: "35 min",
      story: "Snickers Cake has long been a family favorite. Grandmama has been baking it for years, and so have Jon and Alex. Alex's coworkers love when he brings it to work, and they ask for it at least once a year.",
      storyBy: "Alex",
      lovedBy: ["Grandmama", "Pap", "Jon", "Alex", "Ella", "Jenna"],
      ingredients: [
        ["1 box", "German chocolate cake mix", "Plus what the box calls for."], ["1 bag", "caramels", "An 11-oz bag."], ["1 stick", "butter"], ["¾ cup", "semi-sweet chocolate chips"],
        ["⅓ cup", "milk"], ["1 cup", "chopped nuts"]
      ],
      steps: [
        "Make the cake batter as directed. Grease a 9×13 pan and pour in half the batter.",
        "Bake 10 to 15 minutes at 350°F.",
        "Melt the caramels, butter and milk in a saucepan and pour over the cake.",
        "Sprinkle the chocolate chips and nuts on top, then top with the remaining batter.",
        "Bake 15 minutes at 350°F, then 5 minutes at 325°F."
      ],
      tips: [["No shame", "There's no shame, and no problem, with just adding the entire bag of chocolate chips!"]],
      card: { front: "photos/cards/snickers-cake.jpg", back: null, label: "Handwritten card" } },
    { id: "chess-cookies", time: { prep: 15, cook: 50, wait: 0 },  section: "desserts", title: "Chess Cookies", contributor: "janet", photo: null, lovedBy: ["Jeri"],
      lineage: "Grandmama's chess cookies. The printed page calls them Chess Cake, but in the family they're Chess Cookies.",
      cook: "50 min", convert: { method: "oven", temp: 350, time: [50] },
      ingredients: [
        ["1 box", "Duncan Hines yellow cake mix"], ["1 stick", "margarine, melted"], ["1", "egg"],
        ["3", "eggs"], ["1 package (8 oz)", "cream cheese, softened"], ["1 box", "confectioners' sugar"]
      ],
      steps: [
        "Mix the cake mix, melted margarine and 1 egg together until it's like a dough. Press it into an oblong baking dish.",
        "In a blender, mix the 3 eggs, the cream cheese and the confectioners' sugar.",
        "Pour it over the bottom layer.",
        "Bake at 350°F for 50 minutes."
      ],
      card: { front: "photos/cards/chess-cookies.jpg", back: null, label: "Printed recipe page, titled Chess Cake" } },
    { id: "strawberry-cake", time: { prep: 35, cook: 20, wait: 60, waitFor: "cooling before frosting" },  section: "desserts", title: "Strawberry Cake", contributor: ["kim", "heather"], photo: "photos/strawberry-cake.jpg", alt: "A two-layer strawberry cake with pink strawberry frosting and one fresh strawberry on top",
      lineage: "From Heather's Aunt Kim, corrected with a Paula Deen recipe.",
      cook: "20 min", convert: { method: "oven", temp: 350, time: [20] },
      ingredients: [
        ["1 box", "white cake mix"], ["4", "eggs"], ["2 tbsp", "flour"], ["½ cup", "oil"], ["¼ cup", "water"], ["1 pkg (3 oz)", "strawberry Jell-O"],
        ["1 pkg (15 oz)", "frozen strawberries, mashed or puréed", "Half goes in the cake, half in the frosting."],
        ["¼ cup", "butter, softened, for the frosting"], ["8 oz", "cream cheese, softened, for the frosting"], ["1 tsp", "vanilla, for the frosting"], ["7 cups", "confectioners' sugar, for the frosting", "A 2-lb bag holds about 7½ cups."]
      ],
      steps: [
        "Mix the Jell-O, water, cake mix, half the puréed strawberries, eggs, oil and flour.",
        "Pour into 2 greased and floured cake pans. Bake at 350°F for 20 minutes.",
        "For the frosting, beat the butter and cream cheese until creamy. Beat in ¼ cup strawberries and the vanilla.",
        "Gradually add the confectioners' sugar."
      ],
      tips: [["Quicker frosting", "The page also has a simpler one: soften 1 stick of butter, gradually add powdered sugar and the other half of the strawberries. If the icing is too stiff, add milk."]],
      card: { front: "photos/cards/strawberry-cake.jpg", back: null, label: "Handwritten card" } },
    { id: "pecan-pie", time: { prep: 10, cook: 45, wait: 60, waitFor: "cooling" },  section: "desserts", title: "Pecan Pie", contributor: ["evelyn", "heather"], photo: null, lineage: "Granny L.'s recipe, now made by Heather.",
      cook: "45 min", convert: { method: "oven", temp: 325, time: [45] },
      makes: "Makes 2 large pies.",
      ingredients: [
        ["4", "eggs"],
        ["1¼ cups", "sugar"],
        ["1 cup", "white Karo syrup", "", "Any light corn syrup."],
        ["¾ stick", "oleo (margarine)", "", "Butter. The card's own steps say butter."],
        ["¼ tsp", "salt"],
        ["1½ cups", "pecans, chopped"],
        ["1½ tsp", "vanilla flavoring"],
        ["2", "unbaked pastry shells", "Not written on the card, but the steps call for them."]
      ],
      steps: [
        "Beat the eggs, sugar, syrup and salt.",
        "Stir in the butter, vanilla and pecans.",
        "Pour into the pastry shells and bake at 325°F for 45 minutes, or until done."
      ],
      card: { front: "photos/cards/pecan-pie.jpg", back: null, label: "Handwritten card" } },
    { id: "congo-squares", time: { prep: 15, cook: 25, wait: 60, waitFor: "cooling before cutting" },  section: "desserts", title: "Congo Squares", contributor: "janet", photo: "photos/congo-squares.jpg", alt: "A pan of golden Congo squares studded with chocolate chips",
      cook: "25 min", convert: { method: "oven", temp: 350, time: [25] },
      ingredients: [
        ["1½ sticks", "butter, softened"], ["1 box (16 oz)", "light brown sugar"], ["3", "eggs"], ["2⅔ cups", "self-rising flour"],
        ["12 oz", "package chocolate chips"], ["1 cup", "chopped pecans (optional)"]
      ],
      steps: [
        "Heat the oven to 350°F.",
        "Cream the butter and sugar together.",
        "Beat in the eggs one at a time, alternating with the flour.",
        "Mix in the chocolate chips and pecans.",
        "Pour into a well-greased and floured 9×13 baking dish and bake for 25 minutes. They will look like they are not done.",
        "Cool completely before cutting."
      ],
      card: { front: "photos/cards/congo-squares.jpg", back: "photos/cards/congo-squares-mama-card.jpg", label: "Binder page, and Grandmama's card (12/99)" } },
    { id: "peanut-butter-balls", time: { prep: 45, cook: 10, wait: 30, waitFor: "chilling" },  section: "desserts", title: "Peanut Butter Balls", contributor: "heather", photo: "photos/peanut-butter-balls.jpg", alt: "A tray of peanut butter balls on wax paper, the first few dipped in white chocolate, beside a stove at Christmas",
      ingredients: [
        ["1 jar (16 oz)", "peanut butter"], ["1 cup", "butter, softened"], ["1½ packages (16 oz each)", "powdered sugar"],
        ["2 cups (12 oz)", "semi-sweet chocolate morsels"], ["2 tbsp", "shortening"]
      ],
      steps: [
        "Beat the peanut butter and butter until blended. Gradually add the sugar.",
        "Roll into balls.",
        "In a double boiler, melt the chocolate with the shortening. Block chocolate can also be used.",
        "Dip the balls in chocolate and refrigerate until ready to use."
      ],
      story: "A holiday favorite, dipped in milk chocolate, dark chocolate or white chocolate. They're great with or without coconut, but without is how they're usually made.",
      storyBy: "Alex",
      lovedBy: ["Alex, dipped in white chocolate"],
      occasions: ["Christmas"],
      tips: [["White chocolate", "They're just as good dipped in white chocolate, like the batch in the photo."], ["Shortening", "It thins the chocolate. The coating will be harder if you leave it out."], ["From the page", "Normally I cut this recipe in half!"]],
      card: { front: "photos/cards/peanut-butter-balls.jpg", back: null, label: "Handwritten card" } },
    { id: "ritz-peanut-butter-sandwiches", time: { prep: 30, cook: 5, wait: 20, waitFor: "letting the chocolate set" },  section: "holidays", title: "White Chocolate Ritz Peanut Butter Sandwiches", contributor: "heather", photo: "photos/ritz-peanut-butter-sandwiches.jpg", alt: "Ritz cracker and peanut butter sandwiches dipped in white chocolate", occasions: ["Christmas"],
      story: "A holiday favorite, and something the family looks forward to every Christmas. The peanut butter and crackers bring the salty, and the white chocolate brings the sweet, so you get salty and sweet together. They're easy to make a lot of at one time, so you can pack them up and share them.", storyBy: "Alex",
      lovedBy: ["Drew", "Jon", "Alex"],
      ingredients: [
        ["", "Ritz crackers"],
        ["", "creamy Jif peanut butter"],
        ["", "white chocolate bark"]
      ],
      steps: [
        "Spread peanut butter on a Ritz cracker and top it with a second cracker. Make a bunch of these little sandwiches.",
        "Melt the white chocolate bark in a double boiler until it's completely melted.",
        "Dip each sandwich in the white chocolate.",
        "Set them on wax paper to cool and dry."
      ],
      morePhotos: [ { src: "photos/ritz-peanut-butter-sandwiches-2.jpg", alt: "More white-chocolate-dipped Ritz peanut butter sandwiches", caption: "" } ] },
    { id: "german-chocolate-cake", time: { prep: 30, cook: 30, wait: 60, waitFor: "cooling before frosting" },  section: "desserts", title: "German Chocolate Cake", contributor: ["virginia", "jon"], photo: "photos/german-chocolate-cake.jpg", focus: "50% 0%", alt: "A German chocolate cake with coconut-pecan frosting on top and chocolate frosting on the sides",
      lineage: "The frosting is Grandmama Hollis's (Virginia's), written out by Grandmama in 12/99. Jon makes the cake.",
      story: "German chocolate cake was a favorite of Danny's, but Janet and Jon have always loved it, too. Virginia (Grandmama Hollis) used to make it.",
      storyBy: "Alex",
      lovedBy: ["Danny", "Grandmama", "Jon"],
      ingredients: [
        ["1 box", "German chocolate cake mix", "Plus what the box calls for."],
        ["1 cup", "evaporated milk, for the frosting"], ["1 cup", "sugar, for the frosting"], ["3", "egg yolks, for the frosting"], ["½ cup", "butter, for the frosting"], ["1 tsp", "vanilla, for the frosting"],
        ["1⅓ cups", "coconut, for the frosting"], ["1 cup", "chopped pecans, for the frosting"]
      ],
      steps: [
        "Bake the German chocolate cake layers and let them cool.",
        "For the frosting, combine the evaporated milk, sugar, egg yolks, butter and vanilla in a saucepan.",
        "Cook and stir over medium heat until it thickens.",
        "Add the coconut and pecans. Beat until thick enough to spread.",
        "Spread between the layers and on top of the cake."
      ],
      tips: [["Boxed cake is fine", "A boxed German chocolate cake mix works fine if you don't want to make the cake by hand."]],
      card: { front: "photos/cards/german-chocolate-frosting.jpg", back: null, label: "Grandmama Hollis' German Chocolate Frosting, in Grandmama's hand (12/99)" } },
    {"id":"cookie-cake","time":{"prep":20,"cook":16,"wait":30,"waitFor":"cooling"},"section":"desserts","title":"Very Super-Specific Metric Cookie Cake","contributor":"jon","photo":"photos/cookie-cake.jpg","alt":"A birthday cookie cake decorated with pink frosting flowers","makes":"Makes one 14×20 sheet.","ingredients":[["271 g","butter"],["320 g","brown sugar"],["120 g","white sugar"],["477.6 g","flour"],["420 g","chocolate chips"],["3.6 (180 g)","large eggs"],["18 mL","vanilla extract"],["6 mL","baking soda"],["6 mL","cornstarch"],["3 mL","salt","The number is smudged on the card. 3 mL (about ½ tsp) is the best reading."],["1 cup","unsalted butter, room temperature, for the vanilla buttercream"],["3½ cups","powdered sugar, for the buttercream"],["2 tsp","pure vanilla extract, for the buttercream"],["2 tbsp","whole milk or heavy cream, for the buttercream"],["","pinch of salt, for the buttercream"],["2 lb","confectioners' sugar, for the Double Doozie filling"],["2 tbsp","butter, softened, for the filling"],["1 cup","Crisco, for the filling"],["1 tsp","vanilla, for the filling"],["½ tsp","salt, for the filling"],["12 tbsp","milk, plus more if needed, for the filling"]],"tips":[["By weight","The card measures the cookie by weight (grams and milliliters), so a kitchen scale helps. The vanilla buttercream is for decorating."]],"card":{"front":"photos/cards/cookie-cake.jpg","back":null,"label":"Recipe card"},"cook":"14 to 16 min at 350°F","steps":["Heat the oven to 350°F.","Mix the cookie dough and spread it in the pan.","Bake 14 to 16 minutes.","Let it cool completely before decorating with the buttercream."]},
    {"id":"ellas-cookie-cake","time":{"prep":15,"cook":13,"wait":60,"waitFor":"cooling before frosting"},"section":"desserts","title":"Ella's Cookie Cake","contributor":"ella","photo":"photos/ellas-cookie-cake.jpg","lineage":"A different recipe from Jon's. Based on the cookie cake recipe from the Design Eat Repeat blog.","cook":"12–14 min","convert":{"method":"oven","temp":350,"time":[12,14]},"makes":"One 11- to 11½-inch round cookie cake, about 12 slices.","ingredients":[["½ cup (1 stick)","unsalted butter, melted"],["½ cup","light brown sugar, packed"],["¼ cup","granulated sugar"],["1 large","egg"],["1½ tsp","vanilla extract"],["½ tsp","baking soda"],["¼ tsp","baking powder"],["¼ tsp","salt"],["1½ cups","all-purpose flour"],["1 cup","semi-sweet chocolate chips (half chopped, half whole)"],["¼ cup (½ stick)","unsalted butter, softened, for the frosting"],["1¼ cups","powdered sugar, for the frosting"],["¾ tsp","vanilla extract, for the frosting"],["","pinch of salt, for the frosting"],["1–2 tbsp","milk, for the frosting"],["","sprinkles, for decorating"]],"steps":["Heat the oven to 350°F. Grease an 11½-inch round metal pan, or line it with parchment so the cookie comes out easily.","Chop half the chocolate chips into small bits and leave the rest whole.","Melt the butter just until it's liquid, not hot. In a large bowl, stir it with both sugars using a spatula, not a mixer.","Stir in the egg and vanilla, then the baking soda, baking powder and salt.","Add the flour and stir until no dry flour shows, then fold in all the chocolate.","Work quickly, because the dough firms up as the butter cools. Drop it into the pan in small pieces and press it into an even layer about ½ inch thick, out to the edges.","Bake 12 to 14 minutes, until the top is lightly browned and the middle looks just set. Don't overbake, or it turns crunchy.","Let it cool completely in the pan on a rack. Run a knife around the edge, turn it out onto a platter, peel off any parchment, and flip it onto the serving plate.","For the frosting, beat the softened butter about 2 minutes until smooth. On low speed, add the powdered sugar a little at a time, then the vanilla and salt. Add milk a tablespoon at a time and beat on high 2 to 3 minutes until it's creamy enough to pipe.","Pipe the frosting around the edge with a large star tip and add sprinkles right away, before the frosting sets."],"tips":[["No round pan?","A 9x13 metal pan works too. The cookie is thinner, so start checking it at 12 minutes."],["More frosting","The frosting covers a border. Double it to frost the top or write a message."]],"alt":"Ella's double-decker cookie cake on a metal tray, frosted with Class 2025 and piped flowers"},
    { id: "chocolate-chip-cookies", time: { prep: 15, cook: 13, wait: 30, waitFor: "chilling the dough" },  section: "desserts", title: "The \u201cWorst\u201d Chocolate Chip Cookies", contributor: ["jon", "ella"], photo: "photos/chocolate-chip-cookies.jpg", alt: "Rows of chocolate chip cookies cooling on parchment",
      lineage: "Adapted from Sugar Spun Run's \u201cWorst\u201d Chocolate Chip Cookies. The worst part is having to chill the dough.",
      cook: "13 min", convert: { method: "oven", temp: 350, time: [13] }, makes: "Makes about 32 large cookies.",
      ingredients: [
        ["1 cup", "unsalted butter, melted and cooled until no longer warm"], ["1½ cups", "light brown sugar, firmly packed"], ["½ cup", "granulated sugar"],
        ["2", "large eggs, room temperature if you can"], ["1 tsp", "vanilla extract"], ["¼ cup", "maple syrup", "", "Honey, corn syrup or golden syrup give the same texture, but not the same flavor."],
        ["3⅓ cups", "all-purpose flour"], ["2 tsp", "cornstarch"], ["1 tsp", "baking powder"], ["1 tsp", "baking soda"], ["1 tsp", "salt"],
        ["2 cups", "chocolate chips (half regular, half mini semi-sweet)"]
      ],
      steps: [
        "Stir the melted butter and both sugars together in a large bowl.",
        "Add the eggs one at a time, stirring after each, then stir in the vanilla and maple syrup.",
        "In another bowl, whisk the flour, cornstarch, baking powder, baking soda and salt.",
        "Add the dry mix to the wet a little at a time, stirring until combined. Stir in the chocolate chips.",
        "Cover and chill the dough at least 30 minutes, or up to 3 days.",
        "Heat the oven to 350°F and line cookie sheets with parchment.",
        "Roll about 2 tablespoons of dough into balls a little taller than they are wide, and set them 2 inches apart.",
        "Bake about 13 minutes, until the edges are just turning golden. They'll look a little underdone.",
        "Cool completely on the cookie sheet. Press a few extra chips on top while warm, if you like."
      ],
      tips: [
        ["Butter temperature", "If the butter is too hot, the dough gets runny and the cookies greasy. Melt it in short bursts, then let it sit 5 minutes."],
        ["Don't skip the maple syrup", "It's what makes these the \u201cworst.\u201d Real maple syrup makes slightly flatter cookies, pancake syrup slightly thicker ones."],
        ["Longer chill", "The cookies look and taste even better after a longer chill. Let cold dough sit out a bit until it's scoopable."],
        ["Batches", "Keep the dough in the fridge between batches, and never put dough on a hot cookie sheet."],
        ["Storing", "Keep cookies airtight at room temperature up to a week. Scooped dough balls freeze for up to 6 months."]
      ] },
    {"id":"neiman-marcus-cookies","time":{"prep":30,"cook":10,"wait":0},"section":"holidays","lovedBy":["Ella"],"story":"My daughter and I had finished a salad at the Neiman-Marcus Cafe in Dallas and decided to have a small dessert. Because our family members are such “Cookie Monsters,” we decided to try the Neiman-Marcus Cookie. It was so good that I asked if they would give me the recipe. The waitress said with a frown, “I’m afraid not.” “Well,” I said, “would you let me buy the recipe?” With a cute smile, she agreed. I asked how much, and she responded, “Two fifty.” I said with approval, “Just add it to my tab.”\n\nThirty days later I received my statement from Neiman-Marcus and it was $285.00. I looked again and remembered I had only spent $9.95 for two salads and about $20 for a scarf. As I glanced at the bottom of the statement, I saw the entry, “Cookie Recipe – $250.00.” Boy, was I upset! I called Neiman’s accounting office and told them the waitress said it was “two fifty” and I did not realize she meant $250 for a cookie recipe.\n\nI asked them to take back the recipe and reduce my bill, but they said they were sorry, but all recipes were this expensive so not just anyone could duplicate the bakery recipes, and the bill would stand. I thought of how I could try to get my money back. I just said, “Okay, you folks got my $250 and now I’m going to have $250 worth of fun.” I told her that I was going to see to it that every cookie lover will have a $250 recipe from Neiman-Marcus for nothing. She replied, “I wish you wouldn’t do this!” I said, “I’m sorry, but this is the only way I feel I can get even and I will.” So here it is, please pass it on to someone else or run a few copies. I paid for it, so now you can have it for free!","storyBy":"“Expensive Lesson – $250.00 Cookie Recipe,” a message board post from 1992","title":"Neiman Marcus Cookies","contributor":"janet","photo":"photos/neiman-marcus-cookies.jpg","alt":"A pile of Neiman Marcus cookies, studded with chocolate chips and chopped nuts","lineage":"From the “$250 cookie recipe” story that was passed around in the 1990s.","cook":"10 min per batch","convert":{"method":"oven","temp":375,"time":[10]},"makes":"Makes about 112 cookies. The recipe can be halved.","ingredients":[["2 cups","butter"],["2 cups","sugar"],["2 cups","brown sugar"],["4","eggs"],["2 tsp","vanilla"],["4 cups","flour"],["5 cups","oatmeal, blended to a fine powder"],["1 tsp","salt"],["2 tsp","baking powder"],["2 tsp","baking soda"],["24 oz","chocolate chips"],["1 bar (8 oz)","Hershey bar, grated"],["3 cups","chopped nuts"]],"steps":["Measure the oatmeal and blend it in a blender to a fine powder.","Cream the butter and both sugars. Add the eggs and vanilla.","Mix in the flour, oatmeal, salt, baking powder and baking soda.","Add the chocolate chips, grated Hershey bar and nuts.","Roll into balls and place 2 inches apart on a cookie sheet.","Bake 10 minutes at 375°F."],"tips":[["Half batch","The margins of the page have the halved amounts written in: 1 cup butter, 1 cup sugar, 1 cup brown sugar, 2 eggs, 1 tsp vanilla, 2 cups flour, 2½ cups oatmeal, ½ tsp salt, 1 tsp each baking powder and soda, 12 oz chips, a 4-oz Hershey bar and 1½ cups nuts."]],"card":{"front":"photos/cards/neiman-marcus-cookies.jpg","back":null,"label":"The typed $250 cookie story and recipe"},"howWeEatIt":[["At Christmas","Ella says Grandmama isn't welcome at Christmastime unless she brings these cookies. She's mostly joking."]]},
    { id: "banana-bread-cookies", time: { prep: 15, cook: 12, wait: 0 },  section: "desserts", title: "Banana Bread Cookies", contributor: "jenna", photo: null,
      cook: "12 min", convert: { method: "oven", temp: 350, time: [12] },
      ingredients: [
        ["1", "ripe banana"], ["½ cup", "melted butter"], ["½ cup", "light brown sugar"], ["½ cup", "sugar"], ["1", "egg yolk"], ["1 tsp", "vanilla"],
        ["1⅓ cups", "flour"], ["½ tsp", "baking soda"], ["2 tsp", "cinnamon"], ["½ tsp", "salt"], ["", "chocolate chips"]
      ],
      steps: [
        "Heat the oven to 350°F.",
        "Combine the banana, butter and both sugars.",
        "Add the egg yolk and vanilla.",
        "Add the flour, salt, baking soda and cinnamon, then the chocolate chips.",
        "Scoop 1-inch balls 2 inches apart onto parchment paper.",
        "Bake 12 minutes."
      ],
      card: { front: "photos/cards/banana-bread-cookies.jpg", back: null, label: "Jenna's card" } },
    {"id":"twelve-layer-cake","time":{"prep":30,"cook":90,"wait":60,"waitFor":"cooling and stacking"},"section":"holidays","title":"12-Layer Chocolate Cake","contributor":["janet","jon","heather","ella"],"photo":"photos/cover-layer-cake.jpg","portrait":true,"alt":"A tall twelve-layer cake with chocolate icing, one slice cut away","lineage":"Grandmama's recipe, passed to Jon and Heather, and now to Ella.","story":"There's a reason this recipe is the one featured on the cover of the book. It's a time-consuming recipe to make, but it is beautiful, has a homemade taste that simply cannot be replicated by anything store-bought, and carries the special deliciousness of knowing it only comes around once a year.","storyBy":"Alex","lovedBy":["Everyone, especially Kara"],"cook":"10 min per layer","convert":{"method":"oven","temp":375,"time":[10]},"makes":"Makes 11 thin layers.","ingredients":[["1 box","butter cake mix"],["1½ cups","self-rising flour"],["1 cup","sugar"],["2 cups","milk"],["8 oz","sour cream"],["2 sticks","butter"],["6","eggs"],["4½ tbsp","cocoa, for the frosting"],["6 cups","sugar, for the frosting"],["½ tsp","salt, for the frosting"],["7½ oz","evaporated milk, for the frosting"],["3","eggs, for the frosting"],["18 tbsp","margarine (2¼ sticks), for the frosting"],["1½ tbsp","white corn syrup, for the frosting"],["2 tsp","vanilla, for the frosting"]],"steps":["Cream the butter and sugar until light and creamy. Beat in the eggs one at a time.","Stir the cake mix and flour together. With the mixer on low, add the dry ingredients alternately with the milk and sour cream.","Spray 9-inch pans and put 1 cup of batter in each. Bake at 375°F for 10 minutes. It makes 11 layers. Let them cool.","For the Iron Skillet Chocolate Frosting, mix the cocoa, sugar and salt. Put the eggs in the skillet and mix in the dry ingredients.","Add the milk, margarine, syrup and vanilla. Cook over medium heat until it starts to boil and the sugar dissolves.","Punch holes in each layer with a fork and spread icing between them as you stack. When you reach the top, beat the icing a little with a mixer and frost the top and sides."],"tips":[["Frosting amount","You have to make 1½ times the icing recipe for 10 or more layers. The frosting list here is already 1½ times."],["Stacking","Alternate putting the cake layers bottom side up, then top side up."],["Single batch frosting","3 tbsp cocoa, 4 cups sugar, ¼ tsp salt, 5 oz evaporated milk, 2 eggs, 1½ sticks margarine, 1 tbsp white syrup and 1 tsp vanilla, as Grandmama's card has it."]],"card":{"front":"photos/cards/thin-layer-chocolate-cake.jpg","back":"photos/cards/iron-skillet-frosting.jpg","label":"Grandmama's cake and frosting pages"}},
    /* ---------------- HOLIDAYS & TRADITIONS ---------------- */
    { id: "christmas-crack-corn", time: { prep: 10, cook: 65, wait: 15, waitFor: "cooling" },  section: "holidays", title: "Christmas Crack Corn", contributor: "heather", photo: "photos/christmas-crack-corn.jpg", alt: "A bowl of caramel-coated puffed corn", occasions: ["Christmas"],
      cook: "1 hr", convert: { method: "oven", temp: 250, time: [60] },
      ingredients: [
        ["2 sticks", "butter"], ["2 cups", "brown sugar"], ["½ cup", "dark Karo syrup"], ["½ tsp", "baking soda"], ["2 bags", "puffed corn"]
      ],
      steps: [
        "Bring the butter, brown sugar and Karo to a boil and boil for 5 minutes.",
        "Remove from the heat and add the baking soda.",
        "Pour over the puffed corn and spread on pans.",
        "Bake at 250°F for 1 hour, stirring every 15 minutes."
      ],
      tips: [["Smaller batch", "1 cup butter, 1 cup brown sugar, ½ cup light corn syrup and 1 tsp baking soda. Boil 2 minutes, add the soda, and bake at 250°F for 45 minutes."]],
      card: { front: "photos/cards/caramel-puffed-corn.jpg", back: null, label: "Heather's page, titled Caramel Puffed Corn" } },
    { id: "fudge", time: { prep: 10, cook: 15, wait: 120, waitFor: "setting" },  section: "holidays", title: "Fudge", contributor: "janet", photo: "photos/fudge.jpg", alt: "A square of chocolate fudge on a red plate",
      lineage: "Grandmama's Marshmallow Cream Fudge.",
      ingredients: [
        ["3 cups", "sugar"], ["¾ cup", "margarine (1½ sticks)"], ["⅔ cup", "evaporated milk", "One 5-oz can."], ["12 oz", "semi-sweet chocolate chips"],
        ["7 oz", "jar marshmallow cream"], ["1 cup", "chopped nuts"], ["1 tsp", "vanilla"]
      ],
      steps: [
        "Combine the sugar, margarine and milk in a 2½-quart saucepan. Bring to a full rolling boil, stirring constantly.",
        "Keep boiling 5 minutes over medium heat, stirring constantly to keep it from scorching.",
        "Remove from the heat. Stir in the chocolate chips until melted.",
        "Add the marshmallow cream, nuts and vanilla, and beat until well blended.",
        "Pour quickly into a buttered 9×13 dish. Cool at room temperature, then cut into squares."
      ],
      tips: [["From the card", "\"M-M-M good!\" Mama, 12/99"], ["Boil time", "The other copy of this recipe says a full rolling boil for 4 minutes, stirring the whole time."]],
      card: { front: "photos/cards/marshmallow-cream-fudge.jpg", back: "photos/cards/fudge.jpg", label: "Grandmama's card (12/99) and binder page" } },
    { id: "no-bake-cookies", time: { prep: 15, cook: 5, wait: 20, waitFor: "setting" },  section: "desserts", title: "No-Bake Chocolate Oatmeal Cookies", contributor: null, byline: "Made by all of us", photo: "photos/no-bake-cookies.jpg", alt: "Rows of no-bake chocolate oatmeal cookies setting on wax paper",
      lineage: "A common recipe that all of us make. This version follows the one on Allrecipes.",
      makes: "Makes about 4 dozen.",
      ingredients: [
        ["2 cups", "white sugar"], ["\u00bd cup", "butter or margarine"], ["\u00bd cup", "milk"], ["3 tbsp", "unsweetened cocoa powder"], ["1 pinch", "salt"],
        ["3 cups", "quick-cooking oats"], ["\u00bd cup", "peanut butter"], ["1 tsp", "vanilla extract"]
      ],
      steps: [
        "Line a baking tray with waxed paper and set it aside.",
        "Bring the sugar, butter, milk, cocoa and salt to a full rolling boil in a large saucepan, and boil for 2 minutes.",
        "Add the oats, peanut butter and vanilla, and mix well.",
        "Working quickly, drop by teaspoonfuls onto the tray. Let the cookies cool until firm, or refrigerate for 20 minutes to help them set faster."
      ],
      tips: [
        ["Richer chocolate", "Use dark cocoa or cacao powder in place of regular cocoa."],
        ["More texture", "Crunchy peanut butter works well too."]
      ] },
    { id: "haystacks", time: { prep: 10, cook: 10, wait: 30, waitFor: "setting" },  section: "holidays", title: "Haystacks", contributor: "janet", photo: "photos/haystacks.jpg", alt: "Butterscotch haystacks setting on wax paper",
      ingredients: [
        ["2 pkgs (6 oz)", "butterscotch bits"], ["4 tbsp", "peanut butter"], ["2 cans (3 oz)", "chow mein noodles"]
      ],
      steps: [
        "Melt the butterscotch bits in a double boiler.",
        "Add the peanut butter and noodles.",
        "Drop onto waxed paper and cool."
      ],
      tips: [["From the card", "\"Enjoy!\" Mama, 12/99"]],
      card: { front: "photos/cards/haystacks.jpg", back: null, label: "Grandmama's card, 12/99" } },
    { id: "dressing", time: { prep: 25, cook: 45, wait: 0 },  section: "holidays", title: "Dressing", contributor: "evelyn", photo: "photos/dressing.jpg", alt: "Christmas dinner plate with cornbread dressing under gravy, beside ham, macaroni salad, butter beans and a roll", occasions: ["Thanksgiving", "Christmas"],
      ingredients: [
        ["12", "leftover corn muffins"], ["4–5", "eggs"], ["1 tbsp", "sage"], ["", "salt and pepper"], ["1", "onion, finely chopped"],
        ["1½ cans", "chicken broth"], ["7", "slices bread, wet or toasted"], ["1 stick", "butter, melted"], ["1 sleeve", "saltine crackers"], ["6–7 cups", "chicken stock"]
      ],
      steps: [
        "Crumble the cornbread and mash in the bread.",
        "Add the butter, eggs, sage and onion. Add the broth.",
        "Bake at 375°F until brown."
      ],
      tips: [["Another way", "Combine the cornbread, bread and saltines. Sauté the onions in half the butter and pour into the cornbread mixture. Add the stock and seasonings, then the beaten eggs."],
        ["Biscuits", "Bake 8 to 10 biscuits and use them in place of the bread and saltines."]],
      card: { front: "photos/cards/dressing.jpg", back: null, label: "Handwritten card" } },
  ]
};
