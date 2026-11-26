// PRINTING 
const img2=document.getElementById("deep2")
 const img1=document.getElementById("deep1")
const board=document.querySelector(".board")
let turn="O";
let total_tern=0;
 let winner=[
    [0,1,2],[3,4,5],[6,7,8]
    ,[0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ]
  let board_array=new Array(9).fill("E")    // array ki size 9 hai aur sb empity hai

//   winning condition
 function checkwinner()
 {
    for(let [index0,index1,index2] of winner)   // winner ke element ko destructuring krke check kiya
    {
        if(board_array[index0]!="E" &&  board_array[index0]===board_array[index1] && board_array[index1]===board_array[index2] )
            return 1;
    }
    return 0;
 }


 const printer=(event)=>{
    const element=event.target
  if(board_array[element.id]==="E")  // isse elemet dobara change nhi honge ki jb board array empty hoga tbhi ye hoga
   {  total_tern++;
    if(turn==='O')
    {       
            // yh image1 ko increase kr rhe hai jb turn o ai tb img2 normal hai
               img1.style.scale=1.008
            img2.style.scale=1

        element.innerHTML='O'
        board_array[element.id]='O'
        if(checkwinner())
        {
            document.getElementById('winningmessage').innerHTML="Winner is  O"
            board.removeEventListener('click',printer)
        
            return;
        }

        turn='X';    // aqgr winner nhi mila tb
              
       
           
    }
    else {   // yh image2 ko increase kr rhe hai jb turn o ai tb img1 normal kr rha hai
               img1.style.scale=1
            img2.style.scale=1.008

         element.innerHTML='X'
           board_array[element.id]='X'
            if(checkwinner())
        {
            document.getElementById('winningmessage').innerHTML="Winner is  X"
             board.removeEventListener('click',printer)  // jb winner declear ho jayega to kuchh bhi enetr nhi hoga
        
             return;
        }
         turn='O'
    }
    if(total_tern==9)
        document.getElementById('winningmessage').innerHTML="Math is Draw" 
}
}
board.addEventListener('click',printer)


//  FOR RESTART
const restart=document.getElementById('restartbutton')
restart.addEventListener('click',(event)=>{
    const cell=document.getElementsByClassName('cell') // isko array me convert kiya
    Array.from(cell).forEach((value)=>{
        value.innerHTML=""
    })
    // jaise hi refresh ho to ye sb phir se hine lge
    turn="O"
    total_tern=0;
    board_array=new Array(9).fill("E")
    document.getElementById('winningmessage').innerHTML="" // inner html empty ho jay
    board.addEventListener('click',printer)   // phir se event listener add ho

    // jb refresh honge to dono normal ho jayenge
    img1.style.scale=1
            img2.style.scale=1
})

