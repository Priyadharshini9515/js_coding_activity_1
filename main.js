function getcolor(){
    return Math.floor(Math.random()*255)
}
function getpos(){
    return Math.floor(Math.random()*200)+60
}
function getvel(){
    return Math.floor(Math.random()*20)
}
var balls=[]
var xvelocity=[]
var yvelocity=[]
var xpos=[]
var ypos=[]
function create(){
    var ball=document.createElement("div")
    let x=getpos()
    let y=getpos()
    let r=getcolor()
    let g=getcolor()
    let b=getcolor()
    let velx=getvel()
    let vely=getvel()
    ball.style.top=y+"px"
    ball.style.left=x+"px"
    ball.style.position="absolute"
    ball.style.height="60px"
    ball.style.width="60px"
    ball.style.background=`rgb(${r},${g},${b})`
    ball.style.borderRadius="50%"
    document.body.appendChild(ball)
    xpos.push(x)
    ypos.push(y)
    xvelocity.push(velx)
    yvelocity.push(vely)
    return ball
} 
function factory(n) {
for (let i=0;i<n;i++)
{
    balls.push(create())
}
}
factory(5)
function move() {
    for( let i=0;i<balls.length;i++){
        xpos[i]=xpos[i]+xvelocity[i] 
        if(xpos[i]>=700|| xpos[i]<=80) 
        {
           xvelocity[i]=-xvelocity[i];
        }
        ypos[i]=ypos[i]+yvelocity[i]
        if(ypos[i]>=540|| ypos[i]<=80)
        {
            yvelocity[i]=-yvelocity[i];
        }
        balls[i].style.left=xpos[i]+"px"
        balls[i].style.top=ypos[i]+"px"
    }
}
setInterval(move,50)