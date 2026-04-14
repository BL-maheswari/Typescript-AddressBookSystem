import {Contact} from "./contact";
class Addressbook{
    contacts:Contact[]=[];

    addContact(contact:Contact):void{
        this.contacts.push(contact);
        console.log("contact added successfully");
    }
}