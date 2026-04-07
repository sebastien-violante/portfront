import { Agent, fetch } from 'undici'

const agent = new Agent({
  connect: {
    rejectUnauthorized: false
  }
})



export async function getAllTrainings() {
  
  //const response = await fetch(`${process.env.API_URL}/api/trainings`, {
  const response = await fetch('https://localhost:8000/api/trainings', {
  dispatcher: agent
  })

  const data = await response.json()
  console.log("DATA =", data)

  return data['member']
}