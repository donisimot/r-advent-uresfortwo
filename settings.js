/* ============================================================
   SETTINGS — this is the only file you need to edit.
   Both websites (my-site.html and clare-site.html) read from it,
   so Clare and you always see the same activity behind each door.
   Keep the quotation marks and commas exactly as they are.
   ============================================================ */
   
window.ADVENT = {

  YOUR_NAME: "Tomisin",                       // shows in titles: "David x Tomisin"
  FRIEND_NAMES: ["David", "Kayla", "Ana", "Anneena", "Ruby", "Jess"], // the 6 presents on your page
  YEAR: 2026,                               // doors unlock on Dec 1–25 of this year
  FIRST_DOOR: 13,
  LAST_DOOR: 25,
  NO_TEXT_DOORS: [25],
  SEED: "advent2026",                       // changing this reshuffles which activity is behind which door
  GIFT_DOOR: 25,                            // the door that gets unwrapped like a present (set to null for none)
  SHOW_NUMBERS: true,                       // false = hide the numbers on the doors
  HEADER_TEXT: "ADVENT-URES FOR TWO",


  // TESTING: set to a number (e.g. 12) to pretend it's Dec 12. Set back to null before sending to Clare!
  TEST_DAY: null,

  /* ---------- YOUR OWN IMAGES ----------
     Leave as null to keep the built-in hand-drawn look.
     Put pictures in the "images" folder and write the path in quotes.   */
  IMAGES: {
    animations: { 25: "images/day25.webp" },
    background: "images/red_bows.png",            // e.g. "images/bows-pattern.png"
    backgroundSize: "120px",     // size of ONE tile ("220px"), or "cover" for one big picture
    backgroundRepeat: "repeat",  // "repeat" for a pattern/watermark tile, "no-repeat" for one big picture
    tree: "images/tree.png",                  // e.g. "images/tree.png"  (a transparent png works best)
    /*door: null,                  // ONE picture used for every door, e.g. "images/door.png"*/
    doorFit: "cover",            // "cover" = fills the door, trims edges (never squashed). "contain" = whole picture, may leave gaps
    tinselGif: null,             // e.g. "images/tinsel.gif"  — a (transparent) GIF that plays over the tree on each tap
    tinselGifSize: null,      // width of that GIF
    tinselGifMs: null,           // how long to show it (milliseconds)
    tinselPiece: null,           // OR e.g. "images/tinsel.png": one small tinsel picture used for every falling piece
    giftBow: "images/bow.png",
    doors: {1: "images/door1.png",
	2: "images/door2.png",
	3: "images/3.png",
	4: "images/4.png",
	5: "images/5.png",
	6: "images/6.png",
	7: "images/7.png",
	8: "images/8.png",
	9: "images/9.png",
	10: "images/10.png",
	11: "images/11.png",
	12: "images/12.png",
	13: "images/13.png",
	14: "images/9.png",
	15: "images/15.png",
	16: "images/16.png",
	17: "images/5.png",
	18: "images/18.png",
	19: "images/7.png",
	20: "images/20.png",
	21: "images/8.png",
	22: "images/22.png",
	23: "images/23.png",
	24: "images/24.png",
	25: "images/25.png"

    }
  },

  /* ---------- ACTIVITIES ----------
     One per line, in quotes, with a comma at the end.
     There are 25 doors. Any doors without an activity open to an "empty" card.
     FINISH THIS LIST BEFORE SENDING THE LINK — adding items later reshuffles the doors.
     Use ’ (curly apostrophe) or \' inside text; links are made clickable automatically.  */
  ACTIVITIES: [
    "send a pic of you enjoying your daily drink of choice",
    "send a voicenote about your day/week so far. please tell me your fave and least favourite thing and something you’re looking forward to the most",
    "what’s a memory of us that you cherish?",
    "how are you really feeling about the fact that 2026 is nearly over?",
    "let’s do a workout together (to be swapped with a different day if today doesn’t work for you) (https://www.youtube.com/playlist?list=PLIPPel3MuDjBXXc65QWbWBFBaCiKSfkCY)",
    "just dance! [https://justdancenow.com/]",
    "if you had to go back to uni ONLY to learn something for fun, what would it be?",
    "what does a day in your life look like? (this is your chance to be an influencer, pls don’t let me down. if you want, i’ll even edit your vid to fit the aesthetic)",
    "what’s something you wanted to do this year that you haven’t gotten round to yet?",
    "spend 10 minutes crafting and tell me about what you’re making",
    "what is your favourite colour? send me pics of things in your life with it!",
    "share one of your tried and true recipes, let's make it together? xx"
    // add more here ↑ (remember the comma after the previous line)
  ]
};
