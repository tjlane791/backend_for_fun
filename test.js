( async () => { 
    fetch("http://localhost:8000/users")
    .then(res => res.json())
    .then(data => { 
        console.log(data)
    })
    .catch(err => { 
        console.log(err)
    })
})() 