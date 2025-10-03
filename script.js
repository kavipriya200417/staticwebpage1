
<div id="box">
    <p>hello kj kj kj</p>
</div>
    <script>
        var h1element=document.createElement("h1")
        h1element innerHTML="Bye"
        var divbox=document.getElementById("box")
        divbox.insertAdjacentElement("before begin", h1element)
    </script>
    <div>
        <h1>praveen</h1>
        <h1>john</h1>

    </div>
         <script>
        var div=document.querySelector("div")
        var h1= innerHTML=document.createElement("h1")
        h1.textContent="hello"
        div.insertAdjacentElement("before begin", h1element)
    </script>



<h1 id="h1">
    hello
</h1>
<button onclick="change()">change</button>
<script>
    var h1=document.getElementById("h1")
    console.log(h1.textContent)
    function change()
    {
    h1.textContent="bye world"
    }
</script>



<input id="num1" value="4">
<input id="num2" value="7">
<button onclick="resultfunction()">add</button>
<p id="result">result</p>
<script>
    var box1=document.getElementById("num1")
    var box2=document.getElementById("num2")
    var result=document.getElementById("result")
    var box1value=Number(box1.value)
    var box2value=Number(box2.value)
    var total=box1value+box2value
    function resultfunction()
    {
        result.textContent=total
    }
</script>



<input id="num1" value="4">
<input id="num2" value="7">
<button onclick="resultfunction()">add</button>
<p id="result">result</p>
<script>
    var box1=document.getElementById("num1")
    var box2=document.getElementById("num2")
    var result=document.getElementById("result")
    var box1value=Number(box1.value)
    var box2value=Number(box2.value)
    var total=box1value+box2value
    function resultfunction()
    {
        var box1value=Number(box1.value)
    var box2value=Number(box2.value)
    var total=box1value+box2value
        result.textContent=total
    }
</script>



<h1>guss the number</h1>
<input id="guessnumber">
<button onclick="check()">check</button>
<p id="result">you are wrong/right</p>
<p id="score">score:10</p>
<script>
    var guessnumber=document.getElementById("guessnumber")
    var result=document.getElementById("result")
    var score=document.getElementById("score")
    var randomnumber=Math.floor(Math.random()*10)+1
    var totalscore=10
    function check()
    {
        var enterednumber=guessnumber.value
        if(randomnumber==enterednumber)
        {
            console.log("right")
            result.textContent="right"
            alert("YOU WON....")
        }
        else{
            totalscore=totalscore-1
            score.textContent="score:"+totalscore
            result.textContent="wrong"
        }
    }
</script>


<input id="inputbox" onkeyup="update()">
<h1 id="result"></h1>
<script>
    var ibox=document.getElementById("inputbox")
    var result=document.getElementById("result")
    function update()
    {
        result.textContent=ibox.value
    }
</script>



<button onclick="update()">add</button>
<div id="result"></div>
<script>
    var div=document.getElementById("result")
    function update()
    {
        var listitem=document.createElement("h1")
        listitem.textContent="hello"
        div.append(listitem)
    }
</script>


<!--<div id="box">
    <p>hello kj kj kj</p>
</div>
    <script>
        var h1element=document.createElement("h1")
        h1element.innerHTML="Bye"
        var divbox=document.getElementById("box")
        divbox.insertAdjacentElement("before begin", h1element)
    </script> -->
    <h2>hiiii</h2>
    <div>
        <h1>praveen</h1>
        <h1>john</h1>

    </div>
    <h2>hoiiiiiiiiiiii</h2>
    <script>
        var div=document.querySelector("div")
        var h1=document.createElement("h1")
        h1.textContent="hello"
        div.insertAdjacentElement("beforeBegin", h1)
    </script>




error:

<input id="input">
<button onclick="add()">Add</button>
<ul id="list-container">
    <li>hello
        <button onclick="deleteitem(event)">Delete</button>
    </li>
</ul>
<script>
    var ul=document.getElementById("list-container")
    var input=document.getElementById("input")
    function add()
    {
        var listitem=document.createElement("li")
        listitem.innerHTML=input.value+"<button onclick='deleteitem(event)'>"
        ul.append(listitem)

    }
    

</script>


<button id="btn" onclick="update()">Chane Colr</button>
<script>
    var btn=document.getElementById("btn")
    function update()
    {
        btn.style.backgroundColor="red"
    }
</script>

<h1 id="result">Name</h1>
<button onclick="update(event)">John</button>
<button onclick="update(event)">Praveen</button>
<button onclick="update(event)">Hari</button>
<script>
    var h1=document.getElementById("result")
    function update()
    {
        h1.textContent=event.target.textContent
    }
</script>



<h1 onclick="deleteitem(event)">one</h1>
<h1 onclick="deleteitem(event)">two</h1>
<h1 onclick="deleteitem(event)">three</h1>
<h1 onclick="deleteitem(event)">four</h1>
<h1 onclick="deleteitem(event)">five</h1>
<script>
    function deleteitem(event)
    {
        event.target.remove()
    }
</script>