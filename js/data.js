window.SHOP = {
"name": "Ian Stevens Leathersmith",
"short": "Ian Stevens Leathersmith",
"usp": [
"Making bags since 1984",
"Made by hand in the Fens",
"Holt Market, first Sunday of the month"
],
"types": {
"kit": "Kit bags",
"tote": "Totes and backpacks",
"day": "Day bags",
"flask": "Flasks"
},
"tags": {},
"tagh": "",
"prices": {
"a": [
"Under £25",
0,
25
],
"b": [
"£25 to £75",
25,
75.01
],
"c": [
"Over £75",
75.01,
99999
]
},
"mega": [],
"nav": [
[
"Kit bags",
"shop.html?type=kit"
],
[
"Totes and backpacks",
"shop.html?type=tote"
],
[
"Day bags",
"shop.html?type=day"
],
[
"Flasks",
"shop.html?type=flask"
],
[
"Markets",
"markets.html"
],
[
"About",
"about.html"
],
[
"Contact",
"contact.html"
]
],
"foot": "See you on Sunday.",
"contact": "The Cambridgeshire Fens<br><a href=\"tel:+441223304100\">01223 304100</a><br><a href=\"mailto:ianstevenscambs@btinternet.com\">ianstevenscambs@btinternet.com</a>",
"home": [
{
"s": "hero",
"img": "tulip.jpg",
"alt": "Red and dark leather totes with a bunch of pink tulips in one of them",
"h": "Phone. Keys. Tulips. It all fits.",
"p": "Leather bags by Ian and Jennifer, made by hand in the Fens.",
"a": [
[
"Shop bags",
"shop.html"
],
[
"Choose a kit bag",
"build.html"
]
]
},
{
"s": "rail",
"h": "One hand or no hands",
"type": "tote",
"all": "shop.html?type=tote"
},
{
"s": "split",
"build": 1,
"h": "Hello, sailor",
"p": "It started as a seaman’s kit bag. Over 30 years later it’s still going out.",
"a": [
[
"Choose a kit bag",
"build.html"
]
]
},
{
"s": "rail",
"h": "For everyday adventures",
"type": "day",
"all": "shop.html?type=day"
},
{
"s": "story",
"img": "flask.jpg",
"alt": "Leather flask holders with pewter flasks, cups and brass fittings",
"h": "An award for drinking outdoors",
"p": "The Islay flask won the BCTF Ted Mahoney award for a traditional product.",
"a": [
[
"See the Islay",
"product.html?id=islay-double-flask"
]
]
},
{
"s": "story",
"img": "stall.jpg",
"alt": "The leather stall on a sunny market day, full of bags and belts",
"h": "Look for the horse trailer",
"p": "There’s no horse in it. Just bags, belts, Ian and Jennifer.",
"a": [
[
"Find us",
"markets.html"
]
]
}
],
"pages": {
"markets": {
"t": "Markets",
"s": [
{
"s": "hero",
"img": "stall.jpg",
"alt": "The leather stall on a sunny market day",
"h": "First Sunday? Holt.",
"p": "That’s our regular market. You’ll find us at country fairs in Norfolk and Suffolk too.",
"a": [
[
"Ask where we’ll be",
"mailto:ianstevenscambs@btinternet.com"
]
]
},
{
"s": "text",
"h": "Belts are made there",
"p": [
"Come to the trailer and get a belt made to fit you. Best tried on before the pie."
],
"a": [
[
"Ask about belts",
"mailto:ianstevenscambs@btinternet.com"
]
]
}
]
},
"about": {
"t": "About",
"s": [
{
"s": "story",
"img": "bench.jpg",
"alt": "Hands working on a hide at a wooden bench",
"h": "Ian, Jennifer and a lot of leather",
"p": "Ian trained at Cordwainers College in London, then sold his bags in Covent Garden.",
"a": [
[
"Shop bags",
"shop.html"
]
]
},
{
"s": "list",
"h": "The short version",
"rows": [
[
"1984",
"Ian starts making bags."
],
[
"25 years",
"A shop in Cambridge."
],
[
"2024",
"The shop closes. The making doesn’t."
],
[
"Now",
"Semi-retired. Which half is hard to say."
]
]
}
]
},
"contact": {
"t": "Contact",
"s": [
{
"s": "list",
"h": "Say hello",
"rows": [
[
"Email",
"ianstevenscambs@btinternet.com"
],
[
"Call",
"01223 304100"
],
[
"Meet us",
"Holt Market, first Sunday of the month"
]
]
},
{
"s": "text",
"h": "Seen a bag you like?",
"p": [
"Ask us anything. Even “will my flask fit?”"
],
"a": [
[
"Email us",
"mailto:ianstevenscambs@btinternet.com"
]
]
}
]
}
},
"intro": {
"all": "Made in small numbers, by two people who know how.",
"kit": "Ahoy. And other things you can say with this bag.",
"tote": "Tulip tested.",
"day": "Small enough to forget. Please don’t.",
"flask": "Named after Ian’s favourite whisky island."
},
"allh": "Everything",
"shopimg": {
"all": "all.jpg",
"kit": "kit.jpg",
"tote": "tulip.jpg",
"day": "day.jpg",
"flask": "flask.jpg"
},
"info": [
[
"What leather is it?",
"Mostly veg tanned hides, oiled and waxed. They look better the more you use them."
],
[
"Can I see it first?",
"Yes. Come to Holt Market on the first Sunday of the month. Ask us first if you want to see a certain bag."
],
[
"Other colours?",
"We have seasonal leathers that change. Just ask."
]
],
"pnote": "",
"bagnote": "",
"build": {
"name": "Choose your kit bag",
"item": "Kit bag",
"cta": "Choose a kit bag",
"start": "Pick a size",
"intro": "We’ve made this one for over 30 years. You just choose the size.",
"base": 239,
"link": [
"kit"
],
"view": "leather",
"shape": "kitl",
"mute": 1,
"mlabel": "Note",
"steps": [
{
"k": "pick",
"id": "shape",
"label": "Size",
"title": "How much do you carry?",
"opts": [
[
"Small. I’m sensible",
"@kits",
0,
"kits"
],
[
"Medium. Just in case",
"@kitm",
10,
"kitm"
],
[
"Large. Everything",
"@kitl",
20,
"kitl"
]
]
},
{
"k": "pick",
"id": "leather",
"label": "Leather",
"title": "Which leather?",
"opts": [
[
"Classic black",
"#26272a",
0
],
[
"Diesel brown",
"#5b3a2b",
0
]
]
},
{
"k": "msg",
"title": "Anything to ask?",
"label": "Your question",
"max": 80,
"ideas": [
"It’s a present",
"Can I see it at Holt?"
],
"note": "Ian and Jennifer make small numbers, by hand."
}
],
"sample": {
"s": 0,
"f": [],
"p": {
"shape": 2,
"leather": 1
},
"m": "It’s a present"
}
},
"key": "ian",
"products": [
{
"n": "Large kit bag",
"t": "kit",
"p": 259.0,
"d": "For people who pack a spare jumper. In June.",
"m": [
"Any questions?",
140
],
"v": [
[
"Classic black",
259.0
],
[
"Diesel brown",
259.0
]
],
"id": "large-kit-bag",
"i": [
"large-kit-bag.jpg",
"large-kit-bag-2.jpg",
"large-kit-bag-3.jpg"
]
},
{
"n": "Medium kit bag",
"t": "kit",
"p": 249.0,
"d": "Based on a sailor’s bag. No swearing included.",
"m": [
"Any questions?",
140
],
"v": [
[
"Classic black",
249.0
],
[
"Diesel brown",
249.0
]
],
"id": "medium-kit-bag",
"i": [
"medium-kit-bag.jpg",
"medium-kit-bag-2.jpg",
"medium-kit-bag-3.jpg"
]
},
{
"n": "Small kit bag",
"t": "kit",
"p": 239.0,
"d": "Same bag, fewer jumpers.",
"m": [
"Any questions?",
140
],
"v": [
[
"Classic black",
239.0
],
[
"Diesel brown",
239.0
]
],
"id": "small-kit-bag",
"i": [
"small-kit-bag.jpg",
"small-kit-bag-2.jpg",
"small-kit-bag-3.jpg"
]
},
{
"n": "Baby tote",
"t": "tote",
"p": 165.0,
"d": "The best seller. Sleeps through the night.",
"m": [
"Any questions?",
140
],
"v": [
[
"Havana brown",
165.0
],
[
"Black",
165.0
]
],
"id": "baby-tote",
"i": [
"baby-tote.jpg",
"baby-tote-2.jpg",
"baby-tote-3.jpg"
]
},
{
"n": "Tote",
"t": "tote",
"p": 189.0,
"d": "The baby’s big sister. Carries everything.",
"m": [
"Any questions?",
140
],
"v": [
[
"Havana brown",
189.0
],
[
"Black",
189.0
]
],
"id": "tote",
"i": [
"tote.jpg",
"tote-2.jpg",
"tote-3.jpg"
]
},
{
"n": "City Pack",
"t": "tote",
"p": 199.0,
"d": "A tote that wanted both hands free.",
"m": [
"Any questions?",
140
],
"v": [
[
"Havana brown",
199.0
],
[
"Black",
199.0
]
],
"id": "city-pack",
"i": [
"city-pack.jpg",
"city-pack-2.jpg",
"city-pack-3.jpg"
]
},
{
"n": "Journeyman backpack",
"t": "tote",
"p": 257.0,
"d": "Roll it up, roll it down. It fits what you bring.",
"m": [
"Any questions?",
140
],
"id": "journeyman-backpack",
"i": [
"journeyman-backpack.jpg",
"journeyman-backpack-2.jpg",
"journeyman-backpack-3.jpg"
]
},
{
"n": "Exmoor cross body bag",
"t": "day",
"p": 175.0,
"d": "Hides under your coat. Closes like a soft top car.",
"m": [
"Any questions?",
140
],
"v": [
[
"Black",
175.0
],
[
"Brown",
175.0
],
[
"Tan",
175.0
]
],
"id": "exmoor-cross-body-bag",
"i": [
"exmoor-cross-body-bag.jpg",
"exmoor-cross-body-bag-2.jpg",
"exmoor-cross-body-bag-3.jpg"
]
},
{
"n": "Small Classic",
"t": "day",
"p": 129.0,
"d": "Phone, pens and one good secret.",
"m": [
"Any questions?",
140
],
"v": [
[
"Chestnut brown",
129.0
],
[
"Black",
129.0
]
],
"id": "small-classic",
"i": [
"small-classic.jpg",
"small-classic-2.jpg",
"small-classic-3.jpg"
]
},
{
"n": "Classic Despatch bag",
"t": "day",
"p": 159.0,
"d": "Based on an army bag from the 1940s. Now delivers sandwiches.",
"m": [
"Any questions?",
140
],
"id": "classic-despatch-bag",
"i": [
"classic-despatch-bag.jpg",
"classic-despatch-bag-2.jpg",
"classic-despatch-bag-3.jpg"
]
},
{
"n": "Islay double flask",
"t": "flask",
"p": 269.0,
"d": "Two flasks, two cups, one funnel. Bring a friend.",
"m": [
"Any questions?",
140
],
"v": [
[
"Dark brown",
269.0
],
[
"Tan",
269.0
]
],
"id": "islay-double-flask",
"i": [
"islay-double-flask.jpg",
"islay-double-flask-2.jpg",
"islay-double-flask-3.jpg"
]
}
]
};
