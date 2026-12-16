console.log("Rekurzio");


/*

    5! = 5 * 4 * 3 * 2 * 1;
    
    5! = 5 * 4!
    n! = n * (n - 1)!

    faktorialis(5)
       │ 
       └─┤ 5 * faktorialis(4)
                │ 
                └─┤ 4 * faktorialis(3)
                         │ 
                         └─┤ 3 * faktorialis(2)
                                │ 
                                └─┤ 2 * faktorialis(1)
                                        │ 
                                        └─➜ 1
*/

function faktorialis(n){

    if (n == 1)     //
        return 1;   // Bázis eset

    return n * faktorialis(n - 1); // Rekurzív eset

}

console.log(
    faktorialis(5)
);

