import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
    email: ''
  })
  const [errors, setErrors] = useState({})
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data.users)
      })
  }, [])

  const handleChange = (event) => {
    setForm({...form, [event.target.name]: event.target.value})
  }

  const validate = () => {
    const newErrors = {}

    if (!form.firstName) {
      newErrors.firstName = 'First name is required'
    }

    if (!form.lastName) {
      newErrors.lastName = 'Last name is required'
    }

    if (!form.email.includes('@')) {
      newErrors.email = 'Email must contain @'
    }

    if (form.age === '') {
      newErrors.age = 'Age is required'
    } else if (form.age <= 0) {
      newErrors.age = 'Age must be greater than 0'
    }

    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const newUser = {
      firstName: form.firstName,
      lastName: form.lastName,
      age: form.age,
      email: form.email
    }

    setUsers((prev) => [newUser, ...prev])
    setForm({
      firstName: '',
      lastName: '',
      age: '',
      email: ''
    })
    setErrors({})
  }

  const filteredUsers = users.filter((user) => {
  return (
      user.firstName.includes(search) || user.lastName.includes(search)
    )
  })

  return (
    <div className="App">
      <div className="app__container">
        <h1 className="app__title">Users List</h1>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form__group">
            <input className="form__input" type="text" name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange}/>
            {errors.firstName && <p className="form__error">{errors.firstName}</p>}
          </div>

          <div className="form__group">
            <input className="form__input" type="text" name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange}/>
            {errors.lastName && <p className="form__error">{errors.lastName}</p>}
          </div>

          <div className="form__group">
            <input className="form__input" type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange}/>
            {errors.age && <p className="form__error">{errors.age}</p>}
          </div>

          <div className="form__group">
            <input className="form__input" type="text" name="email" placeholder="Email" value={form.email} onChange={handleChange}/>
            {errors.email && <p className="form__error">{errors.email}</p>}
          </div>

          <button className="form__button" type="submit">Add user</button>
        </form>

        <div className="search">
          <input className="search__input" type="text" placeholder="Search user" value={search} onChange={(event) => setSearch(event.target.value)}/>
        </div>

        <div className="users">
          {filteredUsers.map((user, index) => (
            <div className="users__card" key={index}>
              <p className="users__text">First name: {user.firstName}</p>
              <p className="users__text">Last name: {user.lastName}</p>
              <p className="users__text">Age: {user.age}</p>
              <p className="users__text">Email: {user.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;