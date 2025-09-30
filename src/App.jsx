import { useEffect, useState } from 'react'
import Todo from './components/heading'
import { v4 as uuidv4 } from 'uuid';




function App() {

  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])

  const [ShowFininshed, setShowFininshed] = useState(true)

  const finished = () => {
    setShowFininshed(!ShowFininshed)
  }










  











  const handlerChange = (e) => {
    settodo(e.target.value)

   
  }


  const handlerAdd = (e) => {
    settodos([...todos, { id: uuidv4(), todo, tick: false }])
    settodo("")
    
    console.log("save")


  }

  const handlerCheckbox = (e) => {


    let id = e.target.name
    let found = todos.find(e1 => e1.id === id)
    let arrno = todos.indexOf(found)

    let newtodo = [...todos]
    newtodo[arrno].tick = !newtodo[arrno].tick

    settodos(newtodo)
    


  }


  const handlerEdit = (e) => {
    console.log("click")
    let id = e.currentTarget.name
    console.log(id)

    let found = todos.find(e1 => e1.id === id)
    // let arrno = todos.indexOf(found)
    // console.log(arrno)


    let newtodo = todos.filter(item => {
      return item.id !== id
    })

    settodos(newtodo)
    settodo(found.todo)
    

  }


  const handlerDelete = (e) => {
    let id = e.currentTarget.name
    let found = todos.find(e1 => e1.id === id)
    let arrno = todos.indexOf(found)

    let newtodo = todos.filter(item => {
      return item.id !== id
    })
    settodos(newtodo)
    



  }



  return (
    <>
      <Todo />
      <div className='h-[83%] bg-[#00d5009a] border-3 border-green-800 rounded-[10px] flex items-center pt-5 flex-col max-md:w-[95%]'>
        <div className='flex w-[40em] border-b-4 border-green-700 justify-center h-20 max-md:w-[98%]'>
          <input onChange={handlerChange} value={todo} type="text" placeholder='Enter Your Task......' className='border-b-3 outline-none  w-[70%] h-[30px] fontfamily' />
          <button onClick={handlerAdd} disabled={todo.length <= 2}  className='bg-green-700  disabled:bg-green-950 w-[5em] h-[30px] border-2 border-green-950 ml-5 text-center text-white fontfamily transition pt-[1.5px] rounded-[5px] hover:scale-[1.1] active:scale-[1] cursor-pointer'>Save</button>
        </div>


        <div className=' w-[95%] mt-5 fontfamily text-xl flex justify-between  max-md:w-[95%]'>
          <p className=''>Pending List:</p>
          <div className='flex items-center mr-[10px]'>
            <input checked={ShowFininshed} onChange={finished} type="checkbox" className='h-[18px] w-[40px] mr-[2px]' /><div className='text-[18px]'>Show Finished</div>
          </div>


        </div>


        <div className='  h-full  mt-[20px] w-auto flex flex-col items-start gap-2 fontfamily overflow-y-auto mr-1  max-md:w-[100%]'>


          {todos.map(Todo => {
            return (ShowFininshed || !Todo.tick) && (
              <div key={Todo.id} className=' flex justify-between items-center gap-2 w-[100%]'>

                <div className='flex items-center gap-0.5 max-md:w-[80%] '>
                  <input checked={Todo.tick} name={Todo.id} onChange={handlerCheckbox} type="checkbox" className='h-[20px] w-[40px] mr-2' />
                  <div className={`${Todo.tick ? "line-through" :""}  w-[27em] cursor-pointer max-md:h-[100%] `} >{Todo.todo}</div>
                </div>


                 <div className='flex gap-1.5 w-[20%]'>
                  <button onClick={handlerEdit} name={Todo.id} className='bg-green-950  text-white px-1.5 rounded-[3px] hover:scale-[1.1] active:scale-[1] cursor-pointer transition'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M167-120q-21 5-36.5-10.5T120-167l40-191 198 198-191 40Zm191-40L160-358l458-458q23-23 57-23t57 23l84 84q23 23 23 57t-23 57L358-160Zm317-600L261-346l85 85 414-414-85-85Z"/></svg></button>
                  <button onClick={handlerDelete} name={Todo.id} className='bg-red-800 text-white px-1 rounded-[3px] hover:scale-[1.1] active:scale-[1] cursor-pointer transition'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="white"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
                </div>

              </div>
            )
          })}



        </div>

      </div>

    </>
  )
}

export default App
