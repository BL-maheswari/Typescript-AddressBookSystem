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

}