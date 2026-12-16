console.log("POST");

const titleInput = document.querySelector("#title");
const bodyInput = document.querySelector("#body");
const userId = 12;

document.querySelector("#submit").addEventListener('click', async () => {

    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();

    //validálás - ne engedjen tovább, amíg az űrlap nincs helyesen kitöltve

    const bodyData = {title, body, userId};

    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(bodyData),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (!response.ok){
            throw new Error(`Hiba a betöltés során: Hibakód: ${response.status}`);
        }

        const responseData = response.json();

        alert("Sikeres mentés")
        console.log(responseData);

    } catch (err){
        console.error(err);
    }

});