const buttons = document.querySelectorAll('.tab-btn')
const contents = document.querySelectorAll('.tab-content')

buttons.forEach(btn => {
  btn.addEventListener('click', () => {

    buttons.forEach(b => {
      b.classList.remove(
        'border-b-2',
        'border-blue-500',
        'text-blue-600'
      )
      b.classList.add('text-gray-500')
    })

    contents.forEach(c => c.classList.add('hidden'))

    btn.classList.add(
      'border-b-2',
      'border-blue-500',
      'text-blue-600'
    )
    btn.classList.remove('text-gray-500')

    document.getElementById(btn.dataset.tab).classList.remove('hidden')
  })
})

