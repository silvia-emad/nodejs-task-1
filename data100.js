const fs = require("fs")
const addPerson = (id,fname , lname , age, city) =>{
    const allData = loadInfo() 
    const doplicatedData = allData.filter((obj)=> {
        return obj.id == id
    })
  if (doplicatedData.length ==0){
      allData.push({
        id:id,
        fname: fname ,
        lname :lname,
        age:age,
        city:city,
    })
      saveData (allData)
      console.log("person added successfully")
  }else{
    console.log("erroro: duplicated id")
  }
}

const loadInfo = () => {    
    try{
      const dataJson = fs.readFileSync("data15.json").toString(); 
        return JSON.parse(dataJson)  
    }
   catch{ 
    return []
   }
}

const saveData = (allData) => {
    const allDataJson = JSON.stringify(allData, null,2) 
    fs.writeFileSync("data15.json" ,allDataJson)  
}

const deletedData = (id)=>{
    const allData = loadInfo()
    if (id!== undefined){
        const dataToKeep  = allData.filter((obj) =>{
        return obj.id !== id
    })
     saveData (dataToKeep)
    console.log("you have already DELETED an item")
 }else{
    saveData([])
    console.log("you have already DELETED all data")
 }
}
    
const readData =(id)=>{
    const allData =loadInfo()
    
    if(id!== undefined){
        const itemNeeded = allData.find((obj)=>{
        return obj.id == id
       })
        if (itemNeeded){
            console.log(itemNeeded)
        }else{
            console.log("person not found")
        }
    }else{
        console.log(allData)
    }
}
const listData = ()=>{
    const allData = loadInfo()
    allData.forEach((obj)=>{
        console.log(obj.fname +" "+ obj.lname ,"  "+ obj.city)
    })

}

module.exports ={
    addPerson,
    deletedData,
    readData,
    listData
}