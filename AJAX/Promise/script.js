console.log("Promise");


function igeret(x){
    return new Promise(function(resolve, reject){
        setTimeout(() => {
            if (x === 10)
                resolve("Sikerült, Heuréka");
            else
                reject("Nem sikerült. :(");
        }, 1000);
    });
}

let x = 10;

/*
let p = igeret(x)
    .then(res => console.log(res))
    .catch(err => console.warn(err));

console.log(p);

*/

(async function(){
    try{
        const valasz = await igeret(x);
        console.log(valasz);
    } catch (err){
        console.error(err);
    }

})();