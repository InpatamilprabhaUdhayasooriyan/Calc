function calculator(val) 
 {             
    document.getElementById("prabha").value += val;         

 }          
 
 
 function final() 
 {             
    document.getElementById("prabha").value =eval(document.getElementById("prabha").value);         

 }          
    
    
function clearDisplay() 
    {            
         document.getElementById("prabha").value = "";         

    }