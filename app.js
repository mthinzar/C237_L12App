const express = require("express");
const app = express();
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

// Load CSS and static files
app.use(express.static("public"));

// Store journals
let journals = [];


// Home page
app.get("/", (req, res) => {
  res.render("index");
});


// Show all journals
app.get("/entries", (req, res) => {
  res.render("entries", { journals });
});


// Add journal page
app.get("/add", (req, res) => {
  res.render("add");
});


// Save new journal
app.post("/add", (req, res) => {

  const newJournal = {
    id: Date.now(),          
    title: req.body.title,   
    mood: req.body.mood,    
    entry: req.body.entry,
    date: new Date().toLocaleDateString() // Current date
  };

  journals.push(newJournal);

  res.redirect("/entries");
});


// Edit page
app.get("/edit/:id", (req, res) => {

  const id = Number(req.params.id);

  const journal = journals.find(j => j.id === id);

  res.render("edit", { journal });
});


// Update journal
app.post("/edit/:id", (req, res) => {

  const id = Number(req.params.id);

  const journal = journals.find(j => j.id === id);

  journal.title = req.body.title;
  journal.mood = req.body.mood;
  journal.entry = req.body.entry;

  res.redirect("/entries");
});


// Delete journal
app.post("/delete/:id", (req, res) => {

  const id = Number(req.params.id);

  journals = journals.filter(j => j.id !== id);

  res.redirect("/entries");
});


// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});