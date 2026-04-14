import { Addressbook } from "./Addressbook";
import { Contact } from "./contact";
import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const addressBook = new Addressbook();

rl.question("Enter First Name: ", (firstName) => {
rl.question("Enter Last Name: ", (lastName) => {
rl.question("Enter Address: ", (address) => {
rl.question("Enter City: ", (city) => {
rl.question("Enter State: ", (state) => {
rl.question("Enter Zip: ", (zip) => {
rl.question("Enter Phone Number: ", (phoneNumber) => {
rl.question("Enter Email: ", (email) => {

                                
const contact = new Contact(firstName,lastName,address,city,state,zip,phoneNumber,email);

addressBook.addContact(contact);

rl.close();
                         });
                        });
                    });
                });
            });
        });
    });
});