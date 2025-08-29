import express from "express";

const app = express();
app.use(express.json());

const FULL_NAME = "john_doe";
const DOB = "17091999"; 
const EMAIL = "john@xyz.com";
const ROLL_NUMBER = "ABCD123";

function alternatingCapsReverse(alphabets) {
  const joined = alphabets.join("");
  const reversed = joined.split("").reverse().join("");
  let result = "";
  for (let i = 0; i < reversed.length; i++) {
    result += i % 2 === 0 
      ? reversed[i].toUpperCase() 
      : reversed[i].toLowerCase();
  }
  return result;
}

app.post("/bfhl", (req, res) => {
  const data = req.body.data;

  if (!Array.isArray(data)) {
    return res.status(400).json({ 
      is_success: false, 
      message: "Invalid input. 'data' should be an array." 
    });
  }

  let oddNumbers = [];
  let evenNumbers = [];
  let alphabets = [];
  let specialCharacters = [];
  let sum = 0;

  data.forEach(item => {
    if (/^-?\d+$/.test(item)) { 
      const num = parseInt(item, 10);
      if (num % 2 === 0) {
        evenNumbers.push(item);
      } else {
        oddNumbers.push(item);
      }
      sum += num;
    } else if (/^[a-zA-Z]+$/.test(item)) {
      alphabets.push(item.toUpperCase());
    } else {
      specialCharacters.push(item);
    }
  });

  const concatString = alternatingCapsReverse(alphabets);

  return res.status(200).json({
    is_success: true,
    user_id: `${FULL_NAME}_${DOB}`,
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers: oddNumbers,
    even_numbers: evenNumbers,
    alphabets: alphabets,
    special_characters: specialCharacters,
    sum: sum.toString(),
    concat_string: concatString
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
