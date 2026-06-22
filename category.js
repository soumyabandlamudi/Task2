async function loadCategories()
{
    let response=await fetch(
    "https://dummyjson.com/products/categories"
    );

    let data=await response.json();

    let output="";

    data.forEach(function(x)
    {
        output+="<li>"+x.name+"</li>";
    });

    document.getElementById("list").innerHTML=output;
}