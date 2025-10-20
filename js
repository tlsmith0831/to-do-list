// Select all checkboxes
const checkboxes = document.querySelectorAll('.to-do input[type="checkbox"]');

checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('click', function() {
        // Find the parent div (the list item container)
        const parent = this.parentElement;
        parent.remove(); // Remove the entire item
    });
});

// Add new to-do item
const addButton = document.querySelector('.add input[type="button"]');
addButton.addEventListener('click', function() {
    const toDoContainer = document.querySelector('.to-do');
    const newItemText = document.querySelector('.add input[type="text"]').value;

    if (newItemText.trim() !== '') {
        // Create new to-do item container
        const newItem = document.createElement('div');
        newItem.className = 'list-item';

        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        // Create text
        const textNode = document.createElement('p');
        textNode.textContent = newItemText;

        // Put text + checkbox inside new item
        newItem.appendChild(textNode);
        newItem.appendChild(checkbox);

        // Add new item to the to-do section
        toDoContainer.appendChild(newItem);

        // Clear the input field
        document.querySelector('.add input[type="text"]').value = '';

        // Add event listener to remove item when checkbox is clicked
        checkbox.addEventListener('click', function() {
            this.parentElement.remove();
        });
    }
});
