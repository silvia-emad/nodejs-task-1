 const fs = require("fs")
const yargs = require("yargs")  
const data100 = require("./data100")


yargs.command({
    command: "add",
    describe:"to add an item",
    builder:{
        fname :{   describe:"this the fname in add comand",
            demandOption:true , 
            type:"string"
        },
        lname :{    
            describe:"this the lname in add comand",
            demandOption:true ,       
            type:"string"
          },
        id :{   describe:"this the id in add comand",
            demandOption:true , 
            type:"string"
        },
        age :{    
            describe:"this the age in add comand",
            demandOption:true ,       
            type:"number"
          },
        city :{   describe:"this the city in add comand",
            demandOption:true , 
            type:"string"
        },
        
    } ,  
    handler:(x)=>{
        data100.addPerson(x.id,x.fname , x.lname ,x.age ,x.city,)
    }
})

yargs.command({
    command: "delet",
    describe:"to DELET an item",
    builder:{
         id :{   describe:"this the id in add comand",
            demandOption:false , 
            type:"string"
        }
    },
    handler:(x)=>{
        data100.deletedData(x.id)
    }
})

yargs.command({
    command: "read",
    describe:"to get an item",
    builder:{
        id :{   
            describe:"this the id in read comand",
            demandOption:   false,
            type:"string"

    }} ,  
    handler:(x)=>{
        data100.readData(x.id)
    }
})

yargs.command({
    command: "list",
    describe:"to get an item",
    handler:()=>{
       data100.listData()
    }
})

console.log(yargs.argv)
