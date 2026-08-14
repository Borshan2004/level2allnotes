interface MideaPlayer{
    play():void;
    pause():void;
    stop():void;
}

class musicPlayer implements MideaPlayer{
    
    play(){
    
        console.log("start playing now")
    }

    pause() {
        console.log("pause the game")
    }

    stop() {
        console.log("stop your work now ")
    }


}

const listener1 = new musicPlayer();
listener1.play();


//another way of using the abstract 

abstract class MideaPlayer2{
    abstract play1():void;
    abstract pause1():void;
    abstract stop1():void;
}


class musicPlayer2 extends MideaPlayer2{
    
    play1(){
    
        console.log("start playing now")
    }

    pause1() {
        console.log("pause the game")
    }

    stop1() {
        console.log("stop your work now ")
    }


}

const lisener2 = new musicPlayer2();

lisener2.stop1()