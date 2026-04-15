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

  display(): void {
    console.log(`Name: ${this.firstName} ${this.lastname}`);
    console.log(`Address: ${this.address}`);
    console.log(`City: ${this.city}`);
    console.log(`State: ${this.state}`);
    console.log(`Zip: ${this.zip}`);
    console.log(`Phone: ${this.phonenumber}`);
    console.log(`Email: ${this.email}`);
  }

}