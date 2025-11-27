import { useState, useRef, useEffect } from "react";

export default function Dropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      console.log("target=>",e.target)
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    // Cleanup
    return () => document.removeEventListener("click", handleClickOutside);
  }, [open]);

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
      <button onClick={() => setOpen((prev) => !prev)}>
        {open ? "Close Menu" : "Open Menu"}
      </button>

      {open && (
        <ul
          style={{
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: "4px",
            listStyle: "none",
            padding: "6px 0",
            margin: 0,
            minWidth: "150px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <li style={{ padding: "8px", cursor: "pointer" }} onClick={()=>setOpen((prev)=>!prev)}>Profile</li>
          <li style={{ padding: "8px", cursor: "pointer" }}>Settings</li>
          <li style={{ padding: "8px", cursor: "pointer" }}>Logout</li>
        </ul>
      )}
    </div>
  );
}
