let URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
let divs= document.querySelectorAll("select");
let img1= document.querySelector("#img1");
let img2= document.querySelector("#img2");

let final=document.querySelector("#abc");
let para=document.querySelector("#para");
let i=0;

let f_curr="USD",f_coun="US";
let t_curr="INR",t_coun="IN";
let f_price=0,t_price=0;



// console.log(input.value);
// console.log(divs[0]);

function solution1(event){
    f_curr=event.target.value;
    f_coun= countryList[f_curr];
    img1.setAttribute("src",`https://flagsapi.com/${f_coun}/shiny/64.png`);
}
function solution2(event){
    t_curr=event.target.value;
    t_coun= countryList[t_curr];
    img2.setAttribute("src",`https://flagsapi.com/${t_coun}/shiny/64.png`);
}
for(let select of divs){
    for(let countryCode in countryList){  // make notes on fact of use of for-in and for-of 
        let opt= document.createElement("option");
        opt.innerText=  countryCode;
        opt.value=countryCode; // this is also a new thing
        
        select.appendChild(opt); // this function is also new
        if(countryCode=="USD" && i==0){
          opt.selected=true;   
        }
        else if(countryCode=="INR" && i==1){
            opt.selected=true;  
            // here we can use this porperty and make notes of this
        }
    }
    if(i==0) select.addEventListener("change",solution1);
    else select.addEventListener("change",solution2);
    i++;
}
function finalsolution(event){
    let input=document.querySelector("#input1");
    let amount=parseFloat(input.value);
    console.log("ye")
    console.log(typeof amount);
    fetch(URL).then((response)=>{  // I've to add this whole system into the final event listener acting on the final button to finally convert the price;
        return response.json(); 
    }).then((data)=>{
        // why all below written code is written inside then rather than outside the Then statement
        let a=f_curr.toLowerCase();
        let b=t_curr.toLowerCase();
        f_price=data["eur"][a];
        t_price=data["eur"][b];
        console.log(f_price,t_price);
        console.log(amount,t_price,f_price);
        let amount2=amount*(t_price)/(f_price);
        para.innerText=`${amount} ${f_curr} == ${amount2} ${t_curr}`;
    });
    
}
final.addEventListener("click",finalsolution);

