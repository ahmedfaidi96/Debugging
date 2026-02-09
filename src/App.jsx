import { useState } from 'react'
import Counter from './Counter'
import Profile from './Profile'


function App() {
const [count, setCount] = useState(0) // ✓ Fixed: count is now a number
const user = { name: 'Ahmed', age: 30 }


return (
<div>
<h1>Debugging React App</h1>
<Counter count={count} setCount={setCount} />
<Profile user={user} /> {/* ✓ Fixed: user prop added */}
</div>
)
}

export default App