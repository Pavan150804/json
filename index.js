//DELETE ALL

// fetch("http://localhost:5000/DATA").then(res=>res.json()).then(res=>{
//     for(i=0;i<res.length;i++){
//         fetch(`http://localhost:5000/DATA/${res[i].id}`,{"method":"DELETE"})
//         .then(data=>{
//             if(data.ok){
//                 console.log(data.status,data.statusText);
//             }
//             else{
//                 console.log("Didn't deleted");
                
//             }
//             }
//         ).catch(data=>console.log(data)
//         )
//     }
// }).catch(dat=>{console.log(dat)})



//POST ALL

let options={
    "method":"POST",
        "headers":{
            "content":"application"
        }
}
let data=[
    { 
        "id":"1",
        "name":"sai",
        "branch":"cse"

    },
    { 
        "id":"2",
        "name":"gopi",
        "branch":"Ai"

    },
    { 
        "id":"3",
        "name":"pavan",
        "branch":"it"

    },
    { 
        "id":"4",
        "name":"Adhi",
        "branch":"cse"

    }

]

for(i=0;i<data.length;i++){
    let a=data[i]
    options.body=JSON.stringify(a)
    fetch("http://localhost:5000/DATA",options)
    .then(res=>{
        if(res.ok){
            console.log(res.status,res.statusText); 
        }
        else{
            console.log("Didn't posted");
        }
    }).catch(res=>console.log(res))
    
}
