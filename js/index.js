var productNameInput = document.getElementById("productname") ;
var productPriceInput = document.getElementById("productprice") ;
var productCategoryInput = document.getElementById("productcategory") ;
var productDescriptionInput = document.getElementById("productdescription") ;
var productImageInput = document.getElementById("productimage") ;
var defaultOptionInput = document.getElementById("defaultOption") ;
var containerElement = document.getElementById("containerElement")






var productList = []


if(localStorage.getItem("fraydayProductList"))

  {
    productList = JSON.parse(localStorage.getItem("fraydayProductList"))

    display(productList)
  }


function addProduct()
{
    var product =
    {
        productName : productNameInput.value ,
        productPrice : productPriceInput.value ,
        productCategory : productCategoryInput.value ,
        productDescription : productDescriptionInput.value ,
        productImage : productImageInput.files[0].name
    }

    productList.push(product)

    localStorage.setItem("fraydayProductList" , JSON.stringify(productList))

    display(productList)

    resetAllinputs()
    
}


function resetAllinputs ()
{
    productNameInput.value = null;
    productPriceInput.value = null ;
    defaultOptionInput.selected = true ;
    productDescriptionInput.value = null ;
    productImageInput.value = null ;
}



function display(targetList)
{
    var elementStr = ``

 for(var i=0 ; i<targetList.length ; i++)
 {
     elementStr+=`<div>
            <div class="item border shadow-sm p-2">
               <div class="img-container pb-3">
                <img class="w-100 h-100 object-fit-contain" src="./images/${targetList[i].productImage}" alt="">
              </div>
              <h3>${targetList[i].productName}</h3>
              <p class="text-secondary">${targetList[i].productDescription}</p>
              <p><span class="fw-semibold">category: </span>${targetList[i].productCategory}</p>
              <div class="d-flex justify-content-between">
                <p class="fw-semibold">${targetList[i].productPrice} EGP</p>
                <div>
                  <i onclick=deletProduct(${i}) class="fa-solid fa-trash-can text-danger"></i>
                  <i class="fa-solid fa-pen-to-square text-success"></i>
                </div>
              </div>
            </div>
          </div>`
}

containerElement.innerHTML=elementStr
}



function deletProduct(deletIndex)
{
  productList.splice(deletIndex , 1)
  localStorage.setItem("fraydayProductList" , JSON.stringify(productList))

  display(productList)
}






function searchByproductName (searchValue)
{

  var filteredProductList=[]
  for(var i =0 ; i<productList.length ; i++)
  {
    if(productList[i].productName.toLowerCase().includes(searchValue.toLowerCase()))
    {
      filteredProductList.push(productList[i])
    }
  }
  display(filteredProductList)
}















// function searchByProductName(searchValue)
// {
//   for (var i=0 ; i<prodactList.length ; i++)
//   {
//     if(prodactList[i].productName.tolowerCase().includes(searchValue.tolowerCase()))
//     {
//       console.log(prodactList[i])
//     }
//   }
// }


