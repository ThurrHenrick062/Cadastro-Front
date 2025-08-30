import './style.css'
import api from '../../services/api'
import { useEffect, useState, useRef } from 'react'

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function getUsers(){
    const usersFromApi = await api.get('/usuarios')
    setUsers(usersFromApi.data) 
    
  }
   async function createUsers(){
    //const usersFromApi = await api.get('/usuarios')
    await api.post('/usuarios',{
      email: inputEmail.current.value,
      name: inputName.current.value,
      age: inputAge.current.value
      
    })
    getUsers()
    
  }
    async function deleteUsers(id){
    await api.delete(`/usuarios/${id}`)
    getUsers()
    
  }

  useEffect(() => {
    getUsers()

  }, [])
  

  return (

    <div className='contanier'>
      <form>
        <h1>Cadastro de Usuários</h1>
        <input type="text" name="name" placeholder='Nome' ref={inputName} />
        <input type="number" name="age" placeholder='Idade' ref={inputAge} />
        <input type="email" name="email" placeholder='Email' ref={inputEmail} />
        <button type="button" onClick={createUsers} >Cadastrar</button>
      </form>

      {users.map(user => (

        <div key={user.id} className='card'>
        <div>
          <p>Nome:  <span>{user.name}</span></p>
          <p>Idade: <span>{user.age}</span></p>
          <p>Email: <span>{user.email}</span></p>
        </div>
        <div>
          <button type="button" onClick={() => deleteUsers(user.id)}>❌</button>
        </div>
      </div>
      ))}

      
    </div>
    
  )
}

export default Home
