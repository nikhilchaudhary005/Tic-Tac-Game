let boxes = document.querySelectorAll(".box")
let resetbtn = document.querySelector("#reset-btn");
let container = document.querySelector('.hide');
let msg = document.querySelector('.msg');
let newGame =  document.querySelector('#new-game')
// console.log(boxes)
let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let trunO = true


  const disabledBoxes = ()=>{
    for(box of boxes)
    {
        box.disabled = true;
    }
}
const enabledBoxes = ()=>{
    boxes.forEach((box)=>{
        box.disabled = false
        box.innerHTML = ""
    })
}

//   console.log(winPatterns)
  boxes.forEach(function(box){
      box.addEventListener('click',()=>{
         if(trunO)
         {
            box.innerHTML = "O"
            trunO=false;
            box.disabled=true
            box.style.color="red"
         }
         else{
            box.innerHTML = "X"
            trunO=true
            box.disabled=true
            box.style.color="green"

         }
         checkwinner()
      })
  })


 const checkwinner =  ()=>{
    winPatterns.forEach(function(pattern){
     let pos1 = boxes[pattern[0]].innerHTML
     let pos2 = boxes[pattern[1]].innerHTML
     let pos3 = boxes[pattern[2]].innerHTML
   
     if(pos1!=="" || pos2!=="" || pos3!=="" )
     {
        if(pos1==pos2 && pos2==pos3)
        {
            // console.log(`Winner is ${pos1}`)
            showWinner(pos1)
              disabledBoxes()
        }
     }
  })
 }

 function showWinner(pos1)
 {
    msg.innerHTML = `Congratulations! Winner is ${pos1}`
    container.classList.remove("hide")      
 }

 resetbtn.addEventListener("click",()=>{
     enabledBoxes()
      container.classList.add("hide")  
 })
