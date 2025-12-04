function fetcher (){

    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((dede)=>{
        return   dede.json()
    })
    .then((dudu)=>{
        console.log(dudu)
        dudu.forEach((didi)=>{
        let div = document.createElement("div")
        div.innerHTML = `
        <p>${didi.id}.</p>
        <h3>${didi.title}</h3>
    `
    div.className = "div"
    document.body.appendChild(div)
})
    })
    .catch((error)=>{
        console.log(error)
    })
    .finally(()=>{
        console.log("tugadi")   
    })
}
fetcher();
