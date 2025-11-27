import { useState } from "react"

export default function DraggableList() {
    const [items,setItems] = useState(['apple','orange','banana','mango','grapes'])
    const [draggedIndex,setDraggedIndex] = useState(null)
    
    const handleDragStart = (index)=> {
        setDraggedIndex(index)
    }

    const handleDragOver = (e)=> {
        e.preventDefault()
    }

    const handleDrop = (index)=> {
      if(draggedIndex === null || draggedIndex === index) return 

      const updatedItems = [...items]
      const [removedItem] = updatedItems.splice(draggedIndex,1)
      updatedItems.splice(index,0,removedItem)
      setItems(updatedItems)
      setDraggedIndex(null)
    }
     
    return <div>
      <ul>
        {items.map((item,index)=> (
            <li key={item}
            draggable
            onDragStart={()=>handleDragStart(index)}
            onDrop={()=>handleDrop(index)}
            onDragOver={handleDragOver}
            style={{
              background: "#f1f1f1",
              padding: "5px 10px",
              marginBottom: "8px",
              borderRadius: "6px",
              cursor: "grab",
              border: draggedIndex === index ? "2px dashed #333" : "2px solid transparent",
              transition: "background 0.2s",
            }}
            >{item}</li>
        ))}
      </ul>
    </div>
}