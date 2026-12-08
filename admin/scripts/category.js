import { openModal } from "./modal.js"

const sectionApiMessage = document.querySelector("section.api-message")
const sectionCategory = document.querySelector("section.category")

const newCategoryBtn = document.querySelector(".content__header-create")

fetch("http://localhost:5000/categories/get-all")
    .then(response => response.json())
    .then(category => {
        if (!Array.isArray(category) || category.length === 0) throw new Error("Продукти не знайдено")
        sectionApiMessage.style.display = "none"
        sectionCategory.classList.remove("hidden")
        console.log(category)
        category.forEach(category => {
            sectionCategory.innerHTML += `
         <div class="category__item">
                        <img src="/admin/image.png" alt="photo">

                        <div class="category__item-content">
                            <h2>${category.name}</h2>
                            <span class="category__item-info">${category.description}</span>
                            <a href="">Детальніше &rarr;</a>
                            <button class="delete" data-id="${category._id}" type="button">🗑️</button>
                             </div>
                        </div>
                       
                    </div>
                
        `
        });

    })
    .catch(err => sectionApiMessage.textContent = err.message)

newCategoryBtn.addEventListener("click", () => {

    openModal(`<form class="category-create">
        <h2>Створити нову категорію</h2>
        <input type="text" name="name" placeholder="Назва категорії">
        <input type="number" min="1" name="order" placeholder="Порядок відображення">
        <input type="text" name="link" placeholder="Посилання">
        <textarea type="text" name="description" placeholder="Опис категорії"></textarea>
        <button>Create</button>
        </form>`)

    const form = document.querySelector(".category-create")
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(form);
        const errField = form.querySelector(".category-create__error");

        const dataToSend = {
            name: data.get("name"),
            order: data.get("order"),
            link: data.get("link"),
            description: data.get("description")
        };

        fetch("http://localhost:5000/categories/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dataToSend)
        }).then(response => {
            if (response.ok) return location.reload();
            return response.text();
        }).then(text => {
            errField.textContent = text;
        });
    });
    sectionCategory.addEventListener("click", async (event) => {
        const button = event.target.closest(".delete");

        if (!button) return;

        const categoryId = button.dataset.id;

        if ("Ви дійсно хочете видалити цю категорію?")) {
        return;
    }

    try {
        const response = await
        fetch("http://localhost:5000/category/delete?categoryId=${encodeURIComponent"(categoryId))
    },
    {
        method: "DELETE"
    }
            );

if (!response.ok) {
    throw new Error("Не вдалося видалити категорію");
}

location.reload();

        } catch (error) {

}
    });
})
