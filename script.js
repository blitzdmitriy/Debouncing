const input = document.querySelector('.input')
const text = document.querySelector('.text')

let timeout
input.addEventListener('input', () => {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
        text.textContent = input.value
    }, 300) 
})