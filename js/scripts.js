const list = document.querySelector("ul")

fetch("../data.json")
    .then(res => res.json())
    .then(data => {

        let item = ''

        data.forEach(element => {
            item += `
            <li>
                <div class="status-name">
                    <img src="${element.icon}" alt="Reaction">
                    <h4>${element.category}</h4>
                </div>
                <p><span>${element.score}</span> / <span class="percentage">100</span></p>
            </li>
        `
        })

        list.innerHTML = item

    }).catch(error => console.error("Erro ao carregar JSON", error))












// data.forEach(element => {
//         item = + `
//             <li>
//                 <div class="status-name">
//                     <img src="${element.icon}" alt="Reaction">
//                     <h4>${element.category}</h4>
//                 </div>
//                 <p><span>${element.score}</span> / <span class="percentage">100</span></p>
//             </li>
//         `