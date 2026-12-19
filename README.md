# Ex.06 Design of a Standard Calculator
## Date:19.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
html program
```
<html>
    <head>
        <title>Calculator</title>
        <script src="cal.js"></script>
        <link href="cal.css" rel="stylesheet">
    </head>
    <body>
       <div class="calculator">
            <h1>Calculator</h1>
            <input type="text" id="prabha" disabled>
            <br><br>
            <div class="cal-row">
                <div class="row1">
                    <button onclick="calculator(1)">1</button>
                    <button onclick="calculator(2)">2</button>
                    <button onclick="calculator(3)">3</button>
                    <button onclick="calculator('+')">+</button>
                </div>
                <div class="row2">                                      
                                
                    <button onclick="calculator(4)">4</button>
                    <button onclick="calculator(5)">5</button>
                    <button onclick="calculator(6)">6</button>
                    <button onclick="calculator('-')">-</button>
                </div>
                <div class="row3">
               
                    <button onclick="calculator(7)">7</button>
                    <button onclick="calculator(8)">8</button>
                    <button onclick="calculator(9)">9</button>
                    <button onclick="calculator('*')">*</button>
                </div>
                <div class="row4">
                    <button onclick="clearDisplay()">AC</button>
                    <button onclick="calculator(0)">0</button>
                    <button onclick="final('=')">=</button>
                    <button onclick="calculator('/')">/</button>
                </div>
                 
            
               
            </div>
     
        </div>
    </body>
</html>

CSS program :
body {
    font-family: Arial, sans-serif;
    background-color: purple;
    
}

.calculator
{
    border-style: solid;
    width: 20%;
    background-color: purple;
    padding: 10px;
    border-radius: 10px;
}
nav
{
    color: rgb(0, 0, 0);
    font-size: medium;
    width: 100%;
    top:0;
    right:0;
}
.row1
{
    display: flex;
    margin:7px;
    justify-content: space-evenly;
}
.row2
{
    display: flex;
    margin: 7px;
    justify-content: space-evenly;
}
.row3
{
    display: flex;
    margin:7px;
    justify-content: space-evenly;
}
.row4
{
    display: flex;
    margin:7px;
    justify-content: space-evenly;
}

javascript program :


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
```    

## OUTPUT:
![alt text](<Screenshot 2026-12-19 233235.png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
