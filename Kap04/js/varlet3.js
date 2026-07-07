let a = 1;

function eins() {
    let a = 2;
    console.log(a); 
    {
        let a = 5;
        a++;
        console.log(a);
        
    }

    console.log(a);
}
console.log(a);
eins();
console.log(a);