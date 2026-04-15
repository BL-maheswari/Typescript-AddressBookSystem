import { Addressbook } from "./Addressbook";
import { Contact } from "./contact";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const addressBooks = new Map<string, Addressbook>();

function ask(question: string): Promise<string> {
  return new Promise(resolve => rl.question(question, ans => resolve(ans)));
}

async function main() {
  console.log("Welcome to Address Book Program");

  let choice: string;

  do {
    const bookName = await ask("\nEnter Address Book Name: ");

   
    let book = addressBooks.get(bookName);

    if (!book) {
      book = new Addressbook();
      addressBooks.set(bookName, book);
      console.log("New Address Book created!");
    }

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

  
    book.addContact(contact);

    choice = await ask("\nAdd more contacts? (yes/no): ");

  } while (choice.toLowerCase() === "yes");

 
  console.log("\nAll Address Books:");

  addressBooks.forEach((book, name) => {
    console.log(`\nAddress Book: ${name}`);
    book.displayContacts();
  });
}
main();
async function searchAcrossBooks() {
  const searchValue = await ask("\nEnter City or State to search: ");

  let found = false;

  addressBooks.forEach((book, name) => {
    const results = book.searchByCityOrState(searchValue);

    if (results.length > 0) {
      console.log(`\nAddress Book: ${name}`);
      results.forEach(c => c.display());
      found = true;
    }
  });

  if (!found) {
    console.log("No contacts found!");
  }
  
function viewPersonsByCity() {
  console.log("\n--- Persons by City ---");

  addressBooks.forEach((book, name) => {
    const cityMap = book.viewByCity();

    console.log(`\nAddress Book: ${name}`);

    cityMap.forEach((contacts, city) => {
      console.log(`City: ${city}`);
      contacts.forEach(c => c.display());
    });
  });
}

function viewPersonsByState() {
  console.log("\n--- Persons by State ---");

  addressBooks.forEach((book, name) => {
    const stateMap = book.viewByState();

    console.log(`\nAddress Book: ${name}`);

    stateMap.forEach((contacts, state) => {
      console.log(`State: ${state}`);
      contacts.forEach(c => c.display());
    });
  });
}
viewPersonsByCity();
viewPersonsByState();
function countPersonsByCity() {
  console.log("\n--- Count by City ---");

  addressBooks.forEach((book, name) => {
    const cityCount = book.countByCity();

    console.log(`\nAddress Book: ${name}`);

    cityCount.forEach((count, city) => {
      console.log(`${city}: ${count}`);
    });
  });
}
function countPersonsByState() {
  console.log("\n--- Count by State ---");

  addressBooks.forEach((book, name) => {
    const stateCount = book.countByState();

    console.log(`\nAddress Book: ${name}`);

    stateCount.forEach((count, state) => {
      console.log(`${state}: ${count}`);
    });
  });
}
countPersonsByCity();
countPersonsByState();
  rl.close();
}