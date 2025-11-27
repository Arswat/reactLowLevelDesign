import React, { useEffect, useState } from "react";

const suggestionsList = [
  "Apple",
  "Banana",
  "Grapes",
  "Mango",
  "Orange",
  "Pineapple",
  "Papaya",
  "Blueberry",
  "Watermelon",
];

export default function SearchWithSuggestions () {
   const [query,setQuery] = useState("")
   const [filtered,setFiltered] = useState([])

   useEffect(()=> {
    const timer = setTimeout(()=>{
     if(query.trim() === "")
        setFiltered([])
     else {
        const results = suggestionsList.filter((item)=> item.toLowerCase().includes(query.toLowerCase()))
        setFiltered(results)
     }
    },500)

    return ()=> clearTimeout(timer)
   },[query])

   const handleChange = (e)=> {
     setQuery(e.target.value)
   }

   const highlightMatch = (text)=> {
      const regex = new RegExp(`(${query})`, "gi")
      console.log("regex=> ",regex)
      const parts = text.split(regex)
      console.log("parts=> ",parts)

      return parts.map((part,index)=>(
        part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} style={{ fontWeight: "bold", color: "blue" }}>
          {part}
        </span>
      ) : (
        part
      )
      ))
   }

   return (
    <div style={{width: "300px", margin: "50px auto"}}>
      <input type="text" 
      placeholder="Search text"
      value={query}
      onChange={handleChange}
      style={{
        width: "100%",
        padding: "8px",
        fontSize: "16px",
        borderRadius: "4px",
        border: "1px solid #ccc"
      }}
      />
      {filtered.length> 0 && (
        <ul 
        style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            border: "1px solid #ddd",
            borderTop: "none",
            borderRadius: "0 0 6px 6px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}>
          {filtered.map((item)=> (
            <li 
            key={item}
            style={{padding: "8px", cursor: "pointer"}}
            onClick={()=> {
                setQuery(item)
                setFiltered([])
            }}>
               {highlightMatch(item)}
               {console.log("highlightmatchfun",highlightMatch(item))}
            </li>
          ))}
        </ul>
      )}
    </div>
   )
}