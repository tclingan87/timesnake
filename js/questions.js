// Timesnake question bank.
// Each era has questions at difficulty 1 (easy) to 6 (brutal).
// The first answer in `a` is always the correct one; the game shuffles them.
window.TS_QUESTIONS = {
  stone: {
    1: [
      { q: "What did Stone Age people mostly make their tools from?", a: ["Stone", "Bronze", "Iron", "Plastic"] },
      { q: "Which animal did Ice Age hunters hunt?", a: ["Woolly mammoth", "Tyrannosaurus rex", "Stegosaurus", "Pterodactyl"] },
      { q: "Where did early humans paint many of their pictures?", a: ["On cave walls", "On paper scrolls", "On canvas", "On glass windows"] }
    ],
    2: [
      { q: "Which discovery let early humans cook food and stay warm?", a: ["Controlling fire", "The wheel", "Electricity", "Writing"] },
      { q: "What is a hunter-gatherer?", a: ["Someone who hunts animals and gathers wild plants", "A farmer who raises crops", "A merchant who trades goods", "A miner who digs for metal"] },
      { q: "On which continent did modern humans first evolve?", a: ["Africa", "Europe", "Asia", "South America"] }
    ],
    3: [
      { q: "Stonehenge stands in which country?", a: ["England", "France", "Ireland", "Egypt"] },
      { q: "What does “Paleolithic” mean?", a: ["Old Stone Age", "New Stone Age", "Middle Stone Age", "Bronze Age"] },
      { q: "Roughly when did farming begin in the Fertile Crescent?", a: ["About 12,000 years ago", "About 2,000 years ago", "About 1 million years ago", "About 500 years ago"] }
    ],
    4: [
      { q: "The famous cave paintings of Lascaux are in which country?", a: ["France", "Spain", "Italy", "Germany"] },
      { q: "Which animal was probably the first to be domesticated?", a: ["Dog", "Cow", "Horse", "Cat"] },
      { q: "What is the New Stone Age called?", a: ["Neolithic", "Mesolithic", "Paleolithic", "Chalcolithic"] }
    ],
    5: [
      { q: "Ötzi the Iceman, a 5,300-year-old mummy, was found in which mountains?", a: ["The Alps", "The Himalayas", "The Andes", "The Rockies"] },
      { q: "Which human species lived in Europe until about 40,000 years ago?", a: ["Neanderthals", "Australopithecus", "Homo habilis", "Cro-Magnons"] },
      { q: "Göbekli Tepe, one of the oldest known monumental sites, is in which modern country?", a: ["Turkey", "Iraq", "Egypt", "Greece"] }
    ],
    6: [
      { q: "Which volcanic glass did Stone Age people prize for razor-sharp blades?", a: ["Obsidian", "Quartz", "Flint", "Basalt"] },
      { q: "How did people usually enter the houses of Çatalhöyük, an early Neolithic town?", a: ["Through holes in the roof", "Through underground tunnels", "Through side doors", "By rope ladders from trees"] },
      { q: "The “Lion Man,” one of the oldest known figurative sculptures, is carved from what?", a: ["Mammoth ivory", "Limestone", "Wood", "Bronze"] }
    ]
  },
  ancient: {
    1: [
      { q: "What were the kings of ancient Egypt called?", a: ["Pharaohs", "Emperors", "Sultans", "Czars"] },
      { q: "Which ancient people built the Colosseum?", a: ["Romans", "Greeks", "Egyptians", "Vikings"] },
      { q: "Where were the Olympic Games first held?", a: ["Ancient Greece", "Ancient Rome", "Ancient Egypt", "Ancient China"] }
    ],
    2: [
      { q: "Which river was the lifeline of ancient Egypt?", a: ["The Nile", "The Amazon", "The Tigris", "The Danube"] },
      { q: "The Great Wall was built to protect which country?", a: ["China", "India", "Japan", "Persia"] },
      { q: "What language did the ancient Romans speak?", a: ["Latin", "Greek", "Italian", "Sanskrit"] }
    ],
    3: [
      { q: "Which Greek city-state was famous for its fierce warriors?", a: ["Sparta", "Athens", "Corinth", "Thebes"] },
      { q: "What writing system did the ancient Egyptians use?", a: ["Hieroglyphs", "Cuneiform", "The Latin alphabet", "Runes"] },
      { q: "Who was the first emperor of a unified China?", a: ["Qin Shi Huang", "Kublai Khan", "Confucius", "Sun Tzu"] }
    ],
    4: [
      { q: "Cuneiform writing was invented in which region?", a: ["Mesopotamia", "Egypt", "Greece", "India"] },
      { q: "Which Macedonian king built an empire stretching to India?", a: ["Alexander the Great", "Julius Caesar", "Hannibal", "Darius"] },
      { q: "Which Roman city was buried by Mount Vesuvius in AD 79?", a: ["Pompeii", "Carthage", "Troy", "Ostia"] }
    ],
    5: [
      { q: "Hannibal famously crossed the Alps with which animals?", a: ["Elephants", "Camels", "Bears", "Oxen"] },
      { q: "Which civilization built Chichén Itzá and created a famous calendar?", a: ["Maya", "Aztec", "Inca", "Olmec"] },
      { q: "Who, by tradition, composed the Iliad and the Odyssey?", a: ["Homer", "Plato", "Sophocles", "Herodotus"] }
    ],
    6: [
      { q: "Which Babylonian king is famous for an early written law code?", a: ["Hammurabi", "Nebuchadnezzar", "Sargon", "Cyrus"] },
      { q: "The Rosetta Stone repeats one text in hieroglyphs, Demotic and which other script?", a: ["Ancient Greek", "Latin", "Hebrew", "Aramaic"] },
      { q: "In what year was Julius Caesar assassinated?", a: ["44 BC", "27 BC", "79 BC", "14 BC"] }
    ]
  },
  medieval: {
    1: [
      { q: "What did knights wear for protection in battle?", a: ["Armor", "Raincoats", "Togas", "Kimonos"] },
      { q: "What were the large stone fortresses of lords called?", a: ["Castles", "Pyramids", "Skyscrapers", "Igloos"] },
      { q: "Who usually ruled a medieval kingdom?", a: ["A king or queen", "A president", "A mayor", "A prime minister"] }
    ],
    2: [
      { q: "Which deadly plague swept across Europe in the 1340s?", a: ["The Black Death", "Polio", "The 1918 flu", "Malaria"] },
      { q: "Which seafaring raiders came from Scandinavia?", a: ["Vikings", "Mongols", "Huns", "Samurai"] },
      { q: "What was the water-filled ditch around a castle called?", a: ["A moat", "A drawbridge", "A turret", "A keep"] }
    ],
    3: [
      { q: "In what year was the Battle of Hastings fought?", a: ["1066", "1215", "1492", "800"] },
      { q: "Which document, sealed in 1215, limited the English king’s power?", a: ["Magna Carta", "The Declaration of Independence", "The Domesday Book", "The Bill of Rights"] },
      { q: "Who founded the Mongol Empire?", a: ["Genghis Khan", "Attila the Hun", "Charlemagne", "Saladin"] }
    ],
    4: [
      { q: "Who was crowned Emperor of the Romans on Christmas Day in the year 800?", a: ["Charlemagne", "William the Conqueror", "Otto I", "Clovis"] },
      { q: "Joan of Arc fought for France during which war?", a: ["The Hundred Years’ War", "The Wars of the Roses", "The Thirty Years’ War", "The Seven Years’ War"] },
      { q: "What was the system where peasants worked a lord’s land in exchange for protection?", a: ["Feudalism", "Capitalism", "Democracy", "Mercantilism"] }
    ],
    5: [
      { q: "Which city was the capital of the Byzantine Empire?", a: ["Constantinople", "Rome", "Venice", "Antioch"] },
      { q: "The Domesday Book of 1086 was ordered by which king?", a: ["William the Conqueror", "Richard the Lionheart", "Henry VIII", "Alfred the Great"] },
      { q: "Which ruler of Mali made a famously rich pilgrimage to Mecca in 1324?", a: ["Mansa Musa", "Sundiata Keita", "Sunni Ali", "Askia Muhammad"] }
    ],
    6: [
      { q: "In what year did Constantinople fall to the Ottomans?", a: ["1453", "1204", "1096", "1517"] },
      { q: "In medieval Japan, which military rulers held the real power?", a: ["Shoguns", "Emperors", "Ninja", "Monks"] },
      { q: "Which Italian poet wrote the Divine Comedy?", a: ["Dante Alighieri", "Petrarch", "Boccaccio", "Virgil"] }
    ]
  },
  renaissance: {
    1: [
      { q: "Who painted the Mona Lisa?", a: ["Leonardo da Vinci", "Michelangelo", "Pablo Picasso", "Vincent van Gogh"] },
      { q: "In 1492, Christopher Columbus sailed across which ocean?", a: ["The Atlantic", "The Pacific", "The Indian", "The Arctic"] },
      { q: "In which country did the Renaissance begin?", a: ["Italy", "England", "Japan", "Brazil"] }
    ],
    2: [
      { q: "Who painted the ceiling of the Sistine Chapel?", a: ["Michelangelo", "Raphael", "Donatello", "Botticelli"] },
      { q: "Which invention by Johannes Gutenberg spread books across Europe?", a: ["The printing press", "The telescope", "The compass", "The steam engine"] },
      { q: "Who wrote Romeo and Juliet?", a: ["William Shakespeare", "Charles Dickens", "Geoffrey Chaucer", "Homer"] }
    ],
    3: [
      { q: "Whose expedition was the first to sail all the way around the world?", a: ["Ferdinand Magellan’s", "Christopher Columbus’s", "Vasco da Gama’s", "Marco Polo’s"] },
      { q: "Galileo’s telescope revealed moons circling which planet?", a: ["Jupiter", "Mars", "Saturn", "Venus"] },
      { q: "Which banking family were great patrons of art in Florence?", a: ["The Medici", "The Tudors", "The Habsburgs", "The Romanovs"] }
    ],
    4: [
      { q: "Martin Luther’s 95 Theses (1517) started which movement?", a: ["The Protestant Reformation", "The Enlightenment", "The Crusades", "The Industrial Revolution"] },
      { q: "Who argued, in a book published in 1543, that the Earth orbits the Sun?", a: ["Nicolaus Copernicus", "Galileo Galilei", "Isaac Newton", "Ptolemy"] },
      { q: "Which explorer first reached India by sailing around Africa, in 1498?", a: ["Vasco da Gama", "Bartolomeu Dias", "John Cabot", "Amerigo Vespucci"] }
    ],
    5: [
      { q: "In 1588, England defeated which invasion fleet?", a: ["The Spanish Armada", "The French Navy", "The Ottoman fleet", "The Dutch fleet"] },
      { q: "Who carved the giant marble statue of David, finished in 1504?", a: ["Michelangelo", "Donatello", "Titian", "Raphael"] },
      { q: "What was named after the navigator Amerigo Vespucci?", a: ["The Americas", "Florida", "A famous ship", "A comet"] }
    ],
    6: [
      { q: "Which Florentine wrote The Prince, a guide to political power?", a: ["Niccolò Machiavelli", "Dante Alighieri", "Erasmus", "Thomas More"] },
      { q: "Which Aztec capital did Hernán Cortés conquer in 1521?", a: ["Tenochtitlan", "Cusco", "Machu Picchu", "Chichén Itzá"] },
      { q: "Who painted The Birth of Venus?", a: ["Sandro Botticelli", "Titian", "Raphael", "Caravaggio"] }
    ]
  },
  modern: {
    1: [
      { q: "Who was the first person to walk on the Moon?", a: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"] },
      { q: "Which brothers made the first powered airplane flight in 1903?", a: ["The Wright brothers", "The Grimm brothers", "The Marx brothers", "The Lumière brothers"] },
      { q: "Which device lets you call and browse the internet from your pocket?", a: ["A smartphone", "A telegraph", "A typewriter", "A gramophone"] }
    ],
    2: [
      { q: "Who is famous for developing a practical light bulb in 1879?", a: ["Thomas Edison", "Albert Einstein", "Isaac Newton", "Henry Ford"] },
      { q: "In what year did World War II end?", a: ["1945", "1918", "1939", "1963"] },
      { q: "Which wall came down in 1989?", a: ["The Berlin Wall", "Hadrian’s Wall", "The Great Wall", "The Western Wall"] }
    ],
    3: [
      { q: "Henry Ford’s assembly line made which car affordable?", a: ["The Model T", "The Beetle", "The Mustang", "The Corvette"] },
      { q: "Who developed the theory of relativity?", a: ["Albert Einstein", "Marie Curie", "Nikola Tesla", "Stephen Hawking"] },
      { q: "Who was the first human in space, in 1961?", a: ["Yuri Gagarin", "Neil Armstrong", "Alan Shepard", "Valentina Tereshkova"] }
    ],
    4: [
      { q: "Which scientist won Nobel Prizes in both physics and chemistry?", a: ["Marie Curie", "Albert Einstein", "Niels Bohr", "Rosalind Franklin"] },
      { q: "Who discovered penicillin in 1928?", a: ["Alexander Fleming", "Louis Pasteur", "Jonas Salk", "Edward Jenner"] },
      { q: "In which country did the Industrial Revolution begin?", a: ["Great Britain", "The United States", "Germany", "Japan"] }
    ],
    5: [
      { q: "Who invented the World Wide Web in 1989?", a: ["Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Alan Turing"] },
      { q: "Which ship sank on its maiden voyage in 1912?", a: ["Titanic", "Lusitania", "Britannic", "Mayflower"] },
      { q: "Who became South Africa’s first Black president in 1994?", a: ["Nelson Mandela", "Desmond Tutu", "Thabo Mbeki", "Steve Biko"] }
    ],
    6: [
      { q: "Whose assassination in 1914 helped trigger World War I?", a: ["Archduke Franz Ferdinand", "Tsar Nicholas II", "Kaiser Wilhelm II", "Emperor Franz Joseph"] },
      { q: "What was the first artificial satellite, launched in 1957?", a: ["Sputnik 1", "Explorer 1", "Vostok 1", "Apollo 1"] },
      { q: "Which treaty formally ended World War I between the Allies and Germany?", a: ["The Treaty of Versailles", "The Treaty of Paris", "The Treaty of Ghent", "The Peace of Westphalia"] }
    ]
  }
};
