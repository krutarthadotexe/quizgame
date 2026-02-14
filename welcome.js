let namebox = document.getElementById("name")

let checkName = (event)=>
{
    event.preventDefault();
    let s1 = namebox.value
    localStorage.setItem("naam",s1);

    setTimeout(
        ()=>
            {
                window.location.href = "./quiz.html"
            },2000)
}



