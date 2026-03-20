describe('template spec', () => {
  it('Logar com Sucesso', () => {
    cy.viewport(1490,900)
    cy.visit('http://localhost:3000')

    cy.get('#email').type('4dt@gmail.com')
    cy.get('#password').type('4DT')

    cy.contains('button', 'Entrar').click()
    cy.wait(5000)
  })

  it('Campo em Branco', () => {
    cy.viewport(1490,900)
    cy.visit('http://localhost:3000')

    cy.contains('button', 'Entrar').click()

    cy.contains('Ei, não esqueça de digitar seu email!')
    cy.contains('Você precisa de uma senha para entrar! 🔒')
    cy.wait(5000)
  })

  it('Senha Incorreta', () => {
    cy.viewport(1490,900)
    cy.visit('http://localhost:3000')

    cy.get('#email').type('4dt@gmail.com')
    cy.get('#password').type('USER')

    cy.contains('button', 'Entrar').click()
    cy.contains('Acesso negado! Tente novamente.')
    cy.wait(5000)
  })
})