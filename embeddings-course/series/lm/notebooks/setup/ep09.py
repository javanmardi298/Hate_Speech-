# Episode 9 · five sample web pages written for the notebook (guide narration: a news article,
# a copy of it with a different header, a recipe, a page of keyword spam and a navigation menu).
ARTICLE = ("The city council voted on Tuesday to extend the riverside cycle path by four kilometres, "
           "connecting the old harbour district with the new university campus. Construction is expected "
           "to start next spring and to take about eighteen months. Supporters say the route will cut "
           "commuting times for thousands of students and reduce traffic on the main bridge. Some residents "
           "worry about the loss of parking spaces along the water, and the council promised a public "
           "meeting in March to discuss the final design. The project will be funded partly by a regional "
           "grant for sustainable transport and partly from the city budget.")
web_samples = [
    "Local news | " + ARTICLE,
    "Breaking: council approves cycle path | " + ARTICLE,
    ("To make a simple tomato soup, soften one chopped onion and two cloves of garlic in olive oil over "
     "a low heat for about ten minutes. Add a kilogram of ripe tomatoes, cut into quarters, a pinch of "
     "salt and half a litre of vegetable stock. Simmer gently for twenty minutes, then blend until smooth. "
     "Taste and adjust the seasoning, stir in a spoonful of cream if you like, and serve the soup hot "
     "with fresh bread and a few torn basil leaves on top. It keeps well in the fridge for three days."),
    " ".join(["#cheap #deals #buy #now #best #price #sale #discount #free #shipping #offer #win"] * 6),
    "Home | About us | Products | Contact | Login | Cart",
]
