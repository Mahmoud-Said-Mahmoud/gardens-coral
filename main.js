const editNav =document.querySelector('.edit');
console.log(editNav)

window.addEventListener('scroll',()=>{
   if(window.scrollY>200){
editNav.id="edit";
console.log("sadas")
console.log(editNav)
   }else{
    editNav.removeAttribute("id");
   }
})