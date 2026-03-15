let spinner =document.querySelector(".spinner-border")
let display = document.getElementById('display')

document.addEventListener("DOMContentLoaded", () => {
const getAllProducts= async()=> {

    try {

        const response = await fetch("https://fakestoreapi.com/products")
        const productData = await response.json();
         spinner.style.display='none'
         
      productData.forEach((product)=>{
      const{image, title, description, category, price}= product;
      
      
      const productCard= document.createElement("div");
        productCard.style.width="320px";
        productCard.style.border="2px solid green";
        productCard.style.padding="1rem";
        productCard.style.margin="1rem";
        productCard.style.borderRadius="10px"; 

       const maxLength = 100;

let shortText = description.slice(0, maxLength);
let lastSpaceIndex = shortText.lastIndexOf(" ");
    shortText = description.slice(0, lastSpaceIndex);
const remainingText = description.slice(lastSpaceIndex);
    
        productCard.innerHTML +=`
        
        <img src="${image}" alt="" style="width: 100px;">
        <h3 style="font-size: 1em;">${category}</h3>
        <h2 style="font-size: 1em;">${title}</h2>
        <h3>$ ${price}</h3>

        <p>
        ${shortText} <span class="dot">...</span>
        <span class="more-Text" style="display:none">${remainingText}</span>
        </p>
   
        

        <button class="btn btn-primary more-btn">Read More</button>
    


        `
        display.appendChild(productCard);
        
        let moreBtn = productCard.querySelector(".more-btn")
        let dotLines = productCard.querySelector(".dot")
        let moreText= productCard.querySelector(".more-Text")
        
moreBtn.addEventListener('click', ()=>{

    if (moreText.style.display === "none") {

        moreText.style.display= "inline";
         dotLines.style.display= "none";
         moreBtn.textContent= "Read Less"
        
    } else{
     
        moreText.style.display= "none";
         dotLines.style.display= "inline";
         moreBtn.textContent= "Read More"

    }





})



      })
    
    } catch (error) {
       console.log(error);
       
        spinner.style.display="block"
        
        
    }

};//async function close
getAllProducts()

}); //close of DOMcontentLoaded and function after it//