import { test, expect } from '@playwright/test'

import { Account, Login } from './support/actions/login'

let login: Login

test.beforeEach(({ page }) => {
  login = new Login(page)
})

test('deve logar com sucesso', async ({ page }) => {
  const account: Account ={
    username: 'qa',
    password: 'xperience'
  }
  
  await login.submit(account)
  await expect(await login.getPopupContent()).toContainText('Suas credenciais são válidas :)')
})

test('não deve logar com senha inválida', async ({ page }) => {
  const account: Account = {
    username: 'qa',
    password: 'abc12345'
  }

  await login.submit(account)
  await login.assertToast('Oops! Credenciais inválidas :(')

  // const toast = page.getByRole('status')
  // await expect(toast).toContainText('Oops! Credenciais inválidas :(')
  // await toast.screenshot()
})

test('não deve logar quando não preencho os campos', async ({ page }) => {
  const account: Account = {
    username: '',
    password: ''
  }

  await login.submit(account)
  await login.assertToast('Informe o seu nome de usuário!')
})

test('não deve logar quando não informo a senha', async ({ page }) => {
  const account: Account = {
    username: 'qa',
    password: ''
  }

  await login.submit(account)
  await login.assertToast('Informe a sua senha secreta!')
})

test('não deve logar quando não informo o usuário', async ({ page }) => {
  const account: Account = {
    username: '',
    password: 'abc12345'
  }

  await login.submit(account)
  await login.assertToast('Informe o seu nome de usuário!')
})