const foodItem=document.querySelector('#foodItem')
const searchInput=document.querySelector('input')
const searchbutton=document.querySelector('button')




function ftechApiCall(foodName){
  const fetchApi=fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${foodName}`)
  
  foodItem.innerHTML=`  <div class="loader"></div>`
  fetchApi
  .then((result)=>{
    return result.json()
  })
  .then((result)=>{
    const {data}=result 
    const {recipes}=data 
    console.log(recipes);
    const recipeItemHtml=recipes.map((recipes)=>{
      return `  <div class="recipeName" id=${recipes.id} onclick="singleRecipeApi(this)">
          <div id="recipeImage">
            <img src=${recipes.image_url} alt="">
          </div>
          
          <div>
          <h1 style="margin-bottom: 10px;">${recipes.title}</h1>
          <p>${recipes.publisher
  }</p>
        </div>
      </div>`
    })
    foodItem.innerHTML=recipeItemHtml.join("")
  })
  .catch(()=>{
  
  });

}

searchbutton.addEventListener("click",()=>{
  ftechApiCall(searchInput.value)
})

function singleRecipeApi(elem){
  console.log(elem.id);
  fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${elem.id}`)
  .then((result)=>{
    return result.json()
  })
  .then((result)=>{
    console.log(result);
    const {recipe}=result.data
    const {image_url,title,ingredients}=recipe
    const resultRecipe=document.querySelector('#recipeArea')
    const myLi=ingredients.map((ingredients)=>{
      return `<li>${ingredients.description}</li>`
    })
    resultRecipe.innerHTML=` <div class="imgDetail">
        <img src=${image_url} alt="">
      </div>
      <h1>${title}</h1>
      <ul>
        ${myLi.join('')}
      </ul>
    </div>`
    
  })
  .catch((err)=>{
    console.log(err);
    
  })
}