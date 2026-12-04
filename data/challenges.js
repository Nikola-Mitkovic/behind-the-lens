const challenges = [
  {
    "number": "01",
    "title": "A Little Christmas Magic",
    "date": "January 7, 2027",
    "description": "Gather fairy lights, pine branches and your favourite Christmas ornament. Capture a little piece of Christmas before the magic goes back into its box.",
    "note": "May your creativity shine brighter than your fairy lights!"
  },
  {
    "number": "02",
    "title": "Baby, It's Cold Outside",
    "date": "January 23, 2027",
    "description": "Grab a knitted scarf, a steaming mug and a cosy blanket. Make winter look like something worth staying awake for.",
    "note": "Keep your fingers warm and your focus sharp. You've snow got this!"
  },
  {
    "number": "03",
    "title": "Love, Actually",
    "date": "February 14, 2027",
    "description": "Find some red ribbon, paper hearts and lipstick. Tell a love story without writing a single word.",
    "note": "Open your aperture and your heart. Love is worth capturing!"
  },
  {
    "number": "04",
    "title": "The Cat Is the Boss",
    "date": "February 25, 2027",
    "description": "Find a cat, a tiny crown and a makeshift throne. Photograph royalty in its natural habitat. Cooperation is not guaranteed.",
    "note": "May your shutter be swift and your model be purr-fectly photogenic."
  },
  {
    "number": "05",
    "title": "Flower Power",
    "date": "March 8, 2027",
    "description": "Pick a bunch of tulips and something delightfully unexpected to put them in. Who said flowers needed a vase?",
    "note": "Let your creativity bloom. You're developing beautifully!"
  },
  {
    "number": "06",
    "title": "Spring Has Sprung",
    "date": "March 21, 2027",
    "description": "Grab a watering can, flowerpots and a pair of gardening gloves. Catch Mother Nature getting dressed for the new season.",
    "note": "Don't be afraid to branch out. Every great photographer started as a budding one."
  },
  {
    "number": "07",
    "title": "A Spoonful of Sugar",
    "date": "April 1, 2027",
    "description": "Take some sugar cubes, teaspoons and a little imagination. Build a miniature sugary world. Bonus points if it looks too good to eat.",
    "note": "Find that sweet spot between aperture and imagination. You're one sweet shooter!"
  },
  {
    "number": "08",
    "title": "Between the Pages",
    "date": "April 23, 2027",
    "description": "Gather old books, reading glasses and pressed flowers. Create a scene that looks like a forgotten chapter from a fairytale.",
    "note": "Every picture tells a story, and you're the author behind the aperture."
  },
  {
    "number": "09",
    "title": "An Eggcellent Adventure",
    "date": "May 2, 2027",
    "description": "Grab painted Easter eggs, ribbons and a wicker basket. Give the Easter Bunny something to be jealous of.",
    "note": "Come out of your creative shell and take a cracking good shot!"
  },
  {
    "number": "10",
    "title": "The Dandelion Diaries",
    "date": "May 20, 2027",
    "description": "Find a dandelion, a tiny glass bottle and a handwritten wish. Capture a wish before the wind steals it.",
    "note": "Dream big, focus small. Even the tiniest details deserve their moment in the frame."
  },
  {
    "number": "11",
    "title": "When Life Gives You Lemons",
    "date": "June 5, 2027",
    "description": "Grab lemons, a striped tablecloth and a glass pitcher. Squeeze a little sunshine into your photograph.",
    "note": "When life gives you lemons, adjust your exposure and make something zest-tacular!"
  },
  {
    "number": "12",
    "title": "Hello, Sunshine!",
    "date": "June 21, 2027",
    "description": "Find oversized sunglasses, a straw hat and something outrageously colourful. Make summer wish it were as fabulous as you.",
    "note": "Stay bright, shoot bold and never underestimate your own golden hour."
  },
  {
    "number": "13",
    "title": "Postcards from Nowhere",
    "date": "July 7, 2027",
    "description": "Gather vintage postcards, a map and an old suitcase. Photograph an adventure without leaving your neighbourhood.",
    "note": "Let your lens wander. Creativity doesn't need a passport."
  },
  {
    "number": "14",
    "title": "The Great Ice Cream Escape",
    "date": "July 25, 2027",
    "description": "Grab an ice cream cone, colourful sprinkles and a playful backdrop. Your mission is to get the perfect shot before everything melts.",
    "note": "Keep your shutter speed high and your spirits higher. You're pretty cool behind that camera!"
  },
  {
    "number": "15",
    "title": "Follow the Sunflower",
    "date": "August 10, 2027",
    "description": "Find a sunflower, a mirror and something bright yellow. See if you can bottle sunshine without using a bottle.",
    "note": "Look on the bright side, reflect on how far you've come and keep growing towards the light."
  },
  {
    "number": "16",
    "title": "A Midnight Picnic",
    "date": "August 28, 2027",
    "description": "Pack a picnic basket, lanterns and a few delicious treats. Give the moon a dinner invitation.",
    "note": "Don't let low light dim your confidence. Even in the dark, you can make magic happen."
  },
  {
    "number": "17",
    "title": "An Ode to the Streetlight",
    "date": "September 12, 2027",
    "description": "Find a streetlight, an umbrella and a vintage coat. Turn an ordinary street corner into a scene from an old romantic film.",
    "note": "When inspiration seems out of sight, look at things in a different light. You're the director of this little masterpiece."
  },
  {
    "number": "18",
    "title": "Autumn Called",
    "date": "September 23, 2027",
    "description": "Gather golden leaves, a knitted jumper and an old book. Autumn called, and apparently it wants its colours back.",
    "note": "Fall in love with photography all over again. Leaf your doubts outside the frame."
  },
  {
    "number": "19",
    "title": "A Whole Latte Magic",
    "date": "October 1, 2027",
    "occasion": "International Coffee Day",
    "description": "Grab your favourite coffee cup, a handful of coffee beans, an old book and a little morning sunlight. Capture the magic of a quiet coffee moment. Play with the rising steam, shadows and reflections to create a photograph that feels like a warm hug.",
    "note": "Espresso yourself, trust your creative instincts and don't let the negatives filter out your confidence. You're brewing something beautiful, one shot at a time!"
  },
  {
    "number": "20",
    "title": "Something Wickedly Cute",
    "date": "October 31, 2027",
    "description": "Grab pumpkins, a witch's hat and a broomstick. Brew up a photograph that's more charming than chilling.",
    "note": "Don't be afraid of a little exposure. You're absolutely spellbinding behind the lens!"
  },
  {
    "number": "21",
    "title": "The Lost Letter",
    "date": "November 11, 2027",
    "description": "Find an envelope, a fountain pen, sealing wax and dried roses. Photograph a mysterious letter that has waited a hundred years to be opened.",
    "note": "Signed, sealed and perfectly exposed. You've got a special delivery of talent!"
  },
  {
    "number": "22",
    "title": "Tea for Two (or Three Ghosts)",
    "date": "November 27, 2027",
    "description": "Gather mismatched teacups, lace and a little silverware. Host the most peculiar tea party imaginable. Invisible guests are welcome.",
    "note": "Take your time, let your ideas steep and trust your creativi-tea."
  },
  {
    "number": "23",
    "title": "The Gingerbread Conspiracy",
    "date": "December 13, 2027",
    "description": "Grab gingerbread biscuits, flour, cookie cutters and rolling pins. Stage a delicious little crime scene. Suspects may be eaten.",
    "note": "You're one smart cookie! Capture the evidence before it mysteriously disappears."
  },
  {
    "number": "24",
    "title": "One Last Sparkle",
    "date": "December 31, 2027",
    "description": "Find confetti, golden ribbons, a clock and something glittery. Give the departing year a spectacular farewell. Leave a little magic for the next one.",
    "note": "Look back at everything you've captured, developed and discovered. You've had a picture-worthy year, and your next chapter is just a click away!"
  }
];