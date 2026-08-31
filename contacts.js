import readline from "readline";
import fs from "fs";
import validator from "validator";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const dirPath = "./data";
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
}

const dataPath = "./data/contact.json";
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "[]", "utf-8");
}

const writeQuestion = (question) => {
  return new Promise((resolve, reject) => {
    rl.question(question, (result) => {
      resolve(result);
    });
  });
};

const contactSave = (name, email, number) => {
  const data = { name, email, number };

  const file = fs.readFileSync("data/contact.json", "utf-8");
  const contacts = JSON.parse(file);
  contacts.push(data);

  fs.writeFileSync("data/contact.json", JSON.stringify(contacts));

  console.log("Thank you for using the program!");
  rl.close();
};

export { writeQuestion, contactSave };
