export class Contact{
 firstName:string;
 lastname:string;
 address:string;
 city:string;
 state:string;
 zip:string;
 phonenumber:string;
 email:string;



 constructor(firstName:string,lastname:string,address:string,city:string,state:string,zip:string,
 phonenumber:string,
 email:string){
    this.firstName=firstName;
    this.lastname=lastname;
    this.address=address;
    this.city=city;
    this.state=state;
    this.zip=zip;
    this.phonenumber=phonenumber;
    this.email=email;

 }
  getFullName(): string {
    return `${this.firstName} ${this.lastname}`;
  }

  equals(other: Contact): boolean {
    return (
      this.firstName.toLowerCase() === other.firstName.toLowerCase() &&
      this.lastname.toLowerCase() === other.lastname.toLowerCase()
    );
  }
  display(): void {
    console.log(`${this.firstName} ${this.lastname} - ${this.city}`);
  }

}