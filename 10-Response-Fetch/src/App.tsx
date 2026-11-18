import { useEffect, useState } from "react"
import "./App.css"

function App() {

  const [response, setResponse] = useState([])
  const [FemaleResponse, setFemaleResponse] = useState([])

  useEffect(() => {
  const fetchData = async () => {
    const res = await fetch('https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomusers')

    const ResData = await res.json()
    const MaleData = ResData.data.data.filter((item: { gender: string }) => item.gender === 'male')
    const FemaleData = ResData.data.data.filter((item: { gender: string }) => item.gender === 'female')
    const names = MaleData.map((n)=> n.name.first + ' ' + n.name.last)
    const Female = FemaleData.map((n)=> n.name.first + ' ' + n.name.last)
    setFemaleResponse(Female)
    setResponse(names)
  }
    fetchData()
  },[response])

  return (
    <div className="App">
      <h1>Response Fetch</h1>
      <h2>Male Students</h2>
      <h2>{response.map((v,index)=>{
        return <p key={index}>{v}</p>
      })}</h2>
      <br />
      <h2>Female Students</h2>
      <br />
      <h2>{FemaleResponse.map((v,index)=>{
        return <p key={index}>{v}</p>
      })}</h2>
    </div>
  )
}
export default App