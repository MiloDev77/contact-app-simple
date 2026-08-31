// Main App
import { writeQuestion, contactSave } from "./contacts.js";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
// const main = async () => {
//   const name = await writeQuestion("What is your name : ");
//   const email = await writeQuestion("Insert your email : ");
//   const number = await writeQuestion("Insert your phone number : ");

//   contactSave(name, email, number);
// };

// main();

// Playground
// console.log(process.argv[2]);

yargs(hideBin(process.argv))
  .command(
    "add",
    "Menambah contact baru",
    (builder) => {
      builder
        .option("name", {
          describe: "Nama lengkap",
          demandOption: true,
          type: "string",
        })
        .option("email", {
          describe: "Alamat Email",
          demandOption: false,
          type: "string",
        })
        .option("phone", {
          describe: "Nomor telepon",
          demandOption: true,
          type: "string",
        });
      ``;
    },
    (argv) => {
      contactSave(argv.name, argv.email, argv.phone);
    },
  )
  .parse();

// yargs(hideBin(process.argv)).command({
//   command: "add",
//   describe: "Menambahkan contact baru",
//   builder: {
//     name: {
//       describe: "Nama lengkap",
//       demandOption: true,
//       type: "string",
//     },
//     email: {
//       describe: "Email anda",
//       demandOption: false,
//       type: "string",
//     },
//     number: {
//       describe: "Nomor hp",
//       demandOption: true,
//       type: "string",
//     },
//   },
//   handler(argv) {
//     const contact = {
//       name: argv.name,
//       email: argv.email,
//       number: argv.number,
//     };
//     console.log(contact);
//   },
// });
