import { http } from './http'

export async function addCustomer(customer) {
  await http.post('/add', customer)
}

export async function getCustomers() {
  const res = await http.get('/display')
  return res.data
}

export async function deleteCustomerById(id) {
  const res = await http.delete(`/delete/${id}`)
  return res.data
}

export async function searchCustomerById(id) {
  const res = await http.post(`/search/${id}`)
  return res.data
}

export async function searchCustomerByMob(mob) {
  const res = await http.post(`/search/mob/${mob}`)
  return res.data
}

export async function searchCustomerByName(name) {
  const res = await http.post(`/search/name/${name}`)
  return res.data
}

export async function searchCustomerByAddress(address) {
  const res = await http.post(`/search/address/${address}`)
  return res.data
}

export async function updateCustomerById(id, customer) {
  const res = await http.put(`/update/${id}`, customer)
  return res.data
}

