
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },    
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
    ];
     for ( let i=0; i<students.length; i++){
         console.log( students[i].id + "|"+  students[i].name + "|"+ 
             students[i].email + "|"+  students[i].course+ "|" +  students[i].marks +  
             "|"+ students[i].city + "|"+ students[i].isActive)
     }
      // display name, email using  map
          const studentDetails=students.map((students)=>{
               return {
                 name: students.name,
                  email: students.email,
                   course:students.course
               };
        
          }

        );
         console.log(studentDetails);
    
const enroll = students.filter((students)=>{

    return students.course==="MERN Stack";

});
    
        
console.log(enroll);

  const marks= students.filter((students)=>{
       return students.marks>=75;
  });
  console.log(marks);



   const   findID= students.find((students)=>{
     return  students.id===3;
   });
   console.log(findID);
    
    const  sortStudens=students.sort((a,b)=>{
        return b.marks- a.marks;
         
    }
    );
     console.log(sortStudens);

      const name1=students.map((students)=>{
          return students.name.toUpperCase();
      }
    );
     console.log(name1);