import { Addressbook } from "./Addressbook";
import { Contact } from "./contact";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const addressBook = new Addressbook();


function ask(question: string): Promise<string> {
  return new Promise(resolve => rl.question(question, ans => resolve(ans)));
}

async function main() {
  console.log("Welcome to Address Book Program");


  let choice: string;
 
do {
    console.log("\nEnter Contact Details:");

    const firstName = await ask("First Name: ");
    const lastName = await ask("Last Name: ");
    const address = await ask("Address: ");
    const city = await ask("City: ");
    const state = await ask("State: ");
    const zip = await ask("Zip: ");
    const phone = await ask("Phone: ");
    const email = await ask("Email: ");

    const contact = new Contact(
      firstName,
      lastName,
      address,
      city,
      state,
      zip,
      phone,
      email
    );

     addressBook.addContact(contact);

    choice = await ask("\nDo you want to add another contact? (yes/no): ");

  } while (choice.toLowerCase() === "yes");

  console.log("\nAll Contacts:");
  addressBook.displayContacts();

  rl.close();
}

main();