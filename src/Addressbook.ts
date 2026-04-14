import {Contact} from "./contact";
export class Addressbook{
    contacts:Contact[]=[];

    addContact(contact:Contact):void{
        this.contacts.push(contact);
        console.log("contact added successfully");
    }
}