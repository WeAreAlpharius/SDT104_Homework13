function RenderCard(a){
    const main = document.getElementById("cards");

    for (let i of a) {
        const c = document.createElement('div');
        const img = document.createElement('img');
        const title = document.createElement('h3');
        const desc = document.createElement('p');

        c.classList.add("card")
        
        img.src = i.imageUrl;
        img.setAttribute('width', 200);
        img.setAttribute('height', 200);
        title.textContent = i.title;
        desc.textContent = i.description;

        c.append(img);
        c.append(title);
        c.append(desc);

        if (i.link) {
            const link = document.createElement('a');
            link.href = i.link;
            link.textContent = i.link;
            c.append(link)
        }

        c.addEventListener('mouseenter', () => {
            c.classList.add('active');
        });

        c.addEventListener('mouseleave', () => {
            c.classList.remove('active');
        });

        c.addEventListener('click', () => {
            createPage(i.id);
        });

        main.append(c);
    }
    
}

function RenderSection(a){
    const main = document.getElementById("sections");

    const section = document.createElement('div');
    const header = document.createElement("h3");
    header.innerText = a.headerText;
    const img = document.createElement('img');
    img.src = a.bannerImage;
    img.setAttribute('width', 1000);
    img.setAttribute('height', 100);

    section.append(header, img);

    for (let i of a.infoSections) {
        const c = document.createElement('div');
        
        const title = document.createElement('h3');
        const desc = document.createElement('p');
        
        title.textContent = i.title;
        desc.textContent = i.content;

        c.append(title);
        c.append(desc);

        section.append(c);
    }

    main.append(section);
}

//Bonus task
function createPage(id){
    
    fetch("./data/productsDetails.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to load products.");
        }
        return response.json();
    })
    .then((details) => {
        const detail = details.find(i => i.id == id);

        if(detail == null) throw new Error("Such product doesn't exist");

        const newWindow = window.open();

        newWindow.document.write(
            `<div>
                <img src="${detail.image}" height=200 width=200>
                
                <div>
                    <h1>${detail.title}</h1>
                    
                    <p>${detail.price}</p>
                    
                    <p>${detail.description}</p>

                    <ul>
                        ${detail.features
                        .map(feature => `<li>${feature}</li>`)
                        .join("")}
                    </ul>
                </div>
            </div>`
        );
        newWindow.document.close();
    })
    .catch((error) => {
        console.error(error);
        errorP.textContent = error.message;
    });
}

const errorP = document.getElementById("Error");

fetch("./data/products.json")
.then((response) => {
    if (!response.ok) {
        throw new Error("Failed to load products.");
    }
    return response.json();
})
.then((products) => {
    RenderCard(products);
})
.catch((error) => {
    console.error(error);
    errorP.textContent = error.message;
});

fetch("./data/sections.json")
.then((response) => {
    if (!response.ok) {
        throw new Error("Failed to load products.");
    }
    return response.json();
})
.then((section) => {
    RenderSection(section);
})
.catch((error) => {
    console.error(error);
    errorP.textContent = error.message;
});
