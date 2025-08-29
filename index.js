const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    const user_id = "saikiranmai_nekkalapu_22052004"; 
    const email = "saikiranmai.nekkalapu@gmail.com";
    const roll_number = "22BPS1130";

    let odd  = [];
    let even  = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach(item => {
      if (/^-?\d+$/.test(item)) { 
        let num = parseInt(item, 10);
        if (num % 2 === 0) even .push(item);
        else odd .push(item);
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) { 
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    });

    let concat_string = "";
    let alphaJoined = alphabets.join(""); 
    let rev = alphaJoined.split("").reverse().join("");
    concat_string = rev
      .split("")
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    res.json({
      is_success: true,
      user_id,
      email,
      roll_number,
      odd ,
      even ,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    });
  } catch (error) {
    res.status(500).json({ is_success: false, message: "Server error" });
  }
});

app.get("/", (req, res) => res.send("BFHL API running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
