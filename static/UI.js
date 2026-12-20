const paper=document.getElementById('paper')
const scissor=document.getElementById('scissor')
const rock=document.getElementById('rock')
const paper_comp=document.getElementById('paper_comp')
const scissor_comp=document.getElementById('scissor_comp')
const rock_comp=document.getElementById('rock_comp')
const play=document.getElementById('play')
const restart=document.getElementById('quit')
const play_status=document.getElementById('status');
let input;
paper.addEventListener('click',(params)=>{
    params.preventDefault();
    scissor.disabled=true;
    rock.disabled=true;
    paper.style.backgroundColor='blue';
})
rock.addEventListener('click',(params)=>{
    params.preventDefault();
    paper.disabled=true;
    scissor.disabled=true;
    rock.style.backgroundColor='blue';

})
scissor.addEventListener('click',(params)=>{
    params.preventDefault();
    paper.disabled=true;
    rock.disabled=true;
    scissor.style.backgroundColor='blue';
})

play.addEventListener('click',async (params)=>{
    params.preventDefault();
    if (paper.disabled==false && rock.disabled==true && scissor.disabled==true){
        input=1 
    }
    else if(scissor.disabled==false && rock.disabled==true && paper.disabled==true){
        input=2
    }
    else if(rock.disabled==false && paper.disabled==true && scissor.disabled==true){
        input=3
    }
    else{
        input=0
    }
   
    const data_input={
        "input":input
    }
    let response=await fetch('/play',{
        method:['POST'],
        headers:{
            "Content-Type":'application/json'
        },
        body:JSON.stringify(data_input)
    })
    const data=await response.json();
    play_status.textContent=data.status;
    let comp_choice;
    comp_choice=data.comp_choice;
    if (comp_choice=='paper'){
        paper_comp.style.backgroundColor='red';
    }
    else if (comp_choice=="scissor"){
    scissor_comp.style.backgroundColor='red'
    }
    else if (comp_choice=="rock"){
        rock_comp.style.backgroundColor='red';
    }
    play.disabled=true;
})


restart.addEventListener('click',(params)=>{
    params.preventDefault();
    play.disabled=false;
    scissor.disabled=false;
    paper.disabled=false;
    rock.disabled=false
    scissor.style.backgroundColor='purple';
    paper.style.backgroundColor='purple';
    rock.style.backgroundColor='purple';
    paper_comp.style.backgroundColor='cyan';
    scissor_comp.style.backgroundColor='cyan';
    rock_comp.style.backgroundColor='cyan';
    play_status.textContent="WIN/LOSE/DRAW";
})