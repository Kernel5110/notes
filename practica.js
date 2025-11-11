// Obtener elementos del DOM
const tareaInput = document.getElementById('tareaInput');
const agregarBtn = document.getElementById('agregarBtn');
const listaTareas = document.getElementById('listaTareas');
const nuevoBtn = document.getElementById('nuevoBtn');
const editModal = document.getElementById('editModal');
const editTextarea = document.getElementById('editTextarea');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const paletteDots = document.querySelectorAll('.palette-dot');

// Color seleccionado (por defecto naranja)
let selectedColor = 'orange';

// Formatear fecha
function formatDate(date) {
    const months = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// Función para agregar una nota
function agregarTarea() {
    const texto = tareaInput.value.trim();
    
    if (texto === '') {
        alert('Por favor, escribe una nota');
        return;
    }
    
    // Crear tarjeta de nota
    const noteCard = document.createElement('div');
    noteCard.classList.add('note-card', selectedColor);
    
    // Contenido de la nota
    const noteContent = document.createElement('div');
    noteContent.className = 'note-content';
    noteContent.textContent = texto;
    
    // Footer con fecha y botón editar
    const noteFooter = document.createElement('div');
    noteFooter.className = 'note-footer';
    
    // Fecha de creación
    const noteDate = document.createElement('span');
    noteDate.className = 'note-date';
    noteDate.textContent = formatDate(new Date());
    
    // Contenedor para los botones
    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'note-actions';
    
    // Botón de editar
    const editBtn = document.createElement('button');
    editBtn.className = 'note-edit-btn';
    editBtn.type = 'button';
    editBtn.setAttribute('aria-label', 'Editar nota');
    editBtn.innerHTML = '✎';
    
    // Evento para editar
    editBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        abrirModalEdicion(noteCard, noteContent);
    });
    
    // Botón de eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'note-delete-btn';
    deleteBtn.type = 'button';
    deleteBtn.setAttribute('aria-label', 'Eliminar nota');
    deleteBtn.innerHTML = '×';
    
    // Evento para eliminar
    deleteBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        if (confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
            noteCard.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                noteCard.remove();
            }, 300);
        }
    });
    
    // Agregar botones al grupo
    buttonGroup.appendChild(editBtn);
    buttonGroup.appendChild(deleteBtn);
    
    // Construir la tarjeta
    noteFooter.appendChild(noteDate);
    noteFooter.appendChild(buttonGroup);
    
    noteCard.appendChild(noteContent);
    noteCard.appendChild(noteFooter);
    
    // Agregar a la lista
    listaTareas.appendChild(noteCard);
    
    // Limpiar el input
    tareaInput.value = '';
    tareaInput.focus();
}

// Función para abrir modal de edición
let currentEditCard = null;
let currentEditContent = null;

function abrirModalEdicion(card, contentElement) {
    currentEditCard = card;
    currentEditContent = contentElement;
    editTextarea.value = contentElement.textContent;
    editModal.classList.add('active');
    editTextarea.focus();
}

// Función para cerrar modal
function cerrarModal() {
    editModal.classList.remove('active');
    currentEditCard = null;
    currentEditContent = null;
}

// Guardar edición
saveEditBtn.addEventListener('click', function() {
    if (currentEditContent) {
        const nuevoTexto = editTextarea.value.trim();
        if (nuevoTexto === '') {
            alert('La nota no puede estar vacía');
            return;
        }
        currentEditContent.textContent = nuevoTexto;
    }
    cerrarModal();
});

// Cancelar edición
cancelEditBtn.addEventListener('click', cerrarModal);

// Cerrar modal al hacer clic fuera
editModal.addEventListener('click', function(event) {
    if (event.target === editModal) {
        cerrarModal();
    }
});

// Cerrar modal con Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && editModal.classList.contains('active')) {
        cerrarModal();
    }
});

// Eventos para agregar nota
agregarBtn.addEventListener('click', agregarTarea);
nuevoBtn.addEventListener('click', function() {
    tareaInput.focus();
});

tareaInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarTarea();
    }
});

// Selección de color en la paleta
paletteDots.forEach(dot => {
    dot.addEventListener('click', function() {
        // Remover clase active de todos
        paletteDots.forEach(d => d.classList.remove('active'));
        // Agregar clase active al seleccionado
        this.classList.add('active');
        // Actualizar color seleccionado
        selectedColor = this.getAttribute('data-color');
    });
});

// Activar el primer color por defecto
if (paletteDots.length > 0) {
    paletteDots[0].classList.add('active');
}
