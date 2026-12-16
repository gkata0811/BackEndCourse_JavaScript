console.log("Típuskonverzió");

/*
    Számkonverzio - amikor valamilyen típust számmá szeretnénk konvertálni

        parseInt(string, ?szamrendszer:number) - megpróbálja a string paraméterét egész számmá alakítani
            - amennyiben nem sikerült a konverzió, úgy visszatér egy NaN értékkel

        parseFloat(string, ?szamrendszer:number) - megpróbálja a string paraméterét etizedes számmá alakítani
            - amennyiben nem sikerült a konverzió, úgy visszatér egy NaN értékkel

        Number(param:any) - Bármilyen típust megpróbál számmá alakítani, ha nem sikerül visszatér egy NaN értékkel

        
*/

/*
    String konverzio

    String(param: any): string - Bármit átkonvertál srtinggé

    .toString() - az a függvény, amelyet bármilyen változóból meg lehet hívni, és visszaadja a String formáját az adott változónak;
*/

/*
    Logikai típuskonverzió

    Boolen(param: any): boolean - Megmutatja a paramétere logikai alakját

        - Azokat az értékeket, amelyeket false-ként értékel, hamiskásnak (falsy) nevezzük
        - Minden érték, ami nem hamiskás, true-ként értékelődik ki

            falsy értékek:
                - false
                - ""
                - 0
                - null
                - undefined
                - NaN
*/

console.log(
    'Boolean(false)', Boolean(false)
);
console.log(
    'Boolean("")', Boolean("")
);
console.log(
    'Boolean(0)', Boolean(0)
);
console.log(
    'Boolean(null)', Boolean(null)
);
console.log(
    'Boolean(undefined)', Boolean(undefined)
);
console.log(
    'Boolean(NaN)', Boolean(NaN)
);
console.log(
    'Boolean("false")', Boolean("false")
);