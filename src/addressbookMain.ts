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

 addressBook.addContact(
    new Contact("Mahi", "K", "Street1", "Chennai", "TN", "600001", "9999999999", "mahi@gmail.com")
  );

const name = await ask("Enter full name to edit: ");

 
  const newCity = await ask("Enter new city: ");
  const newPhone = await ask("Enter new phone: ");

  
  addressBook.editContact(name, {
    city: newCity,
    phonenumber: newPhone
  });

const nameToDelete = await ask("Enter full name to delete: ");
addressBook.deleteContact(nameToDelete);

  console.log("\nUpdated Contacts:");
  addressBook.displayContacts();

  rl.close();
}

main();