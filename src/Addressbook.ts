import {Contact} from "./contact";
export class Addressbook{
    contacts:Contact[]=[];

    addContact(contact: Contact): void {

  
  const isDuplicate = this.contacts.find(c => c.equals(contact));

  if (isDuplicate) {
    console.log("Duplicate contact! Cannot add.");
    return;
  }

  this.contacts.push(contact);
  console.log("Contact added successfully!");
}

    editContact(name: string, updatedData: Partial<Contact>): void {
    const contact = this.contacts.find(
      c => c.getFullName().toLowerCase() === name.toLowerCase()
    );

    if (!contact) {
      console.log("Contact not found!");
      return;
    }
    Object.assign(contact, updatedData);
    console.log("Contact updated successfully!");
  }
  displayContacts(): void {
    this.contacts.forEach(c => {
      console.log("------------");
      c.display();
    });
}
deleteContact(name: string): void {
  const initialLength = this.contacts.length;

  this.contacts = this.contacts.filter(
    c => c.getFullName().toLowerCase() !== name.toLowerCase()
  );

  if (this.contacts.length < initialLength) {
    console.log("Contact deleted successfully!");
  } else {
    console.log("Contact not found!");
  }
}
searchByCityOrState(value: string): Contact[] {
  return this.contacts.filter(
    c =>
      c.city.toLowerCase() === value.toLowerCase() ||
      c.state.toLowerCase() === value.toLowerCase()
  );
}
viewByCity(): Map<string, Contact[]> {
  const cityMap = new Map<string, Contact[]>();

  this.contacts.forEach(c => {
    const city = c.city;

    if (!cityMap.has(city)) {
      cityMap.set(city, []);
    }

    cityMap.get(city)?.push(c);
  });

  return cityMap;
}
viewByState(): Map<string, Contact[]> {
  const stateMap = new Map<string, Contact[]>();

  this.contacts.forEach(c => {
    const state = c.state;

    if (!stateMap.has(state)) {
      stateMap.set(state, []);
    }

    stateMap.get(state)?.push(c);
  });

  return stateMap;
}
countByCity(): Map<string, number> {
  const cityCount = new Map<string, number>();

  this.contacts.forEach(c => {
    const city = c.city;

    cityCount.set(city, (cityCount.get(city) || 0) + 1);
  });

  return cityCount;
}
countByState(): Map<string, number> {
  const stateCount = new Map<string, number>();

  this.contacts.forEach(c => {
    const state = c.state;

    stateCount.set(state, (stateCount.get(state) || 0) + 1);
  });

  return stateCount;
}
}