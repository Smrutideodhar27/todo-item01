import { Component } from '@angular/core';
import { Istd } from './shared/models/student';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent  {

   searchValue:string = '';
  secondValue:string = '';
  ThirdValue:string = '';

  onFirstSearch(ele: HTMLInputElement){
    this.searchValue = ele.value;
  }

  onSecondSearch(ele: HTMLInputElement){
    this.secondValue = ele.value;
  }

  onThirdSearch(ele: HTMLInputElement){
    this.ThirdValue = ele.value;
  }

  // secondValue : string;
  // // isFormValid2 : boolean = false;
  // isFormValid : boolean = false;
  // product_name : string ="samsung";
  // product_id : string = '123';
  // demoHtml : string = `<p class="alert alert-info">I love <strong>Angular</strong></p>`
  // imgSrc : string = `https://images.unsplash.com/photo-1765911551844-4fc4c7995421?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`



//   searchValue : string = ''
//   ngOnInit():void{
//     setTimeout(() =>{
//       this.isFormValid = true;
    
//     },3000)
//   }

  
//   onSearch(ele : HTMLInputElement): void {
//     console.log(ele.value);
//     this.searchValue = ele.value;
//      this.secondValue = ele.value;
//   }
//   title = 'TABLES';
//   title0 = 'skills';

//   skills : Array<string> = ["jevascript","Angular","Typescript","Node.js","HTML","Css","Sass","Rxjs"]
//     title1 = 'frontendSkills';
//   frontendSkills: Array<string> = [
//   "HTML",
//   "CSS",
//   "JavaScript",
//   "Angular",
//   "React",
//   "Bootstrap",
//   "Tailwind CSS"
// ];
//   title2 = 'backendSkills';
//   backendSkills: Array<string> = [
//   "Node.js",
//   "Express.js",
//   "MongoDB",
//   "MySQL",
//   "REST API",
//   "JWT",
//   "Firebase"
// ];
// title3 = 'languages';
// languages: Array<string> = [
//   "JavaScript",
//   "TypeScript",
//   "Python",
//   "Java",
//   "C++",
//   "C#"
// ];
// title4 = 'tools';
// tools: Array<string> = [
//   "Git",
//   "GitHub",
//   "VS Code",
//   "Postman",
//   "Webpack",
//   "npm",
//   "Docker"
// ];
// stdArr  : Array<Istd> =[
//   {
//     fname: 'Jhon',
//     lname: 'Doe',
//     email: 'jhon@gmail.com',
//     contact: 1234567890,
//     stdId: '123'
//   },
//   {
//     fname: 'May',
//     lname: 'Doe',
//     email: 'May@gmail.com',
//     contact: 1234567890,
//     stdId: '124'
//   },
//   {
//     fname: 'June',
//     lname: 'Doe',
//     email: 'june@gmail.com',
//     contact: 1234567890,
//     stdId: '125'
//   },
//   {
//     fname: 'July',
//     lname: 'Doe',
//     email: 'july@gmail.com',
//     contact: 1234567890,
//     stdId: '126'
//   }
// ];
 

// empArr = [
//   {
//     fname: 'Amit',
//     lname: 'Sharma',
//     email: 'amit@gmail.com',
//     contact: 9876543210,
//     empId: 'E101'
//   },
//   {
//     fname: 'Neha',
//     lname: 'Patil',
//     email: 'neha@gmail.com',
//     contact: 8765432109,
//     empId: 'E102'
//   },
//   {
//     fname: 'Rahul',
//     lname: 'Verma',
//     email: 'rahul@gmail.com',
//     contact: 7654321098,
//     empId: 'E103'
//   }
// ];

// studentArr = [
//   { fname: 'Amit',   lname: 'Sharma',   email: 'amit@gmail.com',   contact: '9876543210', stdId: 'S101' },
//   { fname: 'Neha',   lname: 'Patil',    email: 'neha@gmail.com',   contact: '9876543211', stdId: 'S102' },
//   { fname: 'Rohit',  lname: 'Verma',    email: 'rohit@gmail.com',  contact:' 9876543212', stdId: 'S103' },
//   { fname: 'Sneha',  lname: 'Joshi',    email: 'sneha@gmail.com',  contact: '9876543213', stdId: 'S104' },
//   { fname: 'Kunal',  lname: 'Mehta',    email: 'kunal@gmail.com',  contact: '9876543214', stdId: 'S105' },
//   { fname: 'Pooja',  lname: 'More',     email: 'pooja@gmail.com',  contact: '9876543215', stdId: 'S106' },
//   { fname: 'Akash',  lname: 'Patel',    email: 'akash@gmail.com',  contact: '9876543216', stdId: 'S107' },
//   { fname: 'Isha',   lname: 'Kadam',    email: 'isha@gmail.com',   contact: '9876543217', stdId: 'S108' }
// ];
//  customerArr = [
//   { fname: 'Ramesh', lname: 'Pawar',    email: 'ramesh@gmail.com', contact: '9012345601', customerId: 'C301' },
//   { fname: 'Seema',  lname: 'Jadhav',   email: 'seema@gmail.com',  contact: '9012345602', customerId: 'C302' },
//   { fname: 'Alok',   lname: 'Singh',    email: 'alok@gmail.com',   contact: '9012345603', customerId: 'C303' },
//   { fname: 'Priya',  lname: 'Nair',     email: 'priya@gmail.com',  contact: '9012345604', customerId: 'C304' },
//   { fname: 'Deepak', lname: 'Yadav',    email: 'deepak@gmail.com', contact: '9012345605', customerId: 'C305' },
//   { fname: 'Kiran',  lname: 'More',     email: 'kiran@gmail.com',  contact: '9012345606', customerId: 'C306' },
//   { fname: 'Meena',  lname: 'Gupta',    email: 'meena@gmail.com',  contact: '9012345607', customerId: 'C307' },
//   { fname: 'Sanjay', lname: 'Rathod',   email: 'sanjay@gmail.com', contact: '9012345608', customerId: 'C308' }
// ];
//  projectTeamArr = [
//   { fname: 'Rahul',  lname: 'Kulkarni', email: 'rahul@gmail.com',  contact: 9900112201, role: 'Frontend Developer' },
//   { fname: 'Sneha',  lname: 'Patwardhan',email: 'sneha@gmail.com',contact: 9900112202, role: 'Backend Developer' },
//   { fname: 'Aakash', lname: 'Desai',    email: 'aakash@gmail.com',contact: 9900112203, role: 'UI Designer' },
//   { fname: 'Pallavi',lname: 'Joshi',    email: 'pallavi@gmail.com',contact: 9900112204, role: 'QA Engineer' },
//   { fname: 'Nikhil', lname: 'Bhosale',  email: 'nikhil@gmail.com', contact: 9900112205, role: 'DevOps Engineer' },
//   { fname: 'Rutuja', lname: 'Patil',    email: 'rutuja@gmail.com', contact: 9900112206, role: 'Business Analyst' },
//   { fname: 'Saurabh',lname: 'More',     email: 'saurabh@gmail.com',contact: 9900112207, role: 'Project Manager' },
//   { fname: 'Komal',  lname: 'Naik',     email: 'komal@gmail.com',  contact: 9900112208, role: 'Scrum Master' }
// ];
// courseLearnersArr = [
//   { fname: 'Anita',  lname: 'Shinde',   email: 'anita@gmail.com',  contact: 9887766501, course: 'Angular' },
//   { fname: 'Rohit',  lname: 'Patil',    email: 'rohit@gmail.com',  contact: 9887766502, course: 'React' },
//   { fname: 'Snehal', lname: 'Jadhav',   email: 'snehal@gmail.com', contact: 9887766503, course: 'Node.js' },
//   { fname: 'Vivek',  lname: 'Kulkarni', email: 'vivek@gmail.com',  contact: 9887766504, course: 'TypeScript' },
//   { fname: 'Pooja',  lname: 'More',     email: 'pooja@gmail.com',  contact: 9887766505, course: 'JavaScript' },
//   { fname: 'Aman',   lname: 'Verma',    email: 'aman@gmail.com',  contact: 9887766506, course: 'HTML & CSS' },
//   { fname: 'Kiran',  lname: 'Naik',     email: 'kiran@gmail.com',  contact: 9887766507, course: 'RxJS' },
//   { fname: 'Neelam', lname: 'Deshpande',email: 'neelam@gmail.com', contact: 9887766508, course: 'SASS' }
// ];
//  eventParticipantsArr = [
//   { fname: 'Sagar',   lname: 'Kale',      email: 'sagar@gmail.com',   contact: 9776655401, event: 'Angular Workshop' },
//   { fname: 'Pallavi', lname: 'Chavan',    email: 'pallavi@gmail.com', contact: 9776655402, event: 'Web Development Bootcamp' },
//   { fname: 'Ritesh',  lname: 'Sharma',    email: 'ritesh@gmail.com',  contact: 9776655403, event: 'JavaScript Meetup' },
//   { fname: 'Komal',   lname: 'Jadhav',    email: 'komal@gmail.com',   contact: 9776655404, event: 'Frontend Conference' },
//   { fname: 'Pratik',  lname: 'Patel',     email: 'pratik@gmail.com',  contact: 9776655405, event: 'TypeScript Seminar' },
//   { fname: 'Neha',    lname: 'Kulkarni',  email: 'neha@gmail.com',    contact: 9776655406, event: 'RxJS Deep Dive' },
//   { fname: 'Aadesh',  lname: 'Deshmukh',  email: 'aadesh@gmail.com',  contact: 9776655407, event: 'UI/UX Design Talk' },
//   { fname: 'Ishita',  lname: 'Mehra',     email: 'ishita@gmail.com',  contact: 9776655408, event: 'Full Stack Webinar' }
// ];


}
