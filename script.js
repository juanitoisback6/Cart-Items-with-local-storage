
const addBtn = document.querySelectorAll(".btn-add");

const cartItems = document.getElementById("cart-items");

const totalPrice = document.getElementById("total-price");

const deleteBtn = document.getElementById("btn-clean");

let saveThingi = [];

let total = 0 ;

const storedData = localStorage.getItem("cartItems");



if (localStorage.getItem("cartItems")){

          console.log("Sisa´, funciono´");
       saveThingi = JSON.parse(storedData);  
 
      
      saveThingi.map((items)=>{
                     


          const deleteProduct = document.createElement("button");

          deleteProduct.innerText = "X";
          deleteProduct.className = "Btnon";
          deleteProduct.style.cursor = "pointer" ;
                    const newItem = document.createElement("li");
                    deleteProduct.dataset.price = `${items.price}`;

                    console.log(deleteProduct.dataset.price)

                    newItem.innerText = `${items.name} - $${items.price}`;
                     

                    cartItems.appendChild(newItem);

                    newItem.appendChild(deleteProduct);
                    

                    total += Number(items.price);

                              totalPrice.innerText = total;

      })


}else{

          console.log("No");

}


deleteBtn.addEventListener("click", () => {

localStorage.clear();
          total = 0 ;
totalPrice.innerText = 0;

cartItems.replaceChildren();

} );

addBtn.forEach((btns) =>{


          btns.addEventListener("click",()=>{

                    let infoItems = {
                              name: btns.dataset.name,
                              price: btns.dataset.price
                    };

                    saveThingi.push(infoItems);

                    console.log(saveThingi);

                    localStorage.setItem("cartItems", JSON.stringify(saveThingi));
 

                    const deleteProduct = document.createElement("button");

                    deleteProduct.innerText = "X";
                    deleteProduct.className = "Btnon";
                    deleteProduct.style.cursor = "pointer" ;
                    const newItem = document.createElement("li");
                    deleteProduct.dataset.price = `${btns.dataset.price}`;

                    console.log(deleteProduct.dataset.price)

                    newItem.innerText = `${btns.dataset.name} - $${btns.dataset.price}`;
                    
                    console.log(newItem);

                    cartItems.appendChild(newItem);

                    newItem.appendChild(deleteProduct);
                    

                    total += Number(btns.dataset.price);

totalPrice.innerText = total;


                    console.log(total)
          });

})

cartItems.addEventListener("click", (e) => { 

          console.log(e.target.dataset.price)
          
      if (e.target.classList.contains("Btnon")) {
          
          e.target.parentElement.remove();

          total -= Number(e.target.dataset.price);      
                    totalPrice.innerText = total;

          
      }
 
 })